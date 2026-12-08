<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { defineColumns, fetcher } from '@sidekick-coder/zenith-kit/client'
import { PageSubtitle, PageTitle, TextField, ZBtn, ZDataTable, ZIcon } from '@sidekick-coder/zenith-kit/components'

interface EntryRow {
    locale: string
    source: string
    key: string
    value: string
}

const items = ref<EntryRow[]>([])
const loading = ref(false)
const search = ref('')

const filteredItems = computed(() => {
    const query = search.value.trim().toLowerCase()

    if (!query) {
        return items.value
    }

    return items.value.filter(item => [item.locale, item.source, item.key, item.value]
        .some(value => value.toLowerCase().includes(query)))
})

const columns = defineColumns<EntryRow>([
    {
        id: 'locale',
        label: $t('Locale'),
        field: 'locale',
    },
    {
        id: 'source',
        label: $t('Source'),
        field: 'source',
    },
    {
        id: 'key',
        label: $t('Key'),
        field: 'key',
    },
    {
        id: 'value',
        label: $t('Value'),
        field: 'value',
    },
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<EntryRow[]>('/api/localization/entries')

    if (!error) {
        items.value = response
    }

    loading.value = false
}

onMounted(load)
</script>

<template>
    <div class="mb-5 flex">
        <div class="flex-1">
            <PageTitle>{{ $t('Translation entries') }}</PageTitle>
            <PageSubtitle>{{ $t('View loaded translation entries.') }}</PageSubtitle>
        </div>
        <div class="flex items-center gap-2">
            <TextField
                v-model="search"
                :placeholder="$t('Search entries')"
                class="w-64"
                clearable
                size="sm"
            />
            <ZBtn
                variant="outline"
                :disabled="loading"
                :handler="load"
            >
                <ZIcon
                    name="RotateCcw"
                    :class="{ 'animate-spin': loading }"
                />
            </ZBtn>
        </div>
    </div>

    <ZDataTable
        v-model:loading="loading"
        :rows="filteredItems"
        :columns="columns"
        item-key="key"
    />
</template>
