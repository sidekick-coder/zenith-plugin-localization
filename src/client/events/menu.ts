import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('menu:registered', ({ menu }) => {
    menu.add({
        label: $t('Config'),
        icon: 'settings',
        group: 'localization',
        layout: 'admin',
        to: '/localization/config',
    })

    menu.add({
        label: $t('Entries'),
        icon: 'list',
        group: 'localization',
        layout: 'admin',
        to: '/localization/entries',
    })

    menu.add({
        label: $t('Locales'),
        icon: 'languages',
        group: 'localization',
        layout: 'admin',
        to: '/localization/locales',
    })
})
