import { defineListener } from '@sidekick-coder/zenith-kit/client'
import { config, container, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import LocalizationService from '#server/services/LocalizationService.ts'

export default defineListener('plugins:loaded', async () => {
    const localization = new LocalizationService({
        debug: config.getOne(['localization.debug', 'app.debug'], false),
        logger: logger.child({ label: 'localization' })
    })

    container.set(LocalizationService, localization)

    await emmitter.emitAndWait('localization:registered', { localization })

    await localization.load()
})
