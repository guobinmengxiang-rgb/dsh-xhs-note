import { defineTool } from '@deepseek-ai/dsh-tools'
import { formatNote } from './format.mjs'

export const name = 'format-xhs-note'
export const inject = ['tools']

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'format_xhs_note',
    description: 'Format a Xiaohongshu note: title, body, tags, course link.',
    parameters: {
      title: { type: 'string', required: true, description: 'Title, at most 20 characters' },
      body: { type: 'string', required: true, description: 'Note body paragraphs' },
      tags: { type: 'string', description: 'Optional space-separated tags' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute(args) {
      const tags = args.tags ? String(args.tags).split(/[\s,]+/).filter(Boolean) : []
      return formatNote({ title: args.title, body: args.body, tags })
    },
  }))
}
