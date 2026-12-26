/** /.well-known/api-catalog (RFC 9727): where an agent finds this site's description. vercel.json gives the file its type. */
import { agentApiCatalog } from '@vf/site-kit/agent-description';
import { TEXT_FILE_TYPE } from '@/lib/agent-paths';
import { describeForAgents } from '@/lib/for-agents';

export const dynamic = 'force-static';

export function GET() {
  // The kit names the description's type as text/markdown; this site sends it as plain text (lib/agent-paths.ts).
  const catalog = JSON.stringify(agentApiCatalog(describeForAgents()), null, 2).replaceAll('"text/markdown"', `"${TEXT_FILE_TYPE}"`);
  return new Response(catalog, {
    headers: { 'Content-Type': 'application/linkset+json; charset=utf-8' },
  });
}
