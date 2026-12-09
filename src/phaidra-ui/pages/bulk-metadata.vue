<template>
  <client-only>
    <p-m-bulk-editor />
  </client-only>
</template>

<script setup>
import { usePageDocumentTitle } from '../mixins/config'

definePageMeta({ middleware: 'auth' })
usePageDocumentTitle('Bulk metadata editor')
</script>
