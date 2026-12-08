import path from 'node:path'
import { tryCatch, validator } from '@sidekick-coder/zenith-kit/shared'
import { emmitter, readAndParse } from '@sidekick-coder/zenith-kit/server'
import fg from 'fast-glob'
import BaseService from '#shared/services/LocalizationService.ts'

export interface LocalizationSource {
    id: string
    directory: string
    extensions?: ('json' | 'yml' | 'yaml')[]
}

export default class LocalizationService extends BaseService {
    public sources: LocalizationSource[] = []

    public addSource(source: Omit<LocalizationSource, 'locales'>) {
        this.sources.push({
            id: source.id,
            directory: source.directory,
            extensions: source.extensions || ['json', 'yml', 'yaml']
        })
    }

    public async loadSource(source: LocalizationSource) {
        const extensions = source.extensions || ['json', 'yml', 'yaml']
        const pattern = `**/*.{${extensions.join(',')}}`

        const files = await fg(pattern, {
            cwd: source.directory,
            absolute: true
        })

        const schema = validator.create(v => v.record(v.string(), v.string()))

        for (const file of files) {
            const code = path.basename(file, path.extname(file))

            const entries = await readAndParse(file)

            const [error, validatedEntries] = await tryCatch(() => validator.validate(entries, schema))

            if (error) {
                this.logger.error('failed to load file ', {
                    source: source.id,
                    filename: file,
                    error: error.message
                })
                continue
            }

            this.addLocale({
                code,
                source: source.id,
                entries: validatedEntries
            })

        }
    }

    public async load() {
        for (const source of this.sources) {
            await this.loadSource(source)
        }

        await emmitter.emitAndWait('localization:loaded', { localization: this })
    }
}
