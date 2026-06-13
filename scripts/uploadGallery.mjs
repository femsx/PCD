import fs from 'fs';
import path from 'path';
import { createClient } from 'next-sanity';

// 1. Manually parse .env.local to get Sanity configuration
const envPath = path.resolve(process.cwd(), '.env.local');
let envContent = '';
try {
  envContent = fs.readFileSync(envPath, 'utf8');
} catch (e) {
  console.error('Error: Could not read .env.local file. Please ensure it exists in the project root.');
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

if (!projectId) {
  console.error('Error: NEXT_PUBLIC_SANITY_PROJECT_ID is not defined in .env.local');
  process.exit(1);
}

if (!token) {
  console.error('Error: SANITY_WRITE_TOKEN is not defined in .env.local');
  console.error('Please add: SANITY_WRITE_TOKEN="your_sanity_write_token" to .env.local');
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

// 3. Get images folder path from command line arguments
const folderPathArg = process.argv[2];
if (!folderPathArg) {
  console.error('Error: Please specify the folder path containing your images.');
  console.error('Usage: node scripts/uploadGallery.mjs "C:\\path\\to\\images\\folder"');
  process.exit(1);
}

const folderPath = path.resolve(folderPathArg);
if (!fs.existsSync(folderPath) || !fs.statSync(folderPath).isDirectory()) {
  console.error(`Error: The path "${folderPath}" is not a valid directory.`);
  process.exit(1);
}

const SUPPORTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];

// Clean up file name to use as document title
function cleanTitle(filename) {
  const base = path.basename(filename, path.extname(filename));
  return base
    .replace(/[-_]+/g, ' ') // Replace dashes and underscores with spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()) // Capitalize words
    .trim();
}

async function uploadImages() {
  console.log(`Scanning directory: ${folderPath}`);
  
  const files = fs.readdirSync(folderPath).filter((file) => {
    const ext = path.extname(file).toLowerCase();
    return SUPPORTED_EXTENSIONS.includes(ext);
  });

  if (files.length === 0) {
    console.log('No supported image files found in the specified directory.');
    return;
  }

  console.log(`Found ${files.length} images to process.\n`);

  for (let i = 0; i < files.length; i++) {
    const filename = files[i];
    const filePath = path.join(folderPath, filename);
    const title = cleanTitle(filename);
    
    // Get file modification date to use as the photo date
    const stats = fs.statSync(filePath);
    const photoDate = stats.mtime.toISOString().split('T')[0];

    console.log(`[${i + 1}/${files.length}] Processing: ${filename}...`);

    try {
      // Check if document with this title already exists in Sanity to prevent duplicates
      const query = `*[_type == "galleryItem" && title == $title][0]`;
      const existingDoc = await client.fetch(query, { title });
      
      if (existingDoc) {
        console.log(`  ✓ Gallery Item "${title}" already exists. Skipping.`);
        continue;
      }

      // Step A: Upload image asset to Sanity CDN
      const imageAsset = await client.assets.upload('image', fs.createReadStream(filePath), {
        filename: filename,
      });

      console.log(`  ✓ Image uploaded successfully (ID: ${imageAsset._id})`);

      // Step B: Create Gallery Item document in Sanity dataset
      const galleryDoc = {
        _type: 'galleryItem',
        title: title,
        category: 'PCD 1.0',
        date: photoDate,
        image: {
          _type: 'image',
          asset: {
            _type: 'reference',
            _ref: imageAsset._id,
          },
        },
      };

      const createdDoc = await client.create(galleryDoc);
      console.log(`  ✓ Gallery Item created: "${title}" (Doc ID: ${createdDoc._id})\n`);
    } catch (error) {
      console.error(`  ✗ Failed to upload/create document for ${filename}:`, error.message, '\n');
    }
  }

  console.log('Batch upload completed successfully!');
}

uploadImages().catch((err) => {
  console.error('Fatal error during batch upload:', err);
});
