import fs from "fs";
import path from "path";
import sharp from "sharp";
import chokidar from "chokidar";

const RAW_DIR = path.join(process.cwd(), "raw-images");
const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");
const THUMBNAILS_DIR = path.join(PUBLIC_IMAGES_DIR, "thumbnails");

const TARGET_WIDTHS = [640, 960, 1280, 1600, 1920];
const THUMB_WIDTH = 320;
const SUPPORTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".tiff", ".webp", ".avif"];

interface OptimizationStats {
  originalSize: number;
  outputCount: number;
  totalOutputSize: number;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

function getSubfolderAndBasename(filePath: string): { category: string; basename: string } {
  const relative = path.relative(RAW_DIR, filePath);
  const parsed = path.parse(relative);
  const category = parsed.dir ? parsed.dir.split(path.sep)[0] : "general";
  return {
    category,
    basename: parsed.name,
  };
}

async function ensureDir(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

async function processImage(filePath: string): Promise<OptimizationStats | null> {
  const ext = path.extname(filePath).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.includes(ext)) {
    return null;
  }

  const fileStats = fs.statSync(filePath);
  const originalSize = fileStats.size;
  const { category, basename } = getSubfolderAndBasename(filePath);

  const categoryOutputDir = path.join(PUBLIC_IMAGES_DIR, category);
  await ensureDir(categoryOutputDir);
  await ensureDir(THUMBNAILS_DIR);

  console.log(`\n📷 Processing: [${category}] ${path.basename(filePath)} (${formatBytes(originalSize)})`);

  let outputCount = 0;
  let totalOutputSize = 0;

  const imagePipeline = sharp(filePath);
  const metadata = await imagePipeline.metadata();
  const originalWidth = metadata.width || 1920;

  // Process responsive widths across all target sizes
  for (const width of TARGET_WIDTHS) {
    const resizedPipeline = sharp(filePath).resize({
      width,
    });

    // 1. WebP Output
    const webpFilename = `${basename}-${width}.webp`;
    const webpPath = path.join(categoryOutputDir, webpFilename);
    const webpBuffer = await resizedPipeline
      .clone()
      .webp({ quality: 82, effort: 4 })
      .toBuffer();
    fs.writeFileSync(webpPath, webpBuffer);
    outputCount++;
    totalOutputSize += webpBuffer.length;

    // 2. AVIF Output
    const avifFilename = `${basename}-${width}.avif`;
    const avifPath = path.join(categoryOutputDir, avifFilename);
    const avifBuffer = await resizedPipeline
      .clone()
      .avif({ quality: 72, effort: 4 })
      .toBuffer();
    fs.writeFileSync(avifPath, avifBuffer);
    outputCount++;
    totalOutputSize += avifBuffer.length;
  }

  // Generate Thumbnail (WebP & AVIF at 320px width)
  const thumbWebpName = `${category}-${basename}-thumb.webp`;
  const thumbWebpPath = path.join(THUMBNAILS_DIR, thumbWebpName);
  const thumbWebpBuffer = await sharp(filePath)
    .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();
  fs.writeFileSync(thumbWebpPath, thumbWebpBuffer);
  outputCount++;
  totalOutputSize += thumbWebpBuffer.length;

  const thumbAvifName = `${category}-${basename}-thumb.avif`;
  const thumbAvifPath = path.join(THUMBNAILS_DIR, thumbAvifName);
  const thumbAvifBuffer = await sharp(filePath)
    .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
    .avif({ quality: 70 })
    .toBuffer();
  fs.writeFileSync(thumbAvifPath, thumbAvifBuffer);
  outputCount++;
  totalOutputSize += thumbAvifBuffer.length;

  console.log(
    `   └─ Generated ${outputCount} variants (WebP + AVIF + Thumbnails)`
  );

  return { originalSize, outputCount, totalOutputSize };
}

function getAllRawImageFiles(dirPath: string): string[] {
  let files: string[] = [];
  if (!fs.existsSync(dirPath)) return files;

  const items = fs.readdirSync(dirPath);
  for (const item of items) {
    const fullPath = path.join(dirPath, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      files = files.concat(getAllRawImageFiles(fullPath));
    } else {
      const ext = path.extname(fullPath).toLowerCase();
      if (SUPPORTED_EXTENSIONS.includes(ext)) {
        files.push(fullPath);
      }
    }
  }
  return files;
}

async function runOptimization() {
  console.log("🚀 Starting SummitTrail Image Optimization Pipeline...");
  console.log(`Input Directory:  ${RAW_DIR}`);
  console.log(`Output Directory: ${PUBLIC_IMAGES_DIR}`);
  console.log(`Responsive Widths: ${TARGET_WIDTHS.join(", ")} px`);
  console.log(`Formats: WebP & AVIF\n`);

  await ensureDir(RAW_DIR);
  await ensureDir(path.join(RAW_DIR, "hero"));
  await ensureDir(path.join(RAW_DIR, "treks"));
  await ensureDir(path.join(RAW_DIR, "gallery"));

  const rawFiles = getAllRawImageFiles(RAW_DIR);

  if (rawFiles.length === 0) {
    console.log("ℹ️  No raw images found in raw-images/. Place DSLR photos inside raw-images/hero, treks, or gallery.");
    return;
  }

  let totalOriginal = 0;
  let totalOutputs = 0;
  let totalOutputBytes = 0;

  for (const file of rawFiles) {
    try {
      const res = await processImage(file);
      if (res) {
        totalOriginal += res.originalSize;
        totalOutputs += res.outputCount;
        totalOutputBytes += res.totalOutputSize;
      }
    } catch (err) {
      console.error(`❌ Error processing ${file}:`, err);
    }
  }

  console.log("\n==========================================");
  console.log(`🎉 Optimization Complete!`);
  console.log(`Processed Raw Images: ${rawFiles.length}`);
  console.log(`Total Variants Created: ${totalOutputs}`);
  console.log(`Original Raw Size: ${formatBytes(totalOriginal)}`);
  console.log(`==========================================\n`);
}

// Watcher implementation for watch mode
const isWatchMode = process.argv.includes("--watch") || process.argv.includes("-w");

if (isWatchMode) {
  runOptimization().then(() => {
    console.log("👀 Watching raw-images/ for new DSLR photos or edits...");
    const watcher = chokidar.watch(RAW_DIR, {
      ignored: /(^|[\/\\])\../,
      persistent: true,
      ignoreInitial: true,
    });

    watcher.on("add", async (filePath) => {
      console.log(`\n🆕 New raw photo detected: ${filePath}`);
      await processImage(filePath);
    });

    watcher.on("change", async (filePath) => {
      console.log(`\n🔄 Raw photo updated: ${filePath}`);
      await processImage(filePath);
    });
  });
} else {
  runOptimization();
}
