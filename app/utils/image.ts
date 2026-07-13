/**
 * Downscale an image in the browser before upload (banners and product
 * photos arrive as 5000px+ camera files). Keeps PNG for transparency,
 * everything else becomes quality-85 JPEG.
 */
export async function downscaleImage(file: File, maxWidth = 1920): Promise<File> {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') return file;

  const img = new Image();
  const url = URL.createObjectURL(file);
  try {
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    if (img.naturalWidth <= maxWidth && file.size < 1.5 * 1024 * 1024) return file;

    const scale = Math.min(1, maxWidth / img.naturalWidth);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const keepPng = file.type === 'image/png';
    const blob = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('canvas encode failed'))),
        keepPng ? 'image/png' : 'image/jpeg',
        keepPng ? undefined : 0.85
      )
    );
    const base = file.name.replace(/\.[^.]+$/, '');
    return new File([blob], `${base}.${keepPng ? 'png' : 'jpg'}`, { type: blob.type });
  } finally {
    URL.revokeObjectURL(url);
  }
}
