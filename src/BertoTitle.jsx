import { useId } from "react";

// Each guide follows the pen through one filled outline. Cross the t and
// slash the ø last, after the lettering is in place.
const strokes = [
  {
    outline:
      "M1 25Q9 7 20 1.5C25 0 17 12 7 18L6 20C24 4 22 22 5 25.5L2.5 24.5C20 18 20 10 5 22L3 26ZM8 16Q17 10 20 3Q14 6 8 16Z",
    guide: "M2 26Q8 10 20 2Q21 8 6 18L4 23C23 1 24 22 3 25",
    start: 0,
    duration: 250,
  },
  {
    outline:
      "M23 20C36 17 36 7 29 10C21 13 15 29 26 25Q32 23 39 15L38 15Q20 30 23 20ZM23.5 18.5Q29 9 32 11Q33 15 23.5 18.5Z",
    guide: "M20 20C35 18 36 6 28 12C20 18 16 35 39 15",
    start: 210,
    duration: 175,
  },
  {
    outline: "M31 25 40 11l2.5.5-5 7Q48 8 52 10l-2.5 3Q47 11 33 25Z",
    guide: "M42 10L32 26Q46 9 51 11",
    start: 360,
    duration: 125,
  },
  {
    outline: "M47 25Q50 16 63 2l2.5.5Q39 34 59 20Q48 30 47 25Z",
    guide: "M65 1Q37 36 59 20",
    start: 455,
    duration: 155,
  },
  {
    outline: "M43 7 90 4 49 8.5Z",
    guide: "M42 7L91 4",
    start: 745,
    duration: 125,
  },
  {
    outline:
      "M74 9C64 8 51 29 66 25C76 22 84 9 74 9ZM74 10.5C82 10.5 67 26 62 23C59 20 69 10.5 74 10.5Z",
    guide: "M76 10C65 8 52 30 68 23C77 19 82 8 73 10",
    start: 575,
    duration: 170,
  },
  {
    outline: "M85 4.5 70 18.5 54 29 68 17Z",
    guide: "M54 29L86 4",
    start: 850,
    duration: 115,
  },
];

function sign({ currentTarget: svg, pointerType }) {
  if (
    pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  svg
    .getAnimations({ subtree: true })
    .forEach((animation) => animation.cancel());
  svg.querySelectorAll("mask").forEach((mask, i) => {
    const { start, duration } = strokes[i];
    mask
      .querySelector("rect")
      .animate([{ opacity: 0.13 }, { opacity: 0.13 }], start + duration);
    mask
      .querySelector("path")
      .animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        delay: start,
        duration,
        easing: "ease-in-out",
      });
  });
}

export default function BertoTitle() {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      width="110"
      height="42"
      viewBox="-8 -6 110 42"
      fill="currentColor"
      fillRule="evenodd"
      stroke="currentColor"
      strokeWidth="0.55"
      strokeLinejoin="round"
      className="berto-title"
      style={{ display: "block", color: "var(--header-rule-color)" }}
      onPointerEnter={sign}
    >
      <defs>
        {strokes.map(({ guide }, i) => (
          <mask
            key={guide}
            id={id + i}
            maskUnits="userSpaceOnUse"
            x="-4"
            y="-4"
            width="102"
            height="38"
          >
            <rect
              x="-4"
              y="-4"
              width="102"
              height="38"
              fill="white"
              stroke="none"
            />
            <path
              d={guide}
              fill="none"
              stroke="white"
              strokeWidth="6"
              pathLength="1"
              strokeDasharray="1 2"
              strokeDashoffset="1"
            />
          </mask>
        ))}
      </defs>
      {strokes.map(({ outline }, i) => (
        <path key={outline} d={outline} mask={`url(#${id + i})`} />
      ))}
    </svg>
  );
}
