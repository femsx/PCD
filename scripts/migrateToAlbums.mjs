import fs from 'fs';
import path from 'path';
import { createClient } from 'next-sanity';

// 1. Manually parse .env.local to get Sanity configuration
const envPath = path.resolve(process.cwd(), '.env.local');
let envContent = '';
try {
  envContent = fs.readFileSync(envPath, 'utf8');
} catch (e) {
  console.error('Error: Could not read .env.local file.');
  process.exit(1);
}

const getEnvVar = (name) => {
  const regex = new RegExp(`^${name}\\s*=\\s*["']?(.*?)["']?\\s*$`, 'm');
  const match = envContent.match(regex);
  return match ? match[1] : null;
};

const projectId = getEnvVar('NEXT_PUBLIC_SANITY_PROJECT_ID');
const dataset = getEnvVar('NEXT_PUBLIC_SANITY_DATASET') || 'production';
const token = getEnvVar('SANITY_WRITE_TOKEN');

if (!projectId || !token) {
  console.error('Error: NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_WRITE_TOKEN is not defined in .env.local');
  process.exit(1);
}

// 2. Initialize authenticated Sanity Client
const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-05-20',
  useCdn: false,
  token,
});

async function migrate() {
  console.log('Querying existing loose gallery items under category "PCD 1.0"...');
  
  // Fetch all gallery items categorized as "PCD 1.0"
  const items = await client.fetch(`*[_type == "galleryItem" && category == "PCD 1.0"] | order(date asc) {
    _id,
    title,
    description,
    date,
    image {
      asset {
        _ref
      }
    }
  }`);

  if (items.length === 0) {
    console.log('No loose gallery items found for "PCD 1.0". Migration skipped.');
    return;
  }

  console.log(`Found ${items.length} loose items. Creating "PCD 1.0" Gallery Collection...`);

  // First item will provide the cover image and initial date
  const firstItem = items[0];
  if (!firstItem.image || !firstItem.image.asset || !firstItem.image.asset._ref) {
    console.error('Error: First item does not have a valid image reference.');
    process.exit(1);
  }

  const albumImages = items.map((item, idx) => ({
    _type: 'image',
    _key: `image_${idx}_${Date.now()}`,
    asset: {
      _type: 'reference',
      _ref: item.image.asset._ref,
    },
    caption: item.title,
    alt: item.description || item.title,
  }));

  const albumDoc = {
    _type: 'galleryCollection',
    title: 'PCD 1.0',
    slug: {
      _type: 'slug',
      current: 'pcd-1-0',
    },
    coverImage: {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: firstItem.image.asset._ref,
      },
    },
    date: '2025-10-12', // Canonical start date for PCD 1.0
    images: albumImages,
  };

  const createdAlbum = await client.create(albumDoc);
  console.log(`✓ Gallery Collection "PCD 1.0" created successfully (Doc ID: ${createdAlbum._id})`);

  console.log('Now deleting loose individual gallery items...');
  
  let deletedCount = 0;
  for (const item of items) {
    try {
      await client.delete(item._id);
      deletedCount++;
    } catch (err) {
      console.error(`Failed to delete loose item ${item._id}:`, err.message);
    }
  }

  console.log(`✓ Deleted ${deletedCount} out of ${items.length} loose items successfully.`);
  console.log('Migration completed successfully!');
}

migrate().catch((err) => {
  console.error('Fatal migration error:', err);
});
