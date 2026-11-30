<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'

const props = defineProps<{ kind: 'response' | 'mirror', stage?: number, print?: boolean }>()
const mirror = computed(() => props.kind === 'mirror')
const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const summary = computed(() => props.stage !== undefined ? props.print : isPrintMode.value
  ? !isPrintWithClicks.value : !['slide', 'presenter'].includes($renderContext.value))
const frame = computed(() => summary.value ? 3 : props.stage ?? Math.min(2, Number($clicks.value) || 0))
const residual = computed(() => mirror.value && frame.value === 1 && !summary.value)
const capacity = computed(() => !mirror.value && frame.value >= 2 && !summary.value)

const vertices = [
  { id: 1, x: 35, y: 95, demand: '(1, 0)', residual: '(0, 0)' },
  { id: 2, x: 155, y: 36, demand: '(1, 1)', residual: '(1, 1)' },
  { id: 3, x: 275, y: 95, demand: '(−2, −1)', residual: '(−1, −1)' },
]
const edges = [
  { id: 12, line: 'M50 88 L139 44', arrow: 'translate(137,45) rotate(-26)', x: 82, y: 51, flow: '(0, 0)', capacity: '0' },
  { id: 13, line: 'M52 95 L258 95', arrow: 'translate(255,95)', x: 155, y: 115, flow: '(1, 0)', capacity: '1' },
  { id: 23, line: 'M171 44 L260 88', arrow: 'translate(258,87) rotate(26)', x: 229, y: 51, flow: '(1, 1)', capacity: '√2' },
]
function shownFlow(id: number) {
  if (mirror.value) return id === 13 || (id === 23 && frame.value >= 2)
  return frame.value >= 1 && id !== 12
}
function edgeLabel(edge: typeof edges[number]) {
  if (capacity.value) return edge.capacity
  if (!mirror.value && frame.value === 0) return ''
  if (mirror.value && edge.id === 23 && frame.value < 2) return '(0, 0)'
  return edge.flow
}
</script>

<template>
  <figure class="triangle-demo" :data-frame="frame" :aria-label="mirror ? '2成分のベクトル需要に対する候補の補正例' : '頂点の2成分の需要からフローと辺容量を得る例'">
    <figcaption>{{ mirror ? 'ある候補を補正する例' : '2成分の需要を満たす例' }} <Katex expr="a=1/\sqrt8" /></figcaption>
    <div v-if="mirror" class="key mirror-key">
      <span v-if="residual">頂点の残りの需要 <Katex expr="(Y-BF)_u/a" /></span>
      <span v-else>頂点の需要 <Katex expr="Y_u/a" /></span>
      <span>フロー <Katex :expr="frame < 2 ? 'F_e/a' : '(F+R(Y-BF))_e/a'" /></span>
    </div>
    <div v-else class="key mirror-key">
      <span>頂点の需要 <Katex expr="Y_u/a" /></span>
      <span v-if="capacity">辺容量の比</span>
      <span v-else-if="frame > 0">フロー <Katex expr="F_e/a" /></span>
    </div>
    <svg viewBox="0 -8 310 144" role="img" aria-label="向き付けた辺は1から2，1から3，2から3の3本">
      <g v-for="edge in edges" :key="edge.id" class="edge"
        :class="shownFlow(edge.id) ? (edge.id === 23 && mirror ? 'added' : 'used') : 'idle'">
        <path :d="edge.line" class="line" />
        <path d="M-7,-4.7 L0,0 L-7,4.7" :transform="edge.arrow" class="arrow" />
        <text v-if="edgeLabel(edge)" :x="edge.x" :y="edge.y" class="edge-value">{{ edgeLabel(edge) }}</text>
      </g>
      <g v-for="v in vertices" :key="v.id" class="vertex">
        <circle :cx="v.x" :cy="v.y" r="15" />
        <text :x="v.x" :y="v.y+6" class="number">{{ v.id }}</text>
        <text :x="v.x" :y="v.id === 2 ? 15 : 130" class="demand">{{ residual ? v.residual : v.demand }}</text>
      </g>
    </svg>
    <div v-if="!mirror" class="reading">
      <template v-if="frame === 0">第1成分　1, 2 → 3　　第2成分　2 → 3</template>
      <template v-else-if="frame === 1">各頂点で，流出量と流入量の差が需要に等しい．</template>
      <template v-else-if="frame === 3 && !summary">
        <span>Alg. 1 に返す辺容量</span>
        <span><Katex expr="z_t=\theta s a\,(0,1,\sqrt2)^\top" />（辺 12，13，23 の順）</span>
      </template>
      <template v-else>
        <span>フローのノルム　<Katex expr="0,\ a,\ \sqrt2\,a" /></span>
        <span>容量の比　<Katex expr="z_{12}:z_{13}:z_{23}=0:1:\sqrt2" /></span>
      </template>
    </div>
    <div v-else class="reading">
      <span v-if="frame === 0">候補として辺 <Katex expr="1\to3" /> に <Katex expr="a(1,0)" /> を流す．</span>
      <span v-else-if="frame === 1">頂点2から3へ <Katex expr="a(1,1)" /> を送る分が残る．</span>
      <template v-else>
        <span><b>候補</b>　辺 <Katex expr="1\to3" /> に <Katex expr="a(1,0)" /></span>
        <span><b class="added">補正</b>　辺 <Katex expr="2\to3" /> に <Katex expr="a(1,1)" /> を足す．</span>
      </template>
    </div>
  </figure>
</template>

<style scoped>
.triangle-demo { margin:0; color:#192d47; font-size:19px; line-height:1.32; width:100%; }
figcaption { display:flex; justify-content:space-between; align-items:baseline; column-gap:4px; font-size:20px; font-weight:650; padding-bottom:4px; border-bottom:1px solid #bfccd9; }
figcaption .kx { font-size:17px; font-weight:400; }
.key { color:#465c70; font-size:17px; padding-top:4px; }
.mirror-key { display:flex; flex-wrap:wrap; row-gap:0; align-items:baseline; gap:0.8em; }
.mirror-key > span { white-space:nowrap; }
svg { display:block; width:100%; height:147px; }
.edge.used,.reading b { color:#225d94; }
.edge.added,.reading b.added { color:#9b5014; }
.edge.idle { color:#8b9aa8; }
.line,.arrow { fill:none; stroke:currentColor; stroke-width:2.7; stroke-linecap:round; stroke-linejoin:round; }
.idle .line,.idle .arrow { stroke-width:1.4; }
.edge-value,.demand { font-size:17px; text-anchor:middle; }
.edge-value { fill:currentColor; paint-order:stroke; stroke:#fff; stroke-width:4px; }
.vertex circle { fill:white; stroke:#344b61; stroke-width:1.8; }
.number { fill:#192d47; font-size:18px; font-weight:650; text-anchor:middle; }
.demand { fill:#263a50; }
.reading { display:grid; gap:2px; border-top:1px solid #cbd6df; padding-top:6px; }
</style>
