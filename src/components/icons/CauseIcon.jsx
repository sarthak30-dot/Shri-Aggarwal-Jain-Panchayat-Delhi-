// Line icons for the donation causes, replacing the emoji (🏛️ 🐦 📚 🏠) that
// stood here. Emoji render in each platform's own cartoon style, which sat
// badly against the archival photography, and they carry no stroke weight in
// common with the rest of the page.
//
// These are deliberately secular and architectural — a shikhara outline, a
// bird, a book, a doorway. None is a Jain symbol, and none is used as one.
const paths = {
  temple: (
    <>
      <path d="M12 2.5 7.5 9h9L12 2.5Z" />
      <path d="M9 9v3.5M12 9v3.5M15 9v3.5" />
      <path d="M6 12.5h12v3H6z" />
      <path d="M7.5 15.5V21M16.5 15.5V21" />
      <path d="M10.5 21v-3a1.5 1.5 0 0 1 3 0v3" />
      <path d="M4.5 21h15" />
    </>
  ),
  bird: (
    <>
      <path d="M20.5 6.5a2 2 0 0 1-2 2h-1.2l-3.1 4.1V17a4 4 0 0 1-4 4H5.5l2-3.2a6.5 6.5 0 0 1-3-5.5 6 6 0 0 1 6-6h3.2l3.3-2.8v2.1a2 2 0 0 1 2 1.9Z" />
      <path d="M16.6 6.4h.01" />
    </>
  ),
  book: (
    <>
      <path d="M4 4.5h5.5A2.5 2.5 0 0 1 12 7v12a2 2 0 0 0-2-2H4Z" />
      <path d="M20 4.5h-5.5A2.5 2.5 0 0 0 12 7v12a2 2 0 0 1 2-2h6Z" />
    </>
  ),
  house: (
    <>
      <path d="M3.5 10.5 12 4l8.5 6.5" />
      <path d="M5.5 9.8V20h13V9.8" />
      <path d="M10 20v-5.5h4V20" />
      <path d="M2.5 20h19" />
    </>
  ),
};

export default function CauseIcon({ name, size = 30 }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {d}
    </svg>
  );
}
