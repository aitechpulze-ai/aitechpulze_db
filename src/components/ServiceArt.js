import styles from "./Hero.module.css";

const art = {
  "web-development": <>
    <rect x="21" y="27" width="98" height="78" rx="10" />
    <path d="M22 44h96M31 36h1m6 0h1m6 0h1" />
    <path d="M41 58h9l6 23h30l7-17H53M60 89h1m19 0h1" strokeWidth="4" />
    <circle cx="105" cy="88" r="16" />
    <path d="M98 88l5 5 9-10" />
  </>,
  "custom-software": <>
    <rect x="19" y="24" width="102" height="84" rx="10" />
    <path d="M20 41h99M36 42v65M26 33h1m6 0h1m6 0h1" />
    <path d="M49 75l17-16 13 7 26-16m-9 0h9v9" fill="none" />
    <path d="M52 95v-9m16 9V75m16 20V81m16 14V69" strokeWidth="7" />
  </>,
  "ai-chatbot-development": <>
    <path d="M38 35h64q13 0 13 13v33q0 13-13 13H61l-20 14V94h-3q-13 0-13-13V48q0-13 13-13Z" />
    <path d="M70 35V22M17 57v16m106-16v16M59 79q11 8 22 0" fill="none" />
    <circle cx="70" cy="18" r="5" />
    <path d="M52 56v8m36-8v8" strokeWidth="7" />
  </>,
  "mobile-app-development": <>
    <rect x="41" y="10" width="58" height="110" rx="12" />
    <path d="M62 19h16M64 110h12" />
    <rect x="53" y="33" width="34" height="26" rx="5" />
    <path d="M53 72h31M53 81h20M53 90h26" />
    <circle cx="97" cy="78" r="16" />
    <path d="M90 78l5 5 9-10" />
  </>,
};

export default function ServiceArt({ slug }) {
  return <svg className={styles.art} aria-hidden="true" viewBox="0 0 140 132"
    fill="#101932" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="70" cy="68" rx="67" ry="44" transform="rotate(-36 70 68)" fill="none" opacity=".38" strokeDasharray="3 6" />
    <g>{art[slug]}</g>
  </svg>;
}
