/**
 * Strips the site chrome on the centre-specific campaign pages (paid-ad landing pages):
 *  - header: only the logo stays (no top bar, search, stream/Franchise/Apply nav or mobile menu button)
 *  - footer: only the bottom strip stays (copyright + Privacy / Terms)
 * The rules are rendered by the page itself, so every other page keeps the full header and footer.
 */
const css = [
  ".topbar",
  ".site-header .site-search",
  ".site-header .site-nav",
  ".site-header .menu-toggle",
  "#section-footer .footer-streams",
  "#section-footer .footer-main",
].join(",") + "{display:none!important}";

export default function CampaignChrome() {
  return <style>{css}</style>;
}
