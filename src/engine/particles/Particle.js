/**
 * Particle
 * --------
 * A single point with a "home" position (where it belongs in the portrait)
 * and a current position that can be pushed away by the mouse and springs
 * back to home when left alone.
 *
 * The physics is a simple damped spring:
 *   force = (home - current) * spring
 *   velocity = (velocity + force) * friction
 *   current += velocity
 * plus a radial repulsion when the mouse is within `repelRadius`.
 */
export default class Particle {
  constructor(homeX, homeY, brightness) {
    this.homeX = homeX;
    this.homeY = homeY;

    // Particles start slightly scattered so the entrance animation has
    // somewhere to animate *from* — see ParticleSystem.triggerEntrance().
    this.x = homeX;
    this.y = homeY;

    this.vx = 0;
    this.vy = 0;

    // Brightness drives particle size and opacity so the portrait keeps
    // its tonal shape instead of becoming a flat dot grid.
    this.brightness = brightness;
    this.size = 0.6 + (brightness / 255) * 1.4;
  }

  update({ mouseX, mouseY, repelRadius, repelStrength, spring, friction }) {
    // Spring pulling the particle back to its home position.
    let forceX = (this.homeX - this.x) * spring;
    let forceY = (this.homeY - this.y) * spring;

    // Mouse repulsion, only applied when the cursor is close enough and
    // present (mouseX/mouseY are null when the pointer is off-canvas).
    if (mouseX !== null && mouseY !== null) {
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const distSq = dx * dx + dy * dy;
      const radiusSq = repelRadius * repelRadius;

      if (distSq < radiusSq && distSq > 0.01) {
        const dist = Math.sqrt(distSq);
        const falloff = 1 - dist / repelRadius;
        const push = falloff * repelStrength;
        forceX += (dx / dist) * push;
        forceY += (dy / dist) * push;
      }
    }

    this.vx = (this.vx + forceX) * friction;
    this.vy = (this.vy + forceY) * friction;

    this.x += this.vx;
    this.y += this.vy;
  }
}
