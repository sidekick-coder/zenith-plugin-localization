import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import localization from '#server/facades/localization.ts'

export default defineHandler(async ({ query }) => {

    const payload = validator.validate(query, v => v.object({ raw: v.optional(v.extras.boolean()), }))

    if (payload.raw) {
        return localization.locales
    }

    return localization.listLocales()
})
