<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'

const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const stage = computed(() => {
  const summary = isPrintMode.value ? !isPrintWithClicks.value : !['slide', 'presenter'].includes($renderContext.value)
  return summary ? 2 : Math.min(2, Math.max(0, Number($clicks.value) || 0))
})
const vertices = [
  { id: 1, x: 34, y: 85 }, { id: 3, x: 151, y: 17 }, { id: 2, x: 268, y: 85 },
]
</script>

<template>
  <div class="candidate-example" :data-stage="stage">
    <div class="diagram">
      <strong>前ページと同じ需要　<Katex expr="Y=(4,-4,0)^\top" /></strong>
      <svg viewBox="0 0 302 104" role="img"
        :aria-label="stage === 2 ? '候補が1から2へ3を送る．残りの1を，写像Rは1から3を経て2へ送る．' : '候補が1から2へ直接3を送る．'">
        <g class="repair" :class="{active:stage === 2}">
          <path d="M48 77 L137 25 M165 25 L254 77" />
          <g v-if="stage === 2" class="values">
            <path d="M126 26 L137 25 L131 35 M244 69 L254 77 L242 77" />
            <text x="82" y="47">1</text><text x="220" y="47">1</text>
          </g>
        </g>
        <g class="candidate">
          <path d="M50 85 H252 M241 80 L252 85 L241 90" />
          <text x="151" y="77">3</text>
        </g>
        <g v-for="v in vertices" :key="v.id" class="node">
          <circle :cx="v.x" :cy="v.y" r="13.5" />
          <text :x="v.x" :y="v.y + 0.7">{{ v.id }}</text>
        </g>
      </svg>
    </div>
    <div class="calculation">
      <div class="first"><b>候補の費用</b><Katex expr="\|F\|_{1,2}=3" /></div>
      <div v-if="stage >= 1"><b>残った需要</b><Katex expr="Y-BF=(1,-1,0)^\top" /></div>
      <div v-if="stage === 2" class="second"><b>残りを運ぶ費用</b><Katex expr="\|R(Y-BF)\|_{1,2}=1+1=2" /></div>
      <div v-if="stage === 2" class="total"><b>この候補の評価</b><Katex expr="J(F)=3+2=5" /></div>
    </div>
  </div>
</template>

<style scoped>
.candidate-example { display:grid; grid-template-columns:0.9fr 1.1fr; align-items:center; gap:20px; margin:6px 0; font-size:20px; line-height:1.2; }
.diagram { text-align:center; }
.diagram strong { color:#284862; font-size:20px; }
svg { display:block; width:100%; height:109px; margin:3px auto 0; }
path { fill:none; stroke:currentColor; stroke-width:3; stroke-linecap:round; stroke-linejoin:round; }
.candidate,.first { color:#285d90; }
.repair { color:#afbbc4; stroke-dasharray:4 5; }
.repair.active,.second { color:#92501e; stroke-dasharray:none; }
svg text { text-anchor:middle; font-size:19px; font-weight:650; fill:currentColor; }
.node circle { fill:white; stroke:#344b61; stroke-width:2; }
.node text { fill:#20374f; font-size:17px; dominant-baseline:central; }
.calculation { min-height:118px; display:grid; grid-auto-rows:28px; align-content:center; border-left:2px solid #d6e0e8; padding:0 0 0 16px; }
.calculation > div { display:grid; grid-template-columns:7.1em 1fr; align-items:baseline; gap:4px; white-space:nowrap; }
.calculation b { font-size:19px; }
.total { border-top:1px solid #b9cbd8; color:#213c51; }
</style>
