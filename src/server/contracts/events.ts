import type LocalizationService from '#server/services/LocalizationService.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface EventContract {
        'localization:registered': {
            localization: LocalizationService
        },
        'localization:loaded': {
            localization: LocalizationService 
        }
    }
}
