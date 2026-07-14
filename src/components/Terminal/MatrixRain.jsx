import { useEffect, useRef } from "react";

const CHARS = "アイウエオカキクケコサシスセソ01いつまでも待ってる".split("");

/**
 * MatrixRain
 * ----------
 * A lightweight, self-contained canvas rain effect for the terminal's
 * 'matrix' command. Kept as its own component (not part of the particle
 * engine) since it's simpler and has nothing to do with image sampling.
 */
export default function MatrixRain({ onDismiss }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;

    const resize = () => {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = new Array(columns).fill(0);

    let frameId;
    const draw = () => {
      ctx.fillStyle = "rgba(10, 9, 15, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#9370f8";
      ctx.font = `${fontSize}px monospace`;

      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        ctx.fillText(char, i * fontSize, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        } else {
          drops[i] += 1;
        }
      });

      frameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="matrix-rain" onClick={onDismiss}>
      <canvas ref={canvasRef} />
      <span className="matrix-rain-hint">click or type to wake up</span>
    </div>
  );
}
