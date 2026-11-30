<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import AcGameRounds from './AcGameRounds.vue'

const { $clicks, $nav, $page, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const presenting = computed(() => !isPrintMode.value && ['slide', 'presenter'].includes($renderContext.value))
const staged = computed(() => presenting.value || (isPrintMode.value && isPrintWithClicks.value))
const round = computed(() => staged.value ? Math.min(3, Math.max(1, 1 + Number($clicks.value || 0))) : 3)

function selectRound(value: number) {
  if (presenting.value) $nav.value.go($page.value, value - 1)
}
</script>

<template>
  <AcGameRounds :round="round" :interactive="presenting" :summary="!staged" @select="selectRound"
    @keydown.left.stop.prevent="$nav.prev()" @keydown.right.stop.prevent="$nav.next()" />
</template>
