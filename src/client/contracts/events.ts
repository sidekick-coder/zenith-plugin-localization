import type LocalizationService from '#client/services/LocalizationService.ts'

declare module '@sidekick-coder/zenith-kit/client' {
    interface EventContract {
        'localization:registered': {
            localization: LocalizationService
        },
        'localization:loaded': {
            localization: LocalizationService 
        }
    }
}
