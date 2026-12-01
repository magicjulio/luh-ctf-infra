// Public, flag-FREE challenge metadata for the browser-side challenge panel.
// The answer flags live only in the server-only `challenges.json` and must
// never be imported into a client component. Keep this file free of secrets.
//
// Fields:
//   id          — matches the id in challenges.json
//   name        — display title
//   tag         — osint | rev | crypto | web | pwn | php
//   difficulty  — easy | medium | hard
//   description — one or two sentences of flavor / objective
//   hint        — a nudge, revealed on demand behind a "Show hint" button
//   hints       — instead of `hint`: an array of progressively stronger nudges,
//                 revealed one at a time with a 60s cooldown between them
//   files       — optional array of filenames served from /public/challenges
//   url         — optional link to a hosted (playable) challenge page
//   urlAlt      — optional second/mirror link, shown as "Open challenge (mirror)"
//   archived    — true for challenges from a finished CTF. They still open,
//                 but the panel tucks them under a collapsed "Past CTF"
//                 section so the live challenge stays the center of attention.

export const challengeMeta = [

  {
    id: "web-snake-sqli",
    name: "Snake",
    tag: "web",
    difficulty: "easy",
    description:
      "Ein altes PHP-Login-Portal will Nutzername und Kennwort. Ein Konto hast du nicht — melde dich trotzdem an.",
    hints: [
      "Überleg dir, wie das Login deine Eingabe wohl in eine Datenbankabfrage einbaut.",
      "Was passiert, wenn dein Nutzername ein einfaches Anführungszeichen (') enthält?",
      "Klassische SQL-Injection: Kannst du die WHERE-Bedingung immer wahr machen und den Rest der Abfrage auskommentieren?",
    ],
    url: "http://snake.cm.gl/",
  },

  {
    id: "crypto-pad",
    name: "Reused Pad",
    tag: "crypto",
    difficulty: "easy",
    description:
      "Two intercepted messages were encrypted with the same one-time pad — the key got reused. One message is already known in the clear. Recover the other: it hides the WiFi password you'll need for StealMyBitcoin.",
    hints: [
      "A one-time pad is only safe used once.",
      "c1 ⊕ c2 = m1 ⊕ m2, so the key cancels out. You already know m1 — that's enough to read m2.",
    ],
    url: "/reused-pad",
    archived: true,
  },

  {
    id: "php-1",
    name: "StealMyBitcoin",
    tag: "php",
    difficulty: "medium",
    description:
      "A PHP service built on a library with a real, published CVE. Connect to the lab network, study the target, and adapt a public proof-of-concept until it hands you the flag. This page only briefs you — nothing exploitable is hosted here.",
    hint: "Near the top of the script there's a list of hosts it will accept — edit that to point it at the target.",
    url: "/stealmybitcoin",
    archived: true,
  },

  {
    id: "web-recruitment",
    name: "Recruitment",
    tag: "web",
    difficulty: "medium",
    description:
      "Julius is reviewing your application. Can you force him to accept yours?",
    hints: [
      "Start with the JavaScript your browser loads for the page — where is it actually hosted?",
      "It's served from a different origin. Once you find that host, you'll see it lets you upload JS yourself.",
      "Look closely at how that upload works: it names each file by its SHA-1.",
      "If you can make your upload overwrite the existing JS file for the homepage, Julius's browser will run it for you.",
    ],
    url: "https://recruitment-manual-portal.julius-c22.workers.dev/",
    urlAlt: "https://recruitment-manual-portal.vercel.app/",
    archived: true,
  },

  {
    id: "rev-vault-1",
    name: "Vault 1",
    tag: "rev",
    difficulty: "easy",
    description:
      "Ein kleines Programm will ein Passwort, bevor es den Zugriff erlaubt. Lade die Version für dein Betriebssystem herunter und bring es dazu, dich reinzulassen.",
    hints: [
      "Du musst das Passwort nicht kennen — das Programm entscheidet selbst, ob es dich reinlässt.",
      "Finde die Stelle, an der verify_password ausgewertet wird. Eine einzige Sprunganweisung trennt dich vom Ziel.",
    ],
    files: [
      "challenge-linux",
      "challenge-macos-arm",
      "challenge-macos-intel",
      "challenge-windows.exe",
    ],
    archived: true,
  },
  {
    id: "rev-vault-2",
    name: "Vault 2: Wartungszugang",
    tag: "rev",
    difficulty: "medium",
    description:
      "Der Tresor hat jetzt zwei Schlösser: ein Passwort und eine Lizenznummer. Diesmal fehlen auch die Symbole.",
    hints: [
      "Such nach den Strings, die das Programm ausgibt, und folge den Verweisen darauf.",
      "Es gibt zwei Prüfungen — und damit zwei Sprünge, die über dein Schicksal entscheiden.",
    ],
    files: [
      "challenge2-linux",
      "challenge2-macos-arm64",
      "challenge2-macos-intel",
      "challenge2-windows.exe",
    ],
    archived: true,
  },

  {
    id: "crack-breachboard",
    name: "BreachBoard",
    tag: "crack",
    difficulty: "medium",
    description:
      "BreachBoard's admin portal only lets staff in. Word is their user database leaked a while back — if you can get your hands on it and recover the admin's password, the portal is yours. The flag is waiting on the other side of the login.",
    hints: [
      "Every tidy web server tells crawlers which paths to avoid. Start by reading what this one asks them NOT to index.",
      "The leaked dump stores passwords as digests, not plaintext. Look at one closely: how many characters is it, and which charset? The length alone pins down the algorithm — and it isn't the 32-char one everyone reaches for first.",
      "Once you know the algorithm, feed the admin's hash to hashcat with the right mode and the rockyou wordlist. The other accounts crack too — use them to confirm your setup before the admin row.",
      "Crack the admin hash, then just log in at the portal as 'admin' with the recovered password.",
    ],
    url: "/breach-board",
    archived: true,
  },

  {
    id: "web-1",
    name: "Web 1: The Archive",
    tag: "web",
    difficulty: "easy",
    description:
      "A dusty personal homepage from the old web. There's no flag on the page... or is there?",
    hint: "A user only looks at the UI. What do programmers look at?",
    url: "/web/",
    archived: true,
  },
  {
    id: "web-2",
    name: "Web 2: The Gate",
    tag: "web",
    difficulty: "easy",
    description:
      "A members-only gate wants a password before it lets you through.",
    hint: "The lock does all of its thinking out loud, right where you can read it.",
    url: "/web/gate",
    archived: true,
  },
  {
    id: "web-3",
    name: "Web 3: The Terminal",
    tag: "web",
    difficulty: "medium",
    description:
      "An ancient terminal refuses to talk to your 'insecure' machine and demands an upgrade.",
    hint: "The server never actually inspects your computer — only what your browser claims to be. heard of curl?",
    url: "/web/terminal",
    archived: true,
  },
  {
    id: "chal-1",
    name: "Epstine Files",
    tag: "rev",
    difficulty: "easy",
    description:
      "Whover the US Goverment paid to redacted the Epstine files didnt do a good Job. Who redacted this pdf?",
    hint: "Documents remember how they were made. try installing exiftools or use an online tool. But dont except a flag so quick.",
    files: ["confidential.pdf"],
    archived: true,
  },
  {
    id: "chal-2",
    name: "stalking the host",
    tag: "osint",
    difficulty: "easy",
    description:
      "Wie heißt der typ da vorne nochmal? Finde meine homepage.",
    hint: "Es gib noch eine ältere homepage die ich mal runter nehmen sollte. Die ist es nicht! Vielleicht versucht ihr es lieber über github?",
    archived: true,
  },
  {
    id: "chal-3",
    name: "Crypto 101",
    tag: "crypto",
    difficulty: "hard",
    description:
      "An intercepted message and the home-made script that produced it. The 'key' never leaves the machine — but the design does the leaking.",
    hints: [
      "The keystream comes from a linear congruential generator.",
      "You already know how the flag begins — a known prefix recovers keystream bytes, and the LCG's structure lets you predict the rest.",
    ],
    files: ["main.py", "msg.txt"],
    archived: true,
  },
  {
    id: "pwn-1",
    name: "PWN 1",
    tag: "pwn",
    difficulty: "hard",
    description:
      "A tiny service reads your 'wizard name' and swears nothing interesting happened. The source says otherwise.",
    hints: [
      "The input buffer is 64 bytes but the read grabs far more.",
      "There's a function that prints the flag yet is never called — send execution its way.",
    ],
    files: ["pwn1.c", "pwn1"],
    archived: true,
  },
];
