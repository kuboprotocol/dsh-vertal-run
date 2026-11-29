import { fileURLToPath } from 'node:url'

import * as SkillFilesystem from '@deepseek-ai/dsh-skill-filesystem'

export const name = 'vertal-run-skills'

// Mounts the packaged Vertal Run skill (when to run code remotely, its limits, how to read results).
export function apply(ctx) {
  return ctx.plugin(SkillFilesystem, {
    providerName: 'vertal-run',
    includeDefaultRoots: false,
    customSkillDirs: [fileURLToPath(new URL('skills/', import.meta.url))],
    watch: false,
  })
}
