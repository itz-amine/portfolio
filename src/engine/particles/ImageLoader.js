/**
 * ImageLoader
 * -----------
 * Loads an image, draws it to an offscreen canvas, and samples its pixels
 * into a flat list of points the particle system can use as "home"
 * positions. This is the only place that touches raw pixel data — the
 * rest of the engine just deals with { x, y, brightness } points.
 */

/**
 * Loads an image from a URL and returns a decoded HTMLImageElement.
 */
function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Samples an image into an array of points.
 *
 * @param {string} src - path to the image (e.g. "/profile.png")
 * @param {object} options
 * @param {number} options.targetWidth - width to downscale the sample to.
 *   Sampling at full photo resolution would create far more particles than
 *   the GPU/CPU can animate at 60fps, so we draw the image small first and
 *   let each surviving pixel become one particle.
 * @param {number} options.threshold - pixels darker than this (0-255,
 *   based on alpha-weighted brightness) are skipped, so transparent /
 *   near-black background doesn't generate particles.
 * @returns {Promise<{points: {x:number,y:number,brightness:number}[], width:number, height:number}>}
 */
export async function sampleImageToPoints(
  src,
  { targetWidth = 140, threshold = 20 } = {}
) {
  const img = await loadImageElement(src);

  const aspect = img.height / img.width;
  const width = targetWidth;
  const height = Math.round(targetWidth * aspect);

  const offscreen = document.createElement("canvas");
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, width, height);

  const { data } = ctx.getImageData(0, 0, width, height);
  const points = [];

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];

      const brightness = ((r + g + b) / 3) * (a / 255);
      if (brightness < threshold) continue;

      points.push({ x, y, brightness });
    }
  }

  return { points, width, height };
}
