<script setup lang="ts">
const props = defineProps<{
  id?: string
  html?: string
}>()

const htmlPreviewUrl = ref('')

const previewUrl = computed(() => {
  return props.id ? `/api/preview/${props.id}` : htmlPreviewUrl.value
})

watch(() => props.html, async (html, _, onCleanup) => {
  if (props.id || !html) {
    return
  }

  let isCurrent = true
  onCleanup(() => {
    isCurrent = false
  })

  let previewHtml: string
  try {
    previewHtml = await $fetch<string>('/api/preview', {
      method: 'POST',
      body: { html }
    })
  } catch (error) {
    if (isCurrent) {
      console.error('Preview generation error:', error)
    }
    return
  }

  if (!isCurrent) {
    return
  }

  if (htmlPreviewUrl.value) {
    URL.revokeObjectURL(htmlPreviewUrl.value)
  }

  htmlPreviewUrl.value = URL.createObjectURL(new Blob([previewHtml], { type: 'text/html' }))
}, { immediate: true })

onUnmounted(() => {
  if (htmlPreviewUrl.value) {
    URL.revokeObjectURL(htmlPreviewUrl.value)
  }
})
</script>

<template>
  <div class="preview-container">
    <iframe
      :src="previewUrl"
      class="preview-iframe"
      sandbox="allow-scripts"
      title="Component Preview"
    />
  </div>
</template>

<style scoped>
.preview-container {
  width: 100%;
  height: 100%;
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.preview-iframe {
  width: 100%;
  height: 100%;
  border: none;
  flex: 1;
}
</style>
