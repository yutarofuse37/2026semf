<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed } from 'vue'

const { isPrintMode, isPrintWithClicks, slides, total } = useNav()
const mainPageCount = computed(() => {
  const appendix = slides.value.find(slide => slide.meta.slide?.frontmatter.routeAlias === 'ac-details')
  return appendix ? appendix.no - 1 : total.value
})
const logoUrl = `${import.meta.env.BASE_URL}logo.png`
</script>

<template>
  <span v-if="isPrintMode && (!isPrintWithClicks || $nav.clicks === 0)" :id="String($nav.currentPage)" class="pdf-page-anchor" aria-hidden="true" />
  <span v-if="isPrintMode && $nav.currentPage > mainPageCount" class="pdf-appendix-page" hidden />
  <footer
    v-if="!['cover', 'section', 'intro', 'end'].includes($nav.currentLayout)"
    class="st-footer"
  >
    <div class="st-footer__left">
      <img
        :src="logoUrl"
        alt="Science Tokyo"
        class="st-footer__logo"
      >
    </div>
    <div class="st-footer__center">
      {{ $slidev.configs.title }}
    </div>
    <div class="st-footer__right">
      <span class="st-footer__authors">{{ $slidev.configs.seminar ? 'ゼミ資料' : '布施・清水' }}</span>
      <span v-if="$nav.currentPage <= mainPageCount" class="st-footer__page">{{ $nav.currentPage }} / {{ mainPageCount }}</span>
      <span v-else class="st-footer__page">付録 {{ $nav.currentPage }}</span>
    </div>
  </footer>
</template>

<style scoped>
.pdf-page-anchor { position: absolute; top: 0; left: 0; width: 1px; height: 1px; }

.st-footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  display: grid;
  grid-template-columns: 1fr 1.4fr 1fr;
  align-items: center;
  gap: 0.5rem;
  height: 2.1rem;
  padding: 0 0.85rem;
  border-top: 1px solid #cfdbed;
  background: color-mix(in srgb, #f9fbff 92%, white);
  color: #1c3177;
  font-size: 0.68rem;
  line-height: 1;
  pointer-events: none;
}

.st-footer__left {
  display: flex;
  align-items: center;
}

.st-footer__logo {
  height: 1.05rem;
  width: auto;
  object-fit: contain;
}

.st-footer__center {
  text-align: center;
  opacity: 1;
  color: #1c3177;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.st-footer__right {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.75rem;
}

.st-footer__authors {
  opacity: 1;
  color: #1c3177;
}

.st-footer__page {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

@media print {
  :global(.print-slide-container:has(.pdf-appendix-page)) {
    display: none !important;
  }
}
</style>
