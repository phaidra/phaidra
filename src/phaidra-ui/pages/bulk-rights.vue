<template>
  <client-only>
    <p-m-bulk-rights />
  </client-only>
</template>

<script setup>
import { usePageDocumentTitle } from '../mixins/config'

definePageMeta({ middleware: 'auth' })
usePageDocumentTitle('Bulk access rights editor')
</script>
