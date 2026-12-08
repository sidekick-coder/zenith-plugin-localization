import { basePath, defineListener } from '@sidekick-coder/zenith-kit/server'

export default defineListener('localization:registered', async ({ localization }) => {
    localization.addSource({
        id: 'core',
        directory: basePath('locales')
    })
})
