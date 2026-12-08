<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { defineColumns, fetcher } from '@sidekick-coder/zenith-kit/client'
import { PageSubtitle, PageTitle, ZBtn, ZDataTable, ZIcon } from '@sidekick-coder/zenith-kit/components'

interface LocaleRow {
    code: string
    source: string
    entries: Record<string, string>
}

const items = ref<LocaleRow[]>([])
const loading = ref(false)

const columns = defineColumns<LocaleRow>([
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'code',
        label: $t('Locale'),
        field: 'code',
    },
    {
        id: 'source',
        label: $t('Source'),
        field: 'source',
    },
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<LocaleRow[]>('/api/localization/locales')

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
            <PageTitle>{{ $t('Locales') }}</PageTitle>
            <PageSubtitle>{{ $t('View available localization locales.') }}</PageSubtitle>
        </div>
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

    <ZDataTable
        v-model:rows="items"
        v-model:loading="loading"
        :columns="columns"
        item-key="code"
    />
</template>
