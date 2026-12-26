<template>
  <div class="mx-auto py-16">
    <div class="text-subtitle font-dm">{{ t('contact.kicker') }}</div>
    <h1 class="text-title mb-8 text-highlight font-gasoek">{{ t('contact.heading') }}</h1>

    <template v-if="!formSubmitted">
      <p class="mb-[2vw] text-left text-body font-dm">
        {{ t('contact.dev') }}
        <br />
        <span class="italic">{{ t('contact.devList') }}</span>
      </p>
      <p class="mb-[2vw] text-right text-body font-dm">
        {{ t('contact.art') }}
        <br />
        <span class="italic">{{ t('contact.artList') }}</span>
      </p>
      <p class="mb-[2vw] text-left text-body font-dm">
        {{ t('contact.both') }}
      </p>
    </template>
    <div class="max-w-4xl mx-auto">
      <div v-if="formSubmitted" class="mt-[15vh] rounded-lg text-center">
        <h2
          ref="sentHeading"
          tabindex="-1"
          class="text-xl text-subtitle mb-2 text-(--color-highlight) outline-none"
        >
          {{ t('contact.sent') }}
        </h2>
        <p class="text-body font-dm">
          {{ t('contact.thanks') }}
        </p>
      </div>

      <form
        v-else
        name="contact"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        @submit.prevent="handleSubmit"
        class="space-y-6"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p class="hidden">
          <label>
            Don't fill this out:
            <input name="bot-field" />
          </label>
        </p>

        <p class="font-dm">
          <span class="text-highlight">*</span>
          {{ t('contact.required') }}
        </p>

        <div>
          <label for="name" class="block text-body font-dm mb-2">
            {{ t('contact.name') }}
            <span class="text-highlight">*</span>
          </label>
          <input
            id="name"
            type="text"
            name="name"
            autocomplete="name"
            v-model="formData.name"
            required
            class="w-full px-4 py-3 bg-transparent border border-current rounded-lg focus:outline-hidden focus:ring-2 focus:ring-current font-dm placeholder:text-current/70"
            :placeholder="t('contact.namePlaceholder')"
          />
        </div>

        <div>
          <label for="email" class="block text-body font-dm mb-2">
            {{ t('contact.email') }}
            <span class="text-highlight">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            autocomplete="email"
            v-model="formData.email"
            required
            class="w-full px-4 py-3 bg-transparent border border-current rounded-lg focus:outline-hidden focus:ring-2 focus:ring-current font-dm placeholder:text-current/70"
            :placeholder="t('contact.emailPlaceholder')"
          />
        </div>

        <div>
          <label for="subject" class="block text-body font-dm mb-2">
            {{ t('contact.subject') }}
            <span class="text-highlight">*</span>
          </label>
          <select
            id="subject"
            name="subject"
            v-model="formData.subject"
            required
            class="w-full px-4 py-3 bg-transparent border border-current rounded-lg focus:outline-hidden focus:ring-2 focus:ring-current font-dm"
          >
            <option value="">{{ t('contact.subjectPlaceholder') }}</option>
            <option value="dev">{{ t('contact.subjectDev') }}</option>
            <option value="illustration">{{ t('contact.subjectIllustration') }}</option>
            <option value="both">{{ t('contact.subjectBoth') }}</option>
            <option value="other">{{ t('contact.subjectOther') }}</option>
          </select>
        </div>

        <div>
          <label for="message" class="block text-body font-dm mb-2">
            {{ t('contact.message') }}
            <span class="text-highlight">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            v-model="formData.message"
            required
            rows="6"
            class="w-full px-4 py-3 bg-transparent border border-current rounded-lg focus:outline-hidden focus:ring-2 focus:ring-current font-dm resize-none placeholder:text-current/70"
            :placeholder="t('contact.messagePlaceholder')"
          ></textarea>
        </div>

        <div class="flex justify-center">
          <button
            type="submit"
            :disabled="isSubmitting"
            class="!px-8 py-4 hover:cursor-pointer text-marker rounded-lg font-gasoek text-body hover:opacity-90 transition-opacity duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ t(isSubmitting ? 'contact.sending' : 'contact.send') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref, useTemplateRef, watch } from 'vue'
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import { usePersonSchema } from '@/composables/useStructuredData'

// SEO
usePageMeta({
  title: t('contact.metaTitle'),
  description: t('contact.metaDescription'),
  keywords: t('contact.metaKeywords'),
})

usePersonSchema()

// Form state
const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }
const formData = ref({ ...EMPTY_FORM })

// Brouillon gardé pour l'onglet : changer de langue recharge la page
const DRAFT_KEY = 'contactDraft'
onMounted(() => {
  Object.assign(formData.value, JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}'))
})
watch(formData, (draft) => sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft)), { deep: true })

const formSubmitted = ref(false)
const isSubmitting = ref(false)
const sentHeading = useTemplateRef('sentHeading')

// Handle form submission
const handleSubmit = async (event: Event) => {
  if (isSubmitting.value) return

  isSubmitting.value = true
  const form = event.target as HTMLFormElement

  try {
    // Encode form data
    const formDataEncoded = new FormData(form)

    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formDataEncoded as unknown as Record<string, string>).toString(),
    })

    // fetch ne rejette pas sur une erreur HTTP : sans ce check, un 4xx/5xx afficherait le succès
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    formSubmitted.value = true
    formData.value = { ...EMPTY_FORM }
    // Le formulaire disparaît avec le bouton qui avait le focus : le lecteur d'écran lit le titre
    await nextTick()
    sentHeading.value?.focus()
  } catch (error) {
    console.error('Form submission error:', error)
    alert(t('contact.error'))
  } finally {
    isSubmitting.value = false
  }
}
</script>
