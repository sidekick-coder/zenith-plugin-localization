import { container } from '@sidekick-coder/zenith-kit/client'
import LocalizationService from '#client/services/LocalizationService.ts'

const localization = container.proxy(LocalizationService)

export const $t: LocalizationService['translate'] = (...args) => {
    return localization.t(...args)
}

export const $d: LocalizationService['date'] = (...args) => {
    return localization.date(...args)
}

export default localization
