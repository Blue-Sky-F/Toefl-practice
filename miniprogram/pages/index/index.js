const WORDS = require('../../data/words.js')
const knownKey = 'ww-known'
const unknownKey = 'ww-unknown'
const progressKey = 'ww-progress'
const todayKey = 'ww-today'

Page({
  data: { total: WORDS.length, view: 'study', mode: 'all', modeLabel: '全部单词', queueCount: 0, position: 1, current: {}, revealed: false, knownCount: 0, unknownCount: 0, newCount: WORDS.length, todayCount: 0, query: '', results: [] },
  onLoad() {
    this.known = new Set(wx.getStorageSync(knownKey) || [])
    this.unknown = new Set(wx.getStorageSync(unknownKey) || [])
    this.today = wx.getStorageSync(todayKey) || { date: new Date().toISOString().slice(0, 10), count: 0 }
    const date = new Date().toISOString().slice(0, 10)
    if (this.today.date !== date) this.today = { date, count: 0 }
    const saved = wx.getStorageSync(progressKey) || {}
    this.mode = saved.mode || 'all'
    this.buildQueue(saved.word)
    this.refreshStats()
    this.updateLibrary()
  },
  onShow() { if (this.known) { this.refreshStats(); this.saveProgress() } },
  buildQueue(word) {
    this.mode = this.mode || 'all'
    let queue = WORDS.map((_, i) => i)
    if (this.mode === 'new') queue = queue.filter(i => !this.known.has(WORDS[i].word))
    if (this.mode === 'review') queue = queue.filter(i => this.unknown.has(WORDS[i].word))
    if (!queue.length) { this.mode = 'all'; queue = WORDS.map((_, i) => i) }
    this.queue = queue
    const found = word ? queue.findIndex(i => WORDS[i].word === word) : -1
    this.index = found >= 0 ? found : 0
    this.showCard()
  },
  showCard() {
    const current = WORDS[this.queue[this.index]]
    const labels = { all: '全部单词', new: '新词', review: '待复习' }
    this.setData({ current, position: this.index + 1, queueCount: this.queue.length, mode: this.mode, modeLabel: labels[this.mode] || labels.all, revealed: false })
    this.saveProgress()
  },
  saveProgress() {
    if (!this.queue || !this.queue.length) return
    wx.setStorageSync(progressKey, { word: WORDS[this.queue[this.index]].word, mode: this.mode, updatedAt: Date.now() })
  },
  refreshStats() {
    this.todayCount = this.today.count || 0
    this.setData({ knownCount: this.known.size, unknownCount: this.unknown.size, newCount: WORDS.length - this.known.size, todayCount: this.todayCount })
  },
  persist() {
    wx.setStorageSync(knownKey, Array.from(this.known))
    wx.setStorageSync(unknownKey, Array.from(this.unknown))
    this.today.date = new Date().toISOString().slice(0, 10)
    wx.setStorageSync(todayKey, this.today)
    this.refreshStats()
    this.updateLibrary()
  },
  switchView(e) { this.setData({ view: e.currentTarget.dataset.view }); if (e.currentTarget.dataset.view === 'library') this.updateLibrary() },
  switchMode(e) { this.mode = e.currentTarget.dataset.mode; const word = WORDS[this.queue[this.index]].word; this.buildQueue(word) },
  toggleAnswer() { this.setData({ revealed: !this.data.revealed }) },
  reveal() { this.setData({ revealed: true }) },
  stopTap() {},
  nextWord() { this.index = (this.index + 1) % this.queue.length; this.showCard() },
  previousWord() { this.index = (this.index - 1 + this.queue.length) % this.queue.length; this.showCard() },
  markKnown() { const word = this.data.current.word; this.known.add(word); this.unknown.delete(word); this.today.count = (this.today.count || 0) + 1; this.persist(); this.nextWord() },
  markUnknown() { const word = this.data.current.word; this.known.delete(word); this.unknown.add(word); this.today.count = (this.today.count || 0) + 1; this.persist(); this.nextWord() },
  onSearch(e) { this.setData({ query: e.detail.value }); this.updateLibrary() },
  updateLibrary() {
    if (!this.known || this.data.view !== 'library') return
    const q = (this.data.query || '').trim().toLowerCase()
    const results = []
    for (const word of WORDS) {
      if (q && !word.word.toLowerCase().includes(q) && !word.zh_meaning.includes(q) && !word.en_meaning.toLowerCase().includes(q)) continue
      results.push({ word: word.word, pos: word.pos, zh_meaning: word.zh_meaning, status: this.known.has(word.word) ? '已掌握' : this.unknown.has(word.word) ? '待复习' : '' })
      if (results.length >= 100) break
    }
    this.setData({ results })
  },
  studyThisWord(e) {
    const word = e.currentTarget.dataset.word
    const found = WORDS.findIndex(item => item.word === word)
    this.mode = 'all'
    this.queue = WORDS.map((_, i) => i)
    this.index = Math.max(0, found)
    this.setData({ view: 'study' })
    this.showCard()
  }
})
