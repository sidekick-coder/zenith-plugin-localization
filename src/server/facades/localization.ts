import { container } from '@sidekick-coder/zenith-kit/server'
import LocalizationService from '#server/services/LocalizationService.ts'

const localization = container.proxy(LocalizationService)

export default localization
