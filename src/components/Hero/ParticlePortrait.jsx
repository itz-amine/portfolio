import { useEffect, useRef } from "react";
import ParticleSystem from "../../engine/particles/ParticleSystem.js";

/**
 * ParticlePortrait
 * ----------------
 * React's ONLY job here is to give the engine a <canvas> to draw on and to
 * clean it up on unmount. No particle state ever touches React state —
 * that's what keeps this smooth at 60fps.
 */
export default function ParticlePortrait({ imageSrc = "/profile.png" }) {
  const canvasRef = useRef(null);
  const systemRef = useRef(null);

  useEffect(() => {
    const system = new ParticleSystem(canvasRef.current, { imageSrc });
    systemRef.current = system;
    system.start();

    return () => system.destroy();
  }, [imageSrc]);

  return (
    <div className="particle-portrait">
      <canvas ref={canvasRef} />
    </div>
  );
}
