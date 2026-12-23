// Shown in place of a property photo we don't have yet. Three of the four
// dharamshalas turned out impossible to verify from web search alone — "Jain
// Bhavan" and "Udaseen Ashram" are both generic names shared by unrelated
// buildings and even unrelated religious traditions across Delhi and
// Rajasthan — so rather than risk showing someone else's building, this
// renders an honest placeholder. Same visual language as
// TempleImageFallback (warm parchment, thin gold line art) so it reads as
// "verified placeholder", not a broken image.
export default function DharamshalaImageFallback({ className = '' }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F7F1E3] dark:bg-zinc-800 ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="52"
        height="52"
        viewBox="0 0 64 64"
        fill="none"
        stroke="#C89B3C"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: 0.55 }}
      >
        <rect x="12" y="24" width="40" height="30" />
        <path d="M8 24 32 10 56 24" />
        <line x1="22" y1="32" x2="22" y2="54" />
        <line x1="32" y1="32" x2="32" y2="54" />
        <line x1="42" y1="32" x2="42" y2="54" />
        <rect x="27" y="42" width="10" height="12" />
      </svg>
      <p className="max-w-[220px] text-center text-[0.875rem] font-medium leading-snug text-[#7A5C12] dark:text-amber-200/70">
        Photo pending — Panchayat Office verification
      </p>
    </div>
  );
}
