/* NO / EN switch for the page headers. Shows both codes with the current one
   lit, so it reads as a setting rather than a link. `className` carries the
   page's header-control chrome. */
export default function LangToggle({ lang, onToggle, className = "" }) {
  const on = "text-amber-deep";
  const off = "opacity-55";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={lang === "no" ? "Switch to English" : "Bytt til norsk"}
      className={className}
    >
      <span className={lang === "no" ? on : off}>NO</span>
      <span aria-hidden="true" className="opacity-40"> / </span>
      <span className={lang === "en" ? on : off}>EN</span>
    </button>
  );
}
