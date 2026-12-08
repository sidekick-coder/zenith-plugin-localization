import { basePath, defineListener } from '@sidekick-coder/zenith-kit/server'
import localization from '#server/facades/localization.ts'

export default defineListener('page:request:start', async (ctx) => {
    ctx.setConfigValue('localization', { 
        debug: localization.debug, 
        report_missing_keys: localization.reportMissingKeys,
        locale: localization.locale,
        // locale_fallback: localization.locale_fallback,
    })
})
