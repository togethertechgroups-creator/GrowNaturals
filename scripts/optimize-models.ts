// @ts-nocheck
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { 
  prune, 
  dedup, 
  weld, 
  simplify, 
  reorder, 
  dequantize,
  draco
} from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import draco3d from 'draco3dgltf';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function optimizeModel(inputPath: string, outputPath: string, options: {
  maxTextureSize: number;
  simplifyRatio?: number;
}) {
  console.log(`\n========================================`);
  console.log(`Processing: ${inputPath}`);
  const initialStat = fs.statSync(inputPath);
  console.log(`Initial size: ${(initialStat.size / (1024 * 1024)).toFixed(2)} MB`);

  const dracoEncoder = await draco3d.createEncoderModule();
  const dracoDecoder = await draco3d.createDecoderModule();

  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({
      'meshopt.decoder': MeshoptDecoder,
      'meshopt.encoder': MeshoptEncoder,
      'draco3d.decoder': dracoDecoder,
      'draco3d.encoder': dracoEncoder
    });

  const document = await io.read(inputPath);

  // 1. Process and compress all textures using sharp
  const textures = document.getRoot().listTextures();
  console.log(`Found ${textures.length} textures`);

  for (let i = 0; i < textures.length; i++) {
    const tex = textures[i];
    const imageBuffer = tex.getImage();
    if (!imageBuffer) continue;

    const originalSize = imageBuffer.length;

    try {
      const metadata = await sharp(imageBuffer).metadata();
      console.log(`Texture ${i} [${tex.getName() || 'unnamed'}]: ${metadata.width}x${metadata.height}, format: ${metadata.format}, size: ${(originalSize / (1024 * 1024)).toFixed(2)} MB`);

      let pipeline = sharp(imageBuffer);

      if (metadata.width && metadata.height && (metadata.width > options.maxTextureSize || metadata.height > options.maxTextureSize)) {
        pipeline = pipeline.resize({
          width: options.maxTextureSize,
          height: options.maxTextureSize,
          fit: 'inside',
          withoutEnlargement: true
        });
      }

      // Convert to WebP for massive compression with high visual fidelity
      const newBuffer = await pipeline
        .webp({ quality: 80, effort: 4 })
        .toBuffer();

      tex.setImage(newBuffer);
      tex.setMimeType('image/webp');

      console.log(`  -> Optimized to WebP: ${(newBuffer.length / 1024).toFixed(1)} KB (reduction: ${(((originalSize - newBuffer.length) / originalSize) * 100).toFixed(1)}%)`);
    } catch (err) {
      console.warn(`  Failed to process texture ${i}:`, err);
    }
  }

  // 2. Mesh optimizations
  console.log('Optimizing geometry...');
  await document.transform(
    dequantize(),
    weld({ tolerance: 0.0001 }),
    dedup(),
    prune()
  );

  if (options.simplifyRatio && options.simplifyRatio < 1.0) {
    console.log(`Simplifying mesh to ratio: ${options.simplifyRatio}...`);
    await document.transform(
      simplify({
        simplifier: MeshoptSimplifier,
        ratio: options.simplifyRatio,
        error: 0.05
      })
    );
  }

  await document.transform(
    reorder({ encoder: MeshoptEncoder }),
    draco({
      method: 'edgebreaker',
      quantizationBits: {
        POSITION: 14,
        NORMAL: 10,
        TEXCOORD_0: 12
      }
    }),
    prune()
  );

  console.log(`Writing output to: ${outputPath}`);
  await io.write(outputPath, document);

  const finalStat = fs.statSync(outputPath);
  console.log(`Final size: ${(finalStat.size / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Total Reduction: ${(((initialStat.size - finalStat.size) / initialStat.size) * 100).toFixed(1)}%`);
}

async function run() {
  const dir = path.join(process.cwd(), 'public', 'assets', '3d');
  
  // 1. Blush Serenity: Take from uncompressed original source if available
  const blushSource = fs.existsSync(path.join(dir, 'Meshy_AI_Blush_Serenity_Bouque_0826154028_texture.glb'))
    ? path.join(dir, 'Meshy_AI_Blush_Serenity_Bouque_0826154028_texture.glb')
    : path.join(dir, 'blush_serenity_compressed.glb');

  await optimizeModel(
    blushSource,
    path.join(dir, 'blush_serenity_compressed.glb'),
    {
      maxTextureSize: 1024,
      simplifyRatio: 0.1
    }
  );

  // 2. Scarlet Anthurium: Take from uncompressed original source if available
  const scarletSource = fs.existsSync(path.join(dir, 'Meshy_AI_Scarlet_Anthurium_0826151712_texture.glb'))
    ? path.join(dir, 'Meshy_AI_Scarlet_Anthurium_0826151712_texture.glb')
    : path.join(dir, 'scarlet_anthurium_compressed.glb');

  await optimizeModel(
    scarletSource,
    path.join(dir, 'scarlet_anthurium_compressed.glb'),
    {
      maxTextureSize: 1024,
      simplifyRatio: 0.4
    }
  );

  console.log('\nAll 3D models optimized successfully!');
}

run().catch(console.error);
