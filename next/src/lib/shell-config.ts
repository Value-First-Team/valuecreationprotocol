/**
 * Shell config — valuecreationprotocol.com
 *
 * SINGLE SOURCE: this node's nav / headerHat / mobile-bottom-bar / footer
 * columns / legal / social links come from the shared constellation registry
 * (CONSTELLATION_PRESETS['vcp'].shellConfig in @vf/site-kit), NOT a local
 * literal. The shared SiteShell is the FRAME; the preset is VCP's own IDENTITY
 * within it — the calm, technical, documentation voice ported from the Astro
 * chrome, not a marketing surface.
 *
 * Retired 2026-09-04 (queue card 2026-09-04-retire-remaining-footer-forks).
 * Every field of the former local SHELL_CONFIG was diffed against the preset in
 * this site's INSTALLED kit first, and THREE differed — all of them real per-node
 * intent rather than drift, so all three were PROMOTED UP into the preset
 * (@vf/site-kit 0.22.1) rather than flattened:
 *
 *   navPrimary + the Methodology footer column   gained 'Language of Value'
 *     (/language-of-value, a real route on this site)
 *   footerLegal   points at THIS site's own /privacy and /terms (both real
 *     routes here) rather than the consultancy's. VCP is an open protocol with
 *     its own legal surface; sending its readers off-domain for terms would be a
 *     different claim about what this node is.
 *   navBreakpoint 'lg'   measured, not assumed — the measurement now travels
 *     with the field in the kit (0.22.1). Short version: the shell picks the
 *     horizontal-nav breakpoint from a link COUNT and this node's problem is
 *     label WIDTH, so it states its own answer.
 *
 * Diffed again after the promotion: 0 of 7 fields differ, with the differ
 * calibrated against a deliberately wrong preset first (7 of 7 differ) so the
 * zero means something.
 *
 * When the chrome changes, change the PRESET in the kit and repin. The settings this
 * site lays over it are the ones at the foot of this file, and nothing else.
 *
 * This module stays as the site's stable import point (SiteShell in
 * src/app/layout.tsx imports SHELL_CONFIG from here).
 *
 * THE BANNER NAMES THE PROTOCOL'S VERSION, so it has to agree with the pages
 * that state it (/protocol-stack and /terms, from PROTOCOL_VERSION in
 * lib/site.ts). The preset says "An open protocol · v1.0" from @vf/site-kit
 * 0.262.0-door.3 (release/0.262.0-door). A repin onto a kit whose preset names another
 * version stops the build below, by name, instead of shipping a banner the
 * pages contradict; the fix is the preset in the kit, then a repin.
 *
 * Source: constellation registry (@vf/site-kit/registry) — CONSTELLATION_PRESETS['vcp']
 */

import { CONSTELLATION_PRESETS } from '@vf/site-kit/registry';
import type { SiteShellConfig } from '@vf/site-kit/types';
import { PROTOCOL_PEERS, PROTOCOL_VERSION, SITE } from '@/lib/site';

const preset = CONSTELLATION_PRESETS['vcp'];

if (!preset?.shellConfig) {
  throw new Error(
    "CONSTELLATION_PRESETS['vcp'].shellConfig is missing — the Value Creation " +
      'Protocol shell cannot render without its registry preset. Bump ' +
      '@vf/site-kit to a commit whose registry carries the vcp node shellConfig ' +
      '(0.22.1 or later, which is where Language of Value, the site-local legal ' +
      'links and navBreakpoint live).'
  );
}

const bannerLabel = preset.shellConfig.headerHat?.highlight?.label ?? '';
if (!bannerLabel.endsWith(`· v${PROTOCOL_VERSION}`)) {
  throw new Error(
    `CONSTELLATION_PRESETS['vcp'] labels the banner "${bannerLabel}", but this site states the protocol at ` +
      `v${PROTOCOL_VERSION} (PROTOCOL_VERSION in src/lib/site.ts). Change the preset in @vf/site-kit and repin, ` +
      'or move PROTOCOL_VERSION together with the pages that state it.'
  );
}

/**
 * THE FOOTER'S LINKS (26 December 2026). The preset's columns, with this site's three settings over them:
 * /the-protocol follows the home link in "The protocol", under the page's own title; and Office Hours is off, because
 * the program ended on 14 December 2026; the positioning paper is off with its page. Each does nothing once the preset says the same, so a later repin is safe.
 */
const PROTOCOL_PAGE = { label: 'What the Value Creation Protocol is', href: '/the-protocol' };

const footerColumns = preset.shellConfig.footerColumns.map((column) => {
  const items = column.items.filter((item) => item.label !== 'Office Hours' && item.href !== '/positioning');
  if (column.id !== 'protocol' || items.some((item) => item.href === PROTOCOL_PAGE.href)) return { ...column, items };
  return { ...column, items: [...items.slice(0, 1), PROTOCOL_PAGE, ...items.slice(1)] };
});

if (!footerColumns.some((column) => column.items.some((item) => item.href === PROTOCOL_PAGE.href))) {
  throw new Error("CONSTELLATION_PRESETS['vcp'] has no 'protocol' footer column, so the footer would lose its link to /the-protocol.");
}

/** The banner's Human Context Protocol link opens the specification, as every other HCP link here does; the rest of the banner is the preset's. */
const headerHat = preset.shellConfig.headerHat && {
  ...preset.shellConfig.headerHat,
  links: preset.shellConfig.headerHat.links?.map((link) => (link.label === PROTOCOL_PEERS.hcp.name ? { ...link, href: PROTOCOL_PEERS.hcp.url } : link)),
};

/** The footer's GitHub link opens the repository where it is now. The preset's address forwards there. */
const socialLinks = preset.shellConfig.socialLinks?.map((link) => (link.label === 'GitHub' ? { ...link, href: SITE.github } : link));

/** The search box keeps to its icon until 1280px: from 1024 the full menu leaves its words no room (Motif, 26 December 2026). */
export const SHELL_CONFIG: SiteShellConfig = { ...preset.shellConfig, headerHat, footerColumns, socialLinks, searchWordsFrom: 'xl' };
