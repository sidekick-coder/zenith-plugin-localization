import { LoggerService } from '@sidekick-coder/zenith-kit/shared'

export interface Locale {
    code: string
    source: string
    entries: Record<string, string>
}

export interface LocalizationServiceOptions {
    locale?: string
    debug?: boolean
    reportMissingKeys?: boolean
    logger?: LoggerService
}

export interface DateOptions {
    hours?: boolean
    minutes?: boolean
    seconds?: boolean
}

export default class LocalizationService {
    public static __container_key = 'LocalizationService'

    public locale: string
    public debug: boolean = false
    public reportMissingKeys: boolean = false
    public logger: LoggerService

    public locales: Locale[]
    public entries: Locale['entries']

    constructor(data: LocalizationServiceOptions = {}) {
        this.locale = data.locale || 'en'
        this.debug = data.debug || false
        this.reportMissingKeys = data.reportMissingKeys || false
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

    /**
     * Parse a translation string with arguments.
     * @param payload The translation string to parse.
     * @param args The arguments to replace in the translation string.
     * @returns The parsed translation string.
     */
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

    /**
     * Translate a key to the current locale.
     * @param key The key to translate.
     * @param args The arguments to replace in the translation string.
     * @example
     * const greeting = localization.translate('Hello, :name', { name: 'John' })
     * console.log(greeting) // "Hello, John!"
     * @returns The translated string.
     */
    public translate(key: string, args: any = {}): string {
        const entry = this.entries[key]

        if (!entry && this.reportMissingKeys) {
            this.logger.warn(`missing translation for key "${key}"`, {
                key,
                locale: this.locale
            })

            return this.parse(key, args)
        }

        return this.parse(entry || key, args)
    }


    /**
     * Format a date to the current locale.
     * @param data The date to format.
     * @returns The formatted date string.
     */
    public date(data: string | number | Date, options: DateOptions = {}) {
        const date = new Date(data)

        const opt: Intl.DateTimeFormatOptions = {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        }

        if (options.hours) {
            opt.hour = '2-digit'
        }

        if (options.minutes) {
            opt.minute = '2-digit'
        }

        if (options.seconds) {
            opt.second = '2-digit'
        }

        return date.toLocaleDateString(this.locale, opt)
    }

    public t: LocalizationService['translate'] = (...args) => {
        return this.translate(...args)
    }

    public d: LocalizationService['date'] = (...args) => {
        return this.date(...args)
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

