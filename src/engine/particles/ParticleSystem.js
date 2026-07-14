import Particle from "./Particle.js";
import { sampleImageToPoints } from "./ImageLoader.js";

/**
 * ParticleSystem
 * --------------
 * Owns a <canvas>, a set of Particles built from a sampled image, and the
 * requestAnimationFrame loop that animates them. Deliberately framework-
 * agnostic: React only calls start()/destroy() from a useEffect and never
 * touches particle state directly, so the 60fps loop never triggers a
 * React re-render.
 */
export default class ParticleSystem {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {object} options
   * @param {string} options.imageSrc - path to the portrait image
   */
  constructor(canvas, { imageSrc }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.imageSrc = imageSrc;

    this.particles = [];
    this.animationFrameId = null;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Layout of the sampled image within canvas space, computed on resize.
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;

    this.mouse = { x: null, y: null };

    // Tuning constants for the spring/repulsion physics. Kept here (not
    // magic numbers inside Particle) so the "feel" can be tuned in one
    // place without touching per-particle logic.
    this.physics = {
      spring: 0.06,
      friction: 0.82,
      repelRadius: 70,
      repelStrength: 6,
    };

    this._handleResize = this._handleResize.bind(this);
    this._handlePointerMove = this._handlePointerMove.bind(this);
    this._handlePointerLeave = this._handlePointerLeave.bind(this);
    this._loop = this._loop.bind(this);
  }

  /** Loads the image, builds particles, sizes the canvas, and starts the loop. */
  async start() {
    const { points, width, height } = await sampleImageToPoints(this.imageSrc);
    this.sampleWidth = width;
    this.sampleHeight = height;

    this._resizeCanvas();
    this._layoutParticles(points);

    window.addEventListener("resize", this._handleResize);
    this.canvas.addEventListener("pointermove", this._handlePointerMove);
    this.canvas.addEventListener("pointerleave", this._handlePointerLeave);

    this.triggerEntrance();
    this._loop();
  }

  /** Scatters particles off-screen, then lets the spring pull them into place. */
  triggerEntrance() {
    for (const p of this.particles) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 120 + Math.random() * 200;
      p.x = p.homeX + Math.cos(angle) * distance;
      p.y = p.homeY + Math.sin(angle) * distance;
    }
  }

  /** Converts sampled image points into Particle instances positioned in canvas space. */
  _layoutParticles(points) {
    this.rawPoints = points;
    this.particles = points.map((pt) => {
      const { x, y } = this._sampleToCanvasSpace(pt.x, pt.y);
      return new Particle(x, y, pt.brightness);
    });
  }

  /** Maps a sample-grid coordinate to canvas pixel space, keeping aspect ratio and centering it. */
  _sampleToCanvasSpace(sx, sy) {
    return {
      x: this.offsetX + sx * this.scale,
      y: this.offsetY + sy * this.scale,
    };
  }

  _resizeCanvas() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width * this.dpr;
    this.canvas.height = rect.height * this.dpr;
    this.canvas.style.width = `${rect.width}px`;
    this.canvas.style.height = `${rect.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // Fit the sampled image into the available space, preserving aspect ratio.
    const scaleX = rect.width / this.sampleWidth;
    const scaleY = rect.height / this.sampleHeight;
    this.scale = Math.min(scaleX, scaleY);

    this.offsetX = (rect.width - this.sampleWidth * this.scale) / 2;
    this.offsetY = (rect.height - this.sampleHeight * this.scale) / 2;
  }

  _handleResize() {
    if (!this.sampleWidth) return;
    this._resizeCanvas();
    // Re-anchor each particle's home position to the new layout without
    // losing its current on-screen position, so resizing doesn't snap.
    this.particles.forEach((p, i) => {
      const raw = this.rawPoints[i];
      const { x, y } = this._sampleToCanvasSpace(raw.x, raw.y);
      p.homeX = x;
      p.homeY = y;
    });
  }

  _handlePointerMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = e.clientX - rect.left;
    this.mouse.y = e.clientY - rect.top;
  }

  _handlePointerLeave() {
    this.mouse.x = null;
    this.mouse.y = null;
  }

  _loop() {
    const { ctx, canvas, dpr } = this;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    ctx.fillStyle = "#9370f8";
    for (const p of this.particles) {
      p.update({
        mouseX: this.mouse.x,
        mouseY: this.mouse.y,
        ...this.physics,
      });

      ctx.globalAlpha = 0.35 + (p.brightness / 255) * 0.65;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    this.animationFrameId = requestAnimationFrame(this._loop);
  }

  /** Stops the loop and removes all listeners. Must be called on unmount to avoid leaks. */
  destroy() {
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    window.removeEventListener("resize", this._handleResize);
    this.canvas.removeEventListener("pointermove", this._handlePointerMove);
    this.canvas.removeEventListener("pointerleave", this._handlePointerLeave);
  }
}
