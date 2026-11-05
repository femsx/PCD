import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { Pool } from 'pg';

/**
 * Minimal per-user document store.
 * - With DATABASE_URL set: persists to a single PostgreSQL table (`documents`, JSONB payload).
 * - Without it: keeps everything in memory (fine for local dev, lost on restart).
 * Every read/write is scoped by userId so one user can never touch another user's data.
 */
export interface StoredDoc<T> {
  id: string;
  userId: string;
  collection: string;
  data: T;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class StoreService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(StoreService.name);
  private pool?: Pool;
  private memory = new Map<string, StoredDoc<unknown>>();

  constructor(private readonly config: ConfigService) {}

  async onModuleInit() {
    const url = this.config.get<string>('DATABASE_URL');
    if (!url) {
      this.logger.warn('DATABASE_URL not set – using in-memory store (data is lost on restart).');
      return;
    }
    this.pool = new Pool({
      connectionString: url,
      ssl: url.includes('localhost') ? false : { rejectUnauthorized: false },
    });
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS documents (
        id UUID PRIMARY KEY,
        user_id TEXT NOT NULL,
        collection TEXT NOT NULL,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS documents_user_collection_idx ON documents (user_id, collection);
    `);
    this.logger.log('Connected to PostgreSQL.');
  }

  async onModuleDestroy() {
    await this.pool?.end();
  }

  async list<T>(userId: string, collection: string): Promise<StoredDoc<T>[]> {
    if (this.pool) {
      const r = await this.pool.query(
        'SELECT * FROM documents WHERE user_id = $1 AND collection = $2 ORDER BY created_at ASC',
        [userId, collection],
      );
      return r.rows.map((row) => this.fromRow<T>(row));
    }
    return [...this.memory.values()]
      .filter((d) => d.userId === userId && d.collection === collection)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt)) as StoredDoc<T>[];
  }

  async get<T>(userId: string, collection: string, id: string): Promise<StoredDoc<T> | null> {
    if (this.pool) {
      const r = await this.pool.query(
        'SELECT * FROM documents WHERE id = $1 AND user_id = $2 AND collection = $3',
        [id, userId, collection],
      );
      return r.rows[0] ? this.fromRow<T>(r.rows[0]) : null;
    }
    const d = this.memory.get(id);
    return d && d.userId === userId && d.collection === collection ? (d as StoredDoc<T>) : null;
  }

  async create<T>(userId: string, collection: string, data: T): Promise<StoredDoc<T>> {
    const now = new Date().toISOString();
    const doc: StoredDoc<T> = { id: randomUUID(), userId, collection, data, createdAt: now, updatedAt: now };
    if (this.pool) {
      await this.pool.query(
        'INSERT INTO documents (id, user_id, collection, data, created_at, updated_at) VALUES ($1,$2,$3,$4,$5,$5)',
        [doc.id, userId, collection, JSON.stringify(data), now],
      );
    } else {
      this.memory.set(doc.id, doc);
    }
    return doc;
  }

  async update<T>(userId: string, collection: string, id: string, patch: Partial<T>): Promise<StoredDoc<T> | null> {
    const existing = await this.get<T>(userId, collection, id);
    if (!existing) return null;
    const updated: StoredDoc<T> = {
      ...existing,
      data: { ...existing.data, ...patch },
      updatedAt: new Date().toISOString(),
    };
    if (this.pool) {
      await this.pool.query('UPDATE documents SET data = $1, updated_at = $2 WHERE id = $3 AND user_id = $4', [
        JSON.stringify(updated.data),
        updated.updatedAt,
        id,
        userId,
      ]);
    } else {
      this.memory.set(id, updated);
    }
    return updated;
  }

  async remove(userId: string, collection: string, id: string): Promise<boolean> {
    if (this.pool) {
      const r = await this.pool.query('DELETE FROM documents WHERE id = $1 AND user_id = $2 AND collection = $3', [
        id,
        userId,
        collection,
      ]);
      return (r.rowCount ?? 0) > 0;
    }
    const d = this.memory.get(id);
    if (!d || d.userId !== userId || d.collection !== collection) return false;
    this.memory.delete(id);
    return true;
  }

  private fromRow<T>(row: any): StoredDoc<T> {
    return {
      id: row.id,
      userId: row.user_id,
      collection: row.collection,
      data: row.data as T,
      createdAt: new Date(row.created_at).toISOString(),
      updatedAt: new Date(row.updated_at).toISOString(),
    };
  }
}
