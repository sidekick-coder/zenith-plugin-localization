import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import localization from '#server/facades/localization.ts'

export default defineHandler(async () => {
    return localization.listLocales()
})
