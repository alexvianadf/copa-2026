/**
 * Gera ícones PNG para PWA a partir dos SVGs.
 * Uso: node src/utils/generate-icons.js
 * Requer: npm install sharp
 */
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';

async function generate() {
  const svg192 = readFileSync('public/icons/icon-192.svg');
  const svg512 = readFileSync('public/icons/icon-512.svg');

  await sharp(svg192).resize(192, 192).png().toFile('public/icons/icon-192.png');
  await sharp(svg512).resize(512, 512).png().toFile('public/icons/icon-512.png');
  console.log('Ícones PNG gerados!');
}

generate().catch(console.error);
