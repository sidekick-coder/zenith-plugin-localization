import { config, defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'
import localization from '#server/facades/localization.ts'

export default defineAuthHandler(async ({ body, acl }) => {
    acl.authorize('update', 'Config', { key: 'localization' })

    const payload = validator.validate(body, configSchema)

    config.set('localization.debug', payload.debug)
    config.set('localization.locale', payload.locale)
    config.set('localization.locale_fallback', payload.locale_fallback)

    localization.setLocale(payload.locale || 'en')

    return config.get('localization', {})
})
