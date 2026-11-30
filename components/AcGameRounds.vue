<script setup lang="ts">
import { computed } from 'vue'
import Katex from './Katex.vue'

const props = defineProps<{ round: number; interactive: boolean; summary: boolean }>()
const emit = defineEmits<{ select: [round: number] }>()

const vertices = [
  { name: 'A', x: 77, y: 20 }, { name: 'B', x: 77, y: 102 },
  { name: 'C', x: 221, y: 61 }, { name: 'D', x: 381, y: 61 },
]
const edges = [
  { from: 0, to: 1, labelX: 35, labelY: 63 },
  { from: 0, to: 2, labelX: 155, labelY: 21 },
  { from: 1, to: 2, labelX: 155, labelY: 106 },
  { from: 2, to: 3, labelX: 301, labelY: 41 },
]
const edgeNames = edges.map(({ from, to }) => vertices[from].name + vertices[to].name)

// In edge order AB, AC, BC, CD, the accumulated capacities before round 9 are (2,2,2,2).
// Scores are b_eᵀ X_t b_e, where X_t is the trace-normalized P exp(−L/4) P
// for the accumulated Laplacian L. Only the displayed values are rounded.
const rounds = [
  { t: 9, scores: [0.46244780, 0.40735975, 0.40735975, 0.60601366],
    detail: 'ここまでに，全辺に容量を 2 ずつ配った．' },
  { t: 10, scores: [0.52658425, 0.46108190, 0.46108190, 0.43924778],
    detail: '辺 CD の値が 0.606 から 0.439 に下がった．' },
  { t: 11, scores: [0.35630138, 0.45658413, 0.45658413, 0.49001171],
    detail: 'すでに AC・BC に各 2，CD に 3 を配った．' },
].map(item => ({ ...item, chosen: item.scores.indexOf(Math.max(...item.scores)) }))

const current = computed(() => rounds[props.round - 1])
const graphDescription = computed(() => current.value.scores
  .map((score, i) => edgeNames[i] + ' ' + score.toFixed(3)).join('，'))
</script>

<template>
  <figure class="round-view" :data-round="current.t" :aria-label="'第' + current.t + '回の容量配分'">
    <figcaption><strong>例</strong><span>各辺に <Katex expr="\mathbb E[(x_u-x_v)^2]" /> を示す．最大の辺に容量 <Katex expr="1" /> を足す．</span></figcaption>
    <div class="example">
      <svg viewBox="0 0 425 122" role="img" :aria-label="graphDescription">
        <g v-for="(edge, i) in edges" :key="edgeNames[i]" :class="{ chosen: i === current.chosen }">
          <line :x1="vertices[edge.from].x" :y1="vertices[edge.from].y"
                :x2="vertices[edge.to].x" :y2="vertices[edge.to].y" />
          <text class="score" :x="edge.labelX" :y="edge.labelY">{{ current.scores[i].toFixed(3) }}</text>
        </g>
        <g v-for="vertex in vertices" :key="vertex.name">
          <circle :cx="vertex.x" :cy="vertex.y" r="16" />
          <text class="vertex" :x="vertex.x" :y="vertex.y">{{ vertex.name }}</text>
        </g>
      </svg>
      <div class="decision"><span>{{ current.detail }}</span><strong>辺 {{ edgeNames[current.chosen] }} に容量 1 を足す．</strong></div>
    </div>
    <div class="history" aria-label="各回に容量を足す辺">
      <component v-for="(item, i) in rounds" :key="item.t" :is="interactive ? 'button' : 'span'"
        :type="interactive ? 'button' : undefined" class="turn" :class="{ active: round === i+1 }"
        :aria-current="round === i+1 ? 'step' : undefined" @click.stop="emit('select',i+1)">
        第{{ item.t }}回<span v-if="summary || i < round">　{{ edgeNames[item.chosen] }}</span>
      </component>
    </div>
  </figure>
</template>

<style scoped>
.round-view { margin:15px 0 0; padding-top:9px; border-top:1px solid #b8cad9; color:#20344b; }
figcaption { display:flex; align-items:baseline; gap:14px; font-size:18px; line-height:1.35; }
figcaption strong { color:#245278; font-size:20px; }
.example { display:grid; grid-template-columns:1.16fr 1fr; align-items:center; column-gap:26px; margin:5px 0 3px; }
svg { display:block; width:100%; height:122px; }
.round-view svg text { text-anchor:middle; dominant-baseline:middle; }
.round-view .score { font-size:22px; font-variant-numeric:tabular-nums; fill:#455b6b; }
line { stroke:#a7b6c2; stroke-width:3; transition:stroke .2s; }
.chosen line { stroke:#9b531e; stroke-width:6; }
.round-view .chosen .score { fill:#8a4615; font-weight:650; }
circle { fill:#fff; stroke:#526e85; stroke-width:2; }
.round-view .vertex { fill:#284963; font-size:21px; font-weight:600; }
.decision { display:grid; gap:6px; font-size:18px; line-height:1.4; text-wrap:pretty; }
.decision strong { color:#8a4615; font-size:22px; }
.history { display:flex; gap:12px; justify-content:center; }
.turn { min-width:116px; box-sizing:border-box; padding:2px 8px; background:transparent; border:0; border-bottom:2px solid #d4dfe8; text-align:center; color:#50667a; font-family:inherit; font-size:17px; line-height:1.4; }
button.turn { cursor:pointer; }
.turn.active { color:#245278; border-bottom-color:#477394; font-weight:650; }
button:focus-visible { outline:2px solid #477394; outline-offset:1px; }
@media (prefers-reduced-motion:reduce), print { line { transition:none; } }
</style>
