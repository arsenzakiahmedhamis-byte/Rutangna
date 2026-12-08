import type { PhotoPost } from '../data/photoPosts';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export async function exportPhotoPostCard(post: PhotoPost): Promise<void> {
  const width = 1200;
  const height = 900;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, width, height);

  // Top emerald accent bar
  ctx.fillStyle = '#047857';
  ctx.fillRect(0, 0, width, 10);

  // Load photo
  await new Promise<void>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const photoX = 56;
      const photoY = 56;
      const photoW = 540;
      const photoH = 740;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(photoX, photoY, photoW, photoH, 20);
      ctx.clip();

      const scale = Math.max(photoW / img.width, photoH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const offsetX = photoX + (photoW - drawW) / 2;
      const offsetY = photoY + (photoH - drawH) / 2;
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      ctx.restore();
      resolve();
    };
    img.onerror = () => resolve();
    img.src = post.imageUrl;
  });

  // Right-side editorial text panel
  const textX = 640;
  const maxTextW = 500;

  ctx.fillStyle = '#047857';
  ctx.font = '600 20px "Plus Jakarta Sans", "Noto Sans Ethiopic", sans-serif';
  ctx.fillText('ሩጣንኛ ትርጉም  ·  RUTAGNA BRIDGE', textX, 96);

  ctx.fillStyle = '#64748B';
  ctx.font = '500 18px "DM Sans", "Noto Sans Ethiopic", sans-serif';
  ctx.fillText(`${post.location}  ·  ${post.author}`, textX, 132);

  // Divider
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(textX, 160, maxTextW, 1);

  // Rutanigna heading
  ctx.fillStyle = '#64748B';
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ሩጣንኛ / RUTANIGNA', textX, 204);

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 34px "Plus Jakarta Sans", "Noto Sans Ethiopic", sans-serif';
  let y = wrapCanvasText(ctx, post.rutagnaEthiopic, textX, 250, maxTextW, 44);

  ctx.fillStyle = '#047857';
  ctx.font = '600 22px "DM Sans", sans-serif';
  y = wrapCanvasText(ctx, post.rutagnaLatin, textX, y + 6, maxTextW, 30);

  // Amharic block
  ctx.fillStyle = '#64748B';
  ctx.font = '600 16px "Plus Jakarta Sans", "Noto Sans Ethiopic", sans-serif';
  ctx.fillText('አማርኛ / AMHARIC', textX, y + 36);

  ctx.fillStyle = '#0F172A';
  ctx.font = '600 26px "DM Sans", "Noto Sans Ethiopic", sans-serif';
  y = wrapCanvasText(ctx, post.amharic, textX, y + 74, maxTextW, 36);

  // English block
  ctx.fillStyle = '#64748B';
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ENGLISH', textX, y + 28);

  ctx.fillStyle = '#1E293B';
  ctx.font = '600 24px "DM Sans", sans-serif';
  y = wrapCanvasText(ctx, post.english, textX, y + 66, maxTextW, 34);

  // Cultural note
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(textX, y + 20, maxTextW, 1);

  ctx.fillStyle = '#475569';
  ctx.font = '400 19px "DM Sans", "Noto Sans Ethiopic", sans-serif';
  wrapCanvasText(ctx, post.culturalNoteAm, textX, y + 60, maxTextW, 28);

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = '500 16px "DM Sans", "Noto Sans Ethiopic", sans-serif';
  ctx.fillText('በነፃ ያለ ኢንተርኔት የሚሰራ · Offline Community Phrase Card', textX, 836);

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `rutagna-${post.id}.png`;
  link.href = dataUrl;
  link.click();
}
