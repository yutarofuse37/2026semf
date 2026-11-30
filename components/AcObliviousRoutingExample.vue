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

const routes = [
  { id: 'tree', showAt: 1, edges: ['13', '32'], description: '1から3に4を送り，3から2に4を送る．費用は8．' },
  { id: 'direct', showAt: 2, edges: ['12'], description: '1から2に直接4を送る．最小費用は4．' },
]
const vertices = [
  { id: 1, x: 48, y: 73, label: '4を送る' },
  { id: 2, x: 322, y: 73, label: '4を受け取る' },
  { id: 3, x: 185, y: 16, label: '' },
]
const edges = [
  { id: '13', line: 'M62 67 L171 22', tip: 'translate(171 22) rotate(-22.5)', x: 111, y: 37 },
  { id: '32', line: 'M199 22 L308 67', tip: 'translate(308 67) rotate(22.5)', x: 259, y: 37 },
  { id: '12', line: 'M64 73 H306', tip: 'translate(306 73)', x: 185, y: 66 },
]
</script>

<template>
  <section class="routing-example" :data-stage="stage">
    <p class="demand">両図の需要を <Katex expr="b=(4,-4,0)^\top" /> とする．
      <span v-if="stage === 0">残った需要 <Katex expr="Y-BF_j" /> の各列に <Katex expr="R" /> を使う．</span>
      <span v-else-if="stage === 1">頂点3では4を受け取り，4を送る．</span>
      <span v-else>この需要での費用比は <Katex expr="8/4=2" /> である．</span>
    </p>
    <div class="routes">
      <figure v-for="route in routes" :key="route.id" :class="route.id">
        <figcaption v-if="route.id === 'tree'">どの需要にも2辺だけを使う写像 <Katex expr="R" /></figcaption>
        <figcaption v-else>3辺すべてから選べる最小費用フロー</figcaption>
        <svg viewBox="0 0 370 112" role="img"
          :aria-label="stage >= route.showAt ? route.description : route.id === 'tree' ? '写像Rに使う2辺は頂点1と3を結ぶ辺，頂点3と2を結ぶ辺．' : '頂点1，2，3を結ぶ三角形の全辺が使える．'">
          <g v-for="edge in edges" :key="edge.id" class="graph-edge"
            :class="{ active: stage >= route.showAt && route.edges.includes(edge.id),
                available: stage < route.showAt && (route.id === 'direct' || route.edges.includes(edge.id)) }">
            <path class="link" :d="edge.line" />
            <template v-if="stage >= route.showAt && route.edges.includes(edge.id)">
              <path class="tip" d="M-11 -5 L0 0 L-11 5" :transform="edge.tip" />
              <text class="amount" :x="edge.x" :y="edge.y">4</text>
            </template>
          </g>
          <g v-for="vertex in vertices" :key="vertex.id" class="node">
            <circle :cx="vertex.x" :cy="vertex.y" r="13.5" />
            <text class="id" :x="vertex.x" :y="vertex.y + 0.5">{{ vertex.id }}</text>
            <text v-if="vertex.label" class="role" :x="vertex.x" y="105">{{ vertex.label }}</text>
          </g>
        </svg>
        <div class="cost">
          <template v-if="route.id === 'tree'">
            <span v-if="stage === 0">辺 <Katex expr="\{1,3\},\ \{3,2\}" /> を使う</span>
            <span v-else>費用　<Katex expr="\|Rb\|_1=4+4=8" /></span>
          </template>
          <template v-else>
            <span v-if="stage < 2">直接結ぶ辺 <Katex expr="\{1,2\}" /> も使える</span>
            <span v-else>最小費用　<Katex expr="\min_{Bf=b}\|f\|_1=4" /></span>
          </template>
        </div>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.routing-example { color:#203650; }
.routes { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
figure { margin:0; padding-top:2px; border-top:1px solid #bfccd9; text-align:center; min-width:0; }
figcaption { display:flex; gap:5px; justify-content:center; align-items:baseline; height:28px; color:#244766; font-size:21px; font-weight:650; line-height:1.24; }
svg { display:block; width:100%; height:98px; margin:0 auto; }
.link,.tip { fill:none; stroke-linecap:round; stroke-linejoin:round; }
.link { stroke:#a8b7c3; stroke-width:1.8; stroke-dasharray:4 5; }
.available .link { stroke:#7891a5; stroke-width:2.3; stroke-dasharray:none; }
.tree .available .link, .active .link, .active .tip { stroke:#285d90; stroke-width:3.8; stroke-dasharray:none; }
.node circle { fill:white; stroke:#344b61; stroke-width:2; }
svg text { text-anchor:middle; }
.id { fill:#192d47; dominant-baseline:central; font-size:17px; font-weight:650; }
.role { fill:#354b60; font-size:16px; font-weight:600; }
.amount { fill:#285d90; font-size:21px; font-weight:700; paint-order:stroke; stroke:white; stroke-width:3px; }
.cost { display:grid; place-items:center; min-height:27px; font-size:21px; line-height:1.15; }
</style>
