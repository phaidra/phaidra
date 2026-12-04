export default {
  inject: ['helpChapterState'],
  methods: {
    isChapter (id) {
      return this.helpChapterState.id === id
    }
  }
}
