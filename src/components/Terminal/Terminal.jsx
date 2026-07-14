import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOT_LINES, getCommandOutput } from "./terminalCommands.js";
import MatrixRain from "./MatrixRain.jsx";
import PROJECTS from "../../data/projects.js";
import "./Terminal.css";

/**
 * Terminal
 * --------
 * The secret easter egg. Mounted at the top of the app (see Navbar) and
 * only rendered when `open` is true. Handles its own boot sequence,
 * command history, and input — Navbar just owns the open/closed state.
 */
export default function Terminal({ open, onClose }) {
  const [lines, setLines] = useState([]);
  const [booted, setBooted] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [matrixOn, setMatrixOn] = useState(false);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const forceScrollRef = useRef(false);

  // Boot sequence: type out BOOT_LINES one at a time when the terminal opens.
  useEffect(() => {
    if (!open) return;

    setLines([]);
    setBooted(false);
    let index = 0;
    const timeouts = [];

    const typeNext = () => {
      if (index >= BOOT_LINES.length) {
        setBooted(true);
        return;
      }
      setLines((prev) => [...prev, { type: "boot", text: BOOT_LINES[index] }]);
      index += 1;
      timeouts.push(setTimeout(typeNext, 180));
    };

    timeouts.push(setTimeout(typeNext, 250));
    return () => timeouts.forEach(clearTimeout);
  }, [open]);

  // Focus the input once booted, and keep it focused while open.
  useEffect(() => {
    if (open && booted) inputRef.current?.focus();
  }, [open, booted]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // Auto-scroll to bottom whenever lines change — but only if the user was
  // already near the bottom. Otherwise, scrolling up to read earlier output
  // (e.g. during the boot sequence, or after a long command) would keep
  // getting yanked back down on every new line, which is what felt "stuck".
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;

    if (forceScrollRef.current) {
      forceScrollRef.current = false;
      el.scrollTop = el.scrollHeight;
      return;
    }

    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (distanceFromBottom < 80) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw) => {
    forceScrollRef.current = true;
    const promptLine = { type: "input", text: raw };
    const output = getCommandOutput(raw, {
      onClear: () => setLines([]),
      onExit: onClose,
      onMatrix: () => setMatrixOn(true),
      projects: PROJECTS,
    });

    if (output === null) {
      // clear/exit already handled their own state change.
      if (raw.trim().toLowerCase() !== "clear") {
        setLines((prev) => [...prev, promptLine]);
      }
      return;
    }

    setLines((prev) => [
      ...prev,
      promptLine,
      ...output.map((text) => ({ type: "output", text })),
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (matrixOn) {
      setMatrixOn(false);
      return;
    }
    if (!input.trim()) return;
    runCommand(input);
    setHistory((prev) => [...prev, input]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (matrixOn) {
      setMatrixOn(false);
      return;
    }
    if (e.key === "ArrowUp" && history.length > 0) {
      e.preventDefault();
      setInput(history[history.length - 1]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="terminal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="terminal-window"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Secret terminal"
          >
            <div className="terminal-titlebar">
              <div className="terminal-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-titlebar-label">
                guest@itz-amine — zsh
              </span>
              <button
                className="terminal-close"
                onClick={onClose}
                aria-label="Close terminal"
              >
                ×
              </button>
            </div>

            <div className="terminal-body" ref={bodyRef}>
              {matrixOn && <MatrixRain onDismiss={() => setMatrixOn(false)} />}

              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  className={`terminal-line terminal-line--${line.type}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line.type === "input" ? (
                    <>
                      <span className="terminal-prompt">guest@itz-amine ~ %</span>{" "}
                      {line.text}
                    </>
                  ) : (
                    line.text
                  )}
                </motion.div>
              ))}

              {booted && (
                <motion.form
                  className="terminal-input-row"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="terminal-prompt">guest@itz-amine ~ %</span>
                  <input
                    ref={inputRef}
                    className="terminal-input"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                    spellCheck="false"
                    aria-label="Terminal input"
                  />
                </motion.form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
