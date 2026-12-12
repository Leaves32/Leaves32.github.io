// The course mascot: a miniature schnauzer drawn as SVG, in 8 growing stages.
// schnauzer(stage 1–8, { mood: "idle" | "happy" | "think" | "sleep", full: true = whole body, otherwise head and shoulders, icon: true = closer, for small sizes })
// No ids or gradients inside, so the same drawing can appear many times on one page.
/* exported schnauzer */
function schnauzer(stage, opt) {
  "use strict";
  const o = opt || {}, n = Math.max(1, Math.min(8, stage)), pup = n <= 2;
  const mood = o.mood || (n === 1 ? "sleep" : "idle");
  const C = { coat: "#7f8998", dark: "#586070", hair: "#f6f7f9", shade: "#c3cad5", ink: "#1d2430", pink: "#f58a9b" };
  const el = (d, fill, more) => '<path d="' + d + '" fill="' + fill + '"' + (more || "") + "/>";
  const line = (d, w, c) => '<path d="' + d + '" fill="none" stroke="' + (c || C.ink) + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const hairy = ' stroke="' + C.shade + '" stroke-width="1.6" stroke-linejoin="round"';

  // ---------- body ----------
  let body = o.full ? '<g class="dog-tail">' + el("M84 132 Q98 128 100 114 Q103 108 107 113 Q108 134 88 144Z", C.dark) + "</g>" : "";
  if (n === 8) body += el("M34 92 Q12 126 12 158 Q60 170 108 158 Q108 126 86 92Z", "#c93b4d") + el("M12 151 Q60 163 108 151 L108 159 Q60 171 12 159Z", C.hair, hairy);
  body += el("M36 88 Q22 120 28 154 Q60 160 92 154 Q98 120 84 88Z", C.coat);
  body += el("M46 92 Q42 122 60 134 Q78 122 74 92Z", C.hair, hairy);
  body += el("M38 122 Q34 142 33 154 Q33 160 41 160 H52 Q57 160 56 154 L55 124Z", C.hair, hairy) + el("M82 122 Q86 142 87 154 Q87 160 79 160 H68 Q63 160 64 154 L65 124Z", C.hair, hairy);
  body += line("M41 159 V154 M47 159 V154 M73 159 V154 M79 159 V154", 1.6, "#9aa3b2");

  // ---------- what hangs around the neck ----------
  let neck = "";
  if (n === 4 || n === 5) neck = el("M31 88 Q60 108 89 88 L91 98 Q76 108 69 110 L60 130 L50 110 Q42 107 29 98Z", "#3b6fe0") +
    '<g fill="#fff" opacity=".9"><circle cx="38" cy="98" r="1.8"/><circle cx="82" cy="98" r="1.8"/><circle cx="60" cy="121" r="1.8"/><circle cx="54" cy="113" r="1.8"/><circle cx="66" cy="113" r="1.8"/></g>';
  let bow = "";   // drawn over the beard, otherwise it disappears
  if (n === 6 || n === 7) bow = el("M60 110 L41 101 Q38 111 41 121Z M60 110 L79 101 Q82 111 79 121Z", "#d63f57") + '<rect x="55" y="105" width="10" height="11" rx="3.5" fill="#a92840"/>';
  if (n === 8) neck = el("M28 86 Q60 112 92 86 L96 99 Q60 124 24 99Z", C.hair, hairy) + '<circle cx="60" cy="113" r="6.5" fill="#f5b82e" stroke="#c98a10" stroke-width="1.5"/>';
  if (n === 3) neck = el("M32 90 Q60 108 88 90 L89 96 Q60 114 31 96Z", "#e5903a") + '<circle cx="60" cy="112" r="5.5" fill="#f5c84c" stroke="#c98a10" stroke-width="1.4"/>';

  // ---------- head ----------
  const ears = pup
    ? el("M36 28 Q16 26 17 52 Q20 64 30 58 Q36 46 46 30Z", C.dark) + el("M84 28 Q104 26 103 52 Q100 64 90 58 Q84 46 74 30Z", C.dark)
    : el("M30 44 L27 10 Q42 12 52 27Z", C.coat) + el("M27 10 Q17 24 22 45 Q36 42 49 26 Q40 12 27 10Z", C.dark) + el("M90 44 L93 10 Q78 12 68 27Z", C.coat) + el("M93 10 Q103 24 98 45 Q84 42 71 26 Q80 12 93 10Z", C.dark);
  const skull = el("M60 20 C38 20 27 34 27 54 C27 80 40 90 60 90 C80 90 93 80 93 54 C93 34 82 20 60 20Z", C.coat);
  const beard = pup
    ? el("M60 60 C46 58 36 66 36 78 C36 90 47 95 60 95 C73 95 84 90 84 78 C84 66 74 58 60 60Z", C.hair, hairy)
    : el("M60 59 C43 55 28 64 25 78 Q21 90 28 97 L35 92 L37 102 L45 96 L49 107 L55 100 L60 109 L65 100 L71 107 L75 96 L83 102 L85 92 L92 97 Q99 90 95 78 C92 64 77 55 60 59Z", C.hair, hairy) +
      line("M38 80 Q36 86 37 91 M47 86 Q46 92 48 97 M73 86 Q74 92 72 97 M82 80 Q84 86 83 91", 1.4, C.shade);
  const brows = pup
    ? el("M37 45 Q42 38 51 43 Q51 47 46 47 Q41 46 37 45Z", C.hair) + el("M83 45 Q78 38 69 43 Q69 47 74 47 Q79 46 83 45Z", C.hair)
    : '<g class="dog-brows">' + el("M29 52 Q31 36 47 36 Q57 38 58 50 L52 47 L49 51 L44 47 L40 52 L36 48Z", C.hair, hairy) + el("M91 52 Q89 36 73 36 Q63 38 62 50 L68 47 L71 51 L76 47 L80 52 L84 48Z", C.hair, hairy) + "</g>";
  const ey = pup ? 55 : 56, er = pup ? 6.2 : 5.2;
  const eyes = mood === "sleep" ? line("M39 56 Q45 61 51 56 M69 56 Q75 61 81 56", 2.8)
    : mood === "happy" ? line("M39 59 Q45 51 51 59 M69 59 Q75 51 81 59", 3.2)
      : '<g class="dog-eyes">' + [45, 75].map((x) => '<circle cx="' + x + '" cy="' + ey + '" r="' + er + '" fill="' + C.ink + '"/><circle cx="' + (x + 1.9) + '" cy="' + (ey - 2) + '" r="' + (pup ? 2.1 : 1.7) + '" fill="#fff"/>').join("") + "</g>";
  const nose = el("M60 61 C53 61 50.500 64 51 67.500 C51.500 72 57 75 60 75 C63 75 68.500 72 69 67.500 C69.500 64 67 61 60 61Z", C.ink) + '<ellipse cx="57" cy="65" rx="2.800" ry="1.500" fill="#fff" opacity=".55"/>';
  const bone = '<g fill="#fff3d9" stroke="#d9b36a" stroke-width="1.6"><path d="M38 82 H82 Q84 75 90 77 Q96 80 92 85.500 Q96 91 90 94 Q84 96 82 89 H38 Q36 96 30 94 Q24 91 28 85.500 Q24 80 30 77 Q36 75 38 82Z"/></g>';
  const mouth = n === 5 ? line("M60 75 V80", 2.2) + bone
    : mood === "happy" ? el("M51 80 Q60 84 69 80 Q69 92 60 93 Q51 92 51 80Z", "#7c2638") + el("M55 87 Q60 83 65 87 Q65 99 60 99 Q55 99 55 87Z", C.pink) + line("M60 75 V81 M49 79 Q55 83.500 60 81 Q65 83.500 71 79", 2.2)
      : line("M60 75 V79 M52 80 Q56 84 60 79 Q64 84 68 80", 2.2);
  const blush = pup || mood === "happy" ? '<g fill="' + C.pink + '" opacity=".45"><ellipse cx="34" cy="67" rx="5" ry="3"/><ellipse cx="86" cy="67" rx="5" ry="3"/></g>' : "";
  let hat = "";
  if (n === 7) hat = '<g fill="none" stroke="#2b3550" stroke-width="2.6"><circle cx="45" cy="56" r="10.500"/><circle cx="75" cy="56" r="10.500"/><path d="M55.500 55 Q60 52 64.500 55"/></g>' +
    el("M40 13 L80 13 L78 27 Q60 33 42 27Z", "#27314d") + el("M60 -5 L99 9 L60 23 L21 9Z", "#36436a") + line("M60 9 L90 13 V25", 2, "#f5b82e") + '<circle cx="90" cy="28" r="3.600" fill="#f5b82e"/>';
  if (n === 8) hat = el("M39 23 L34 -2 L48 9 L60 -8 L72 9 L86 -2 L81 23 Q60 30 39 23Z", "#f7bf35", ' stroke="#c98a10" stroke-width="1.8" stroke-linejoin="round"') +
    '<circle cx="60" cy="15" r="3.600" fill="#d63f57"/><circle cx="47" cy="17" r="2.500" fill="#3b6fe0"/><circle cx="73" cy="17" r="2.500" fill="#3b6fe0"/>';
  const head = '<g class="dog-head">' + (pup ? skull + ears : ears + skull) + brows + eyes + blush + beard + nose + mouth + hat + "</g>";

  // ---------- extras for the first days at home ----------
  let front = "";
  if (n === 1) front = el("M14 104 Q60 88 106 104 Q116 132 108 164 H12 Q4 132 14 104Z", "#f3c6a0") + el("M14 104 Q60 88 106 104 L107 112 Q60 96 13 112Z", "#fff1e2") +
    '<g fill="#e39b66" opacity=".75"><circle cx="34" cy="130" r="4"/><circle cx="62" cy="122" r="4"/><circle cx="88" cy="134" r="4"/><circle cx="48" cy="150" r="4"/><circle cx="76" cy="153" r="4"/></g>';
  if (n === 1 && mood === "sleep") front += '<g class="dog-zzz">' + line("M95 10 H105 L95 22 H105", 2.8, "#8793ad") + line("M110 -4 H117 L110 5 H117", 2.2, "#8793ad") + "</g>";
  if (n === 2 && o.full) front = '<circle cx="104" cy="152" r="10" fill="#e8574f"/>' + line("M96 147 Q104 153 113 148", 2.2, "#fff");
  return '<svg class="dog ' + mood + (o.full ? " full" : "") + '" viewBox="' + (o.full ? "-6 -14 132 180" : o.icon ? "6 -12 108 118" : "-6 -12 132 132") + '" aria-hidden="true" focusable="false">' + body + neck + head + bow + front + "</svg>";
}
