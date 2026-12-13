// Sitaray's own mark, taken from the store theme we built for them (shopsitaray.com). Used with the client's permission.
export function SitarayLogo({ className, title = "Sitaray" }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 1280 580" role="img" aria-label={title} focusable="false">
      <rect x="0" y="312" width="61" height="56" fill="#a55a3b" />
      <g fill="currentColor">
        <path d="M93 189H335V267H164V297H531V368H93Z" />
        <path d="M563 247L635 246L637 579L565 580Z" />
        <path d="M670 0H739V296H930V368H670Z" />
        <path d="M802 123Q806 164 846 168Q806 172 802 213Q798 172 758 168Q798 164 802 123Z" />
        <rect x="855" y="140" width="60" height="56" />
        <rect x="944" y="296" width="335" height="72" />
      </g>
    </svg>
  );
}

/** The mark with the spaced SITARAY wordmark under it, as on the store's header. */
export function SitarayLockup({ className, markClassName, wordClassName }: { className?: string; markClassName?: string; wordClassName?: string }) {
  return (
    <span className={className}>
      <SitarayLogo className={markClassName} />
      <span className={wordClassName} aria-hidden="true">SITARAY</span>
    </span>
  );
}
