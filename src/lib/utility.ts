const IMAGE_MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  avif: 'image/avif',
};

export function imageMimeType(url: string): string | undefined {
  const ext = new URL(url).pathname.split('.').pop()?.toLocaleLowerCase();
  return ext ? IMAGE_MIME[ext] : undefined
}

export function capitalizeWords(s: string) {
  return s
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}
