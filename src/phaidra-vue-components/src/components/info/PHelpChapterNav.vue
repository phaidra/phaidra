<template>
  <div v-if="!pager" class="help-chapter-nav">
    <v-select
      class="d-md-none mb-4"
      :items="chapters"
      item-title="title"
      item-value="id"
      :model-value="helpChapterState.id"
      hide-details
      density="comfortable"
      :aria-label="chaptersLabel"
      @update:model-value="selectChapter"
    />
    <v-list class="d-none d-md-block" density="compact" color="primary" :aria-label="chaptersLabel">
      <v-list-item
        v-for="chapter in chapters"
        :key="chapter.id"
        class="text-primary"
        :active="helpChapterState.id === chapter.id"
        @click="selectChapter(chapter.id)"
      >
        <v-list-item-title class="text-wrap">{{ chapter.title }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </div>
  <div v-else class="d-flex justify-space-between flex-wrap ga-2 mt-6">
    <v-btn variant="text" :disabled="!previous" @click="previous && selectChapter(previous.id)">
      {{ previousLabel }}
    </v-btn>
    <v-btn variant="text" :disabled="!nextChapter" @click="nextChapter && selectChapter(nextChapter.id)">
      {{ nextLabel }}
    </v-btn>
  </div>
</template>

<script>
const CHAPTERS = {
  eng: [
    { id: 's1', title: '1. About PHAIDRA' },
    { id: 's2', title: '2. Login and Home Page' },
    { id: 's3', title: '3. Object types in PHAIDRA' },
    { id: 's4', title: '4. Search, Find and Object View' },
    { id: 's5', title: '5. Persistent Identifiers in PHAIDRA' },
    { id: 's6', title: '6. Creating objects' },
    { id: 's7', title: '7. Open Educational Resources (OER) in PHAIDRA' },
    { id: 's8', title: '8. Editing objects after upload' },
    { id: 's9', title: '9. Collections' },
    { id: 's10', title: '10. Object lists' },
    { id: 's11', title: '11. Groups' },
    { id: 's12', title: '12. PHAIDRA Sandbox (test environment)' }
  ],
  deu: [
    { id: 's1', title: '1. Über PHAIDRA' },
    { id: 's2', title: '2. Login und Startseite' },
    { id: 's3', title: '3. Objekttypen in PHAIDRA' },
    { id: 's4', title: '4. Suchen, Finden und Objektansicht' },
    { id: 's5', title: '5. Persistente Identifikatoren in PHAIDRA' },
    { id: 's6', title: '6. Objekte erstellen' },
    { id: 's7', title: '7. Open Educational Resources (OER) in PHAIDRA' },
    { id: 's8', title: '8. Objekte nachträglich bearbeiten' },
    { id: 's9', title: '9. Collections' },
    { id: 's10', title: '10. Objektlisten' },
    { id: 's11', title: '11. Gruppen' },
    { id: 's12', title: '12. PHAIDRA Sandbox (Testumgebung)' }
  ]
}

export default {
  name: 'p-help-chapter-nav',
  inject: ['helpChapterState'],
  props: {
    pager: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    chapters () {
      return this.$i18n.locale === 'deu' ? CHAPTERS.deu : CHAPTERS.eng
    },
    chaptersLabel () {
      return this.$i18n.locale === 'deu' ? 'Kapitel' : 'Chapters'
    },
    previousLabel () {
      return this.$i18n.locale === 'deu' ? 'Zurück' : 'Previous'
    },
    nextLabel () {
      return this.$i18n.locale === 'deu' ? 'Weiter' : 'Next'
    },
    chapterIndex () {
      return this.chapters.findIndex(chapter => chapter.id === this.helpChapterState.id)
    },
    previous () {
      return this.chapterIndex > 0 ? this.chapters[this.chapterIndex - 1] : null
    },
    nextChapter () {
      return this.chapterIndex >= 0 && this.chapterIndex < this.chapters.length - 1
        ? this.chapters[this.chapterIndex + 1]
        : null
    }
  },
  mounted () {
    if (this.pager || typeof window === 'undefined') {
      return
    }
    this.applyHash(true)
    window.addEventListener('hashchange', this.onHashChange)
  },
  beforeUnmount () {
    if (this.pager || typeof window === 'undefined') {
      return
    }
    window.removeEventListener('hashchange', this.onHashChange)
  },
  methods: {
    selectChapter (id) {
      if (!id) {
        return
      }
      this.helpChapterState.id = id
      if (typeof window === 'undefined') {
        return
      }
      const hash = '#' + id
      if (window.location.hash !== hash) {
        window.location.hash = hash
      } else {
        this.scrollToChapter(id)
      }
    },
    onHashChange () {
      this.applyHash(true)
    },
    applyHash (scroll) {
      const id = (window.location.hash || '').replace('#', '')
      if (!this.chapters.some(chapter => chapter.id === id)) {
        return
      }
      this.helpChapterState.id = id
      if (scroll) {
        this.scrollToChapter(id)
      }
    },
    scrollToChapter (id) {
      this.$nextTick(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ block: 'start' })
        }
      })
    }
  }
}
</script>

<style scoped>
.help-chapter-nav {
  position: sticky;
  top: 1rem;
}
@media (max-width: 959px) {
  .help-chapter-nav {
    position: static;
  }
}
</style>
