/**
 * ProtocolMark — the mark of MCP, HCP or VCP, in the drawing made for the theme on screen. Both are in the page and
 * vcp-archetypes.css shows one (.protocol-mark-light, .protocol-mark-dark), so the choice needs no script. Decorative: the
 * protocol's name always stands beside it.
 */
export function ProtocolMark({ protocol, size, className }: { protocol: 'mcp' | 'hcp' | 'vcp'; size: number; className: string }) {
  return (['tight', 'dark'] as const).map((drawing) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={drawing}
      src={`/assets/marks/${protocol}-mark-${drawing}.png`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      className={`${className} protocol-mark-${drawing === 'dark' ? 'dark' : 'light'}`}
    />
  ));
}
