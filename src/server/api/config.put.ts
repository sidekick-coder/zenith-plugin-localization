import { config, defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'
import localization from '#server/facades/localization.ts'

export default defineAuthHandler(async ({ body, acl }) => {
    acl.authorize('update', 'Config', { key: 'localization' })

    const payload = validator.validate(body, configSchema)

    config.set('localization.debug', payload.debug)
    config.set('localization.report_missing_keys', payload.report_missing_keys)
    config.set('localization.locale', payload.locale)
    config.set('localization.locale_fallback', payload.locale_fallback)

    localization.reportMissingKeys = payload.report_missing_keys || false
    localization.setLocale(payload.locale || 'en')

    return config.get('localization', {})
})
