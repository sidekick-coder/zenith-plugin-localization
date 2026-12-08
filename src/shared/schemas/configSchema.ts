import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface ConfigSchema extends ValidatorOutput<typeof configSchema> { }

export function configSchema() {
    return validator.create(v => v.object({
        debug: v.optional(v.boolean()),
        report_missing_keys: v.optional(v.boolean()),
        locale: v.nullish(v.string()),
        locale_fallback: v.nullish(v.string()),
    }))
}
