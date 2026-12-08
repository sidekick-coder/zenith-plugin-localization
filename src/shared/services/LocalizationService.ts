import { LoggerService } from '@sidekick-coder/zenith-kit/shared'

export interface Locale {
    code: string
    source: string
    entries: Record<string, string>
}

export interface LocalizationServiceOptions {
    locale?: string
    debug?: boolean
    logger?: LoggerService
}

export default class LocalizationService {
    public static __container_key = 'LocalizationService'

    public locale: string
    public debug: boolean = false
    public logger: LoggerService

    public locales: Locale[]
    public entries: Locale['entries']

    constructor(data: LocalizationServiceOptions = {}) {
        this.locale = data.locale || 'en'
        this.debug = data.debug || false
        this.logger = data.logger || new LoggerService()
        this.locales = []
        this.entries = {}

        if (this.debug) {
            this.logger.debug('initialized in debug mode', { locale: this.locale })
        }
    }

    public addLocale(locale: Locale) {
        this.locales.push(locale)

        if (this.debug) {
            this.logger.debug('added locale', {
                locale: locale.code,
                source: locale.source,
                keys: Object.keys(locale.entries).length
            })
        }
    }

    public setLocale(code: string) {
        const entries = {} as Record<string, string>

        const items = this.locales
            .filter(l => l.code === code)
            .map(l => Object.entries(l.entries))
            .flat()


        for (const [key, value] of items) {
            entries[key] = value
        }

        this.locale = code
        this.entries = entries

        if (this.debug) {
            this.logger.debug('set locale', {
                locale: this.locale,
                keys: Object.keys(this.entries).length
            })
        }
    }

    public parse(payload: string, args: any = {}): string {
        let translation = payload

        if (!Object.keys(args).length) {
            return translation
        }

        Object.entries(args).forEach(([key, value]) => {
            translation = translation.replace(`:${key}`, String(value))
        })

        return translation
    }

    public t(key: string, args: any = {}): string {
        const entry = this.entries[key]

        if (!entry && this.debug) {
            this.logger.debug(`missing translation for key "${key}"`, {
                key,
                locale: this.locale
            })

            return this.parse(key, args)
        }

        return this.parse(entry || key, args)
    }

    public date(data: string | number | Date) {
        const date = new Date(data)

        return date.toLocaleDateString(this.locale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        })
    }

    public datetime(data: string | number | Date) {
        const date = new Date(data)

        return date.toLocaleString(this.locale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        })
    }

    public listLocales() {
        const locales = [] as { code: string, name: string, source: string }[]

        // default en 
        locales.push({
            code: 'en',
            name: 'English',
            source: 'default'
        })

        for (const locale of this.locales) {
            if (locale.code === 'en') {
                continue
            }

            locales.push({
                code: locale.code,
                name: locale.code,
                source: locale.source
            })
        }

        return locales
    }

    public list() {
        const entries = [] as any[]

        for (const locale of this.locales) {
            for (const [key, value] of Object.entries(locale.entries)) {
                entries.push({
                    locale: locale.code,
                    source: locale.source,
                    key,
                    value
                })
            }
        }

        return entries
    }
}

