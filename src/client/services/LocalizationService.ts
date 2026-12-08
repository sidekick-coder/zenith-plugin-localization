import { emmitter, fetcher } from '@sidekick-coder/zenith-kit/client'
import BaseService from '#shared/services/LocalizationService.ts'
import type { Locale } from '#shared/services/LocalizationService.ts'

export default class LocalizationService extends BaseService {
    public async load() {
        const [error, locales] = await fetcher.try<Locale[]>('/api/localization/locales', { query: { raw: true } })

        if (error) {
            this.logger.error('failed to load locales', { error: error.message })
            return
        }

        for (const locale of locales) {
            this.addLocale(locale)
        }

        await emmitter.emitAndWait('localization:loaded', { localization: this })
    }
}
