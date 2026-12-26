/** /.well-known/api-catalog (RFC 9727): where an agent finds this site's description. vercel.json gives the file its type. */
import { agentApiCatalog } from '@vf/site-kit/agent-description';
import { describeForAgents } from '@/lib/for-agents';

export const dynamic = 'force-static';

export function GET() {
  return new Response(JSON.stringify(agentApiCatalog(describeForAgents()), null, 2), {
    headers: { 'Content-Type': 'application/linkset+json; charset=utf-8' },
  });
}
