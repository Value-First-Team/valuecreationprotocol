/** /for-agents.md: this site described for an AI agent, to read (lib/for-agents.ts). */
import { agentDescriptionMarkdown } from '@vf/site-kit/agent-description';
import { TEXT_FILE_TYPE } from '@/lib/agent-paths';
import { describeForAgents } from '@/lib/for-agents';

export const dynamic = 'force-static';

export function GET() {
  return new Response(agentDescriptionMarkdown(describeForAgents()), {
    headers: { 'Content-Type': `${TEXT_FILE_TYPE}; charset=utf-8` },
  });
}
