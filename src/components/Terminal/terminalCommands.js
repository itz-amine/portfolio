/**
 * Terminal commands
 * -----------------
 * Plain data + handlers, deliberately separated from Terminal.jsx so the
 * "content" of the easter egg (what it says about Amine) can be edited
 * without touching rendering logic. Every line here should stay honest —
 * no invented projects, stats, or experience.
 */

export const BOOT_LINES = [
  "booting itz_amine.sh ...",
  "loading kernel modules: curiosity, caffeine, patience",
  "mounting /skills ...",
  "connection established.",
  "",
  "type 'help' to see available commands.",
];

export function getCommandOutput(rawInput, { onClear, onExit, onMatrix, projects }) {
  const input = rawInput.trim();
  const [cmd, ...rest] = input.split(" ");
  const arg = rest.join(" ");

  switch (cmd.toLowerCase()) {
    case "":
      return [];

    case "help":
      return [
        "available commands:",
        "  about      - who I am",
        "  skills     - what I'm learning",
        "  projects   - what I've actually shipped",
        "  whoami     - current user",
        "  contact    - where to find me",
        "  matrix     - you know what this does",
        "  sudo       - try it",
        "  clear      - clear the screen",
        "  exit       - close this terminal",
      ];

    case "about":
      return [
        "Amine — Tunisian computer science student, preparing for the",
        "baccalaureate. Interested in Linux, networking, cybersecurity,",
        "digital art, game development, and modern web development.",
        "Still learning all of it — this terminal included.",
      ];

    case "skills":
      return [
        "currently learning:",
        "  linux, networking, cybersecurity fundamentals,",
        "  react, game development, digital art",
        "(none of these are 'mastered' — that's the point)",
      ];

    case "projects":
      if (!projects || projects.length === 0) {
        return [
          "nothing listed here yet.",
          "still building things worth showing — check back soon,",
          "or see the GitHub link in the nav for work in progress.",
        ];
      }
      return projects.flatMap((p) => [`${p.title} — ${p.description}`, `  ${p.url}`]);

    case "whoami":
      return ["guest@itz-amine-portfolio", "(you found the secret terminal)"];

    case "contact":
      return [
        "github   -> see the nav bar icons",
        "instagram-> see the nav bar icons",
      ];

    case "matrix":
      onMatrix();
      return ["entering the matrix... type anything to wake up."];

    case "sudo":
      if (arg) {
        return [`Permission denied: nice try, but '${arg}' needs no sudo here.`];
      }
      return ["usage: sudo <command>", "(you don't have root on this site. nobody does.)"];

    case "clear":
      onClear();
      return null;

    case "exit":
      onExit();
      return null;

    default:
      return [`command not found: ${cmd}`, "type 'help' for a list of commands."];
  }
}

