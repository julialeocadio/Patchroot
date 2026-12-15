import type { CSSProperties } from "react";
import "./code-rain.css";

const alphabet = "10ABCDEF37:アイウカキソナリハメ";

// Una semilla fija mantiene iguales el HTML inicial y el primer render.
function createStreams() {
  let seed = 18;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  return Array.from({ length: 64 }, (_, index) => {
    const length = 7 + Math.floor(random() * 14);
    const glyphs = Array.from({ length }, () => alphabet[Math.floor(random() * alphabet.length)]);
    const style: CSSProperties = {
      left: ((index + random()) * 100 / 64) + "%",
      opacity: 0.12 + random() * 0.17,
      fontSize: 10 + Math.floor(random() * 5),
      animationDuration: (16 + random() * 19) + "s",
      animationDelay: (-1 - random() * 33) + "s",
    };
    return { glyphs, style };
  });
}
const streams = createStreams();

export default function CodeRain() {
  return (
    <div className="pr-code-rain" aria-hidden="true">
      {streams.map(({ glyphs, style }, index) => (
        <span key={index} style={style}>
          {glyphs.slice(0, -1).join("\n") + "\n"}<b>{glyphs[glyphs.length - 1]}</b>
        </span>
      ))}
    </div>
  );
}
