import { defineListener } from '@sidekick-coder/zenith-kit/server'
import { config, container, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import LocalizationService from '#server/services/LocalizationService.ts'

export default defineListener('plugins:loaded', async () => {
    const localization = new LocalizationService({
        debug: config.getOne(['localization.debug', 'app.debug'], false),
        reportMissingKeys: config.get('localization.report_missing_keys', false),
        logger: logger.child({ label: 'localization' }),
        locale: config.get('localization.locale', 'en'),
    })

    container.set(LocalizationService, localization)

    await emmitter.emitAndWait('localization:registered', { localization })

    await localization.load()

    localization.setLocale(config.get('localization.locale', 'en'))
})
