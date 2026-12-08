<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, FormSwitch, PageTitle, PageSubtitle, ZBtn, ZIcon, FormAutocomplete } from '@sidekick-coder/zenith-kit/components'
import { fetcher, toast, toastErrorBag, useForm } from '@sidekick-coder/zenith-kit/client'
import { configSchema } from '#shared/schemas/configSchema.ts'
import type { Locale } from '#shared/services/LocalizationService.ts'
import { $t } from '#client/facades/localization.ts'

const loading = ref(false)
const saving = ref(false)
const locales = ref<Locale[]>([])

const { handleSubmit, resetForm, values, errorBag } = useForm(configSchema())

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try('/api/localization/config')

    if (error) {
        loading.value = false
        return
    }

    resetForm({ values: response })
    loading.value = false
}

async function loadLocales() {
    const [error, response] = await fetcher.try<Locale[]>('/api/localization/locales')

    if (error) {
        return
    }

    locales.value = response
}

async function onSuccess() {
    saving.value = true

    const [error] = await fetcher.try('/api/localization/config', {
        method: 'PUT',
        data: values,
    })

    if (error) {
        saving.value = false
        return
    }

    toast.success($t('Updated successfully'))
    saving.value = false
}

const onSubmit = handleSubmit(onSuccess, () => toastErrorBag(errorBag))

onMounted(load)
onMounted(loadLocales)
</script>

<template>
    <form @submit="onSubmit">
        <div class="mb-6 flex">
            <div class="flex-1">
                <PageTitle>{{ $t('Localization config') }}</PageTitle>
                <PageSubtitle>
                    {{ $t('Configure localization plugin') }}
                </PageSubtitle>
            </div>
            <div class="flex justify-end gap-2">
                <ZBtn
                    variant="outline"
                    size="icon"
                    :disabled="loading"
                    @click="load"
                >
                    <ZIcon
                        name="RotateCcw"
                        :class="{ 'animate-spin': loading }"
                    />
                </ZBtn>
                <ZBtn
                    type="submit"
                    :loading="saving"
                    :disabled="loading"
                >
                    {{ $t('Save') }}
                </ZBtn>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>{{ $t('General') }}</CardTitle>
                <CardDescription>
                    {{ $t('General localization configurations') }}
                </CardDescription>
            </CardHeader>
            <CardContent class="space-y-4">
                <FormAutocomplete
                    name="locale"
                    label-key="name"
                    value-key="code"
                    description-key="code"
                    clearable
                    :label="$t('Locale')"
                    :disabled="loading || saving"
                    :hint="$t('The default locale for the application.')"
                    :options="locales"
                />
                <!-- <FormAutocomplete -->
                <!--     name="locale_fallback" -->
                <!--     label-key="name" -->
                <!--     value-key="code" -->
                <!--     description-key="code" -->
                <!--     :label="$t('Fallback locale')" -->
                <!--     :disabled="loading || saving" -->
                <!--     :hint="$t('Fallback to this locale if the entry is not found in the selected locale.')" -->
                <!--     :options="locales" -->
                <!-- /> -->
                <FormSwitch
                    name="debug"
                    :label="$t('Debug')"
                    :hint="$t('Enable debug logs')"
                    :disabled="loading || saving"
                />
                <FormSwitch
                    name="report_missing_keys"
                    :label="$t('Report missing keys')"
                    :hint="$t('Log missing translation keys as warnings')"
                    :disabled="loading || saving"
                />
            </CardContent>
        </Card>
    </form>
</template>
