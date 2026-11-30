<script setup lang="ts">
import { computed } from 'vue'
import Katex from './Katex.vue'

const props = defineProps<{ kind: 'flow' | 'via' | 'capacity' | 'variables' | 'demands' | 'vector-flow'; values?: [number, number, number]; stage?: number }>()

const vertices = [
  { id: 1, x: 27, y: 124 },
  { id: 2, x: 175, y: 19 },
  { id: 3, x: 323, y: 124 },
]

const vectorExample = computed(() => props.kind === 'demands' || props.kind === 'vector-flow')
const demandVectors = ['(0.5,-0.3,-0.2)', '(-0.3,0.5,-0.2)', '(-0.2,-0.2,0.4)']
// For the three oriented edges (1→2, 1→3, 2→3), a circulation changes
// the edge vectors by (+d, −d, +d), preserving every vertex demand.
const vectorStages = [
  ['H_{12}', 'H_{13}', 'H_{23}'],
  ['(0,0,0)', demandVectors[0], demandVectors[1]],
  ['(0.15,-0.15,0)', '(0.35,-0.15,-0.2)', '(-0.15,0.35,-0.2)'],
  ['(0.3,-0.3,0)', '(0.2,0,-0.2)', '(0,0.2,-0.2)'],
]
const edgeVectors = computed(() => vectorStages[Math.min(props.stage ?? 3, 3)])
const firstUnused = computed(() => props.kind === 'flow' || props.kind === 'capacity'
  || (props.kind === 'vector-flow' && props.stage === 1))

const labels = computed(() => ({
  'vector-flow': edgeVectors.value,
  variables: ['H_{12}', 'H_{13}', 'H_{23}'],
  flow: [String.raw`H_{12}=\mathbf{0}`, 'H_{13}=a_1', 'H_{23}=a_2'],
  via: ['H_{12}=a_1', String.raw`H_{13}=\mathbf{0}`, 'H_{23}=a_1+a_2'],
  capacity: ['z_{12}=0', String.raw`z_{13}=c\lVert a_1\rVert_2`, String.raw`z_{23}=c\lVert a_2\rVert_2`],
}))

const descriptions = computed(() => ({
  demands: demandVectors.map((a, i) => '頂点' + (i + 1) + 'の需要は' + a).join('，') + '．',
  'vector-flow': ['1から2', '1から3', '2から3'].map((edge, i) => edge + 'へのフローは' + edgeVectors.value[i]).join('，') + '．',
  variables: '辺12を1から2へ，辺13を1から3へ，辺23を2から3へ向ける．辺12の流量ベクトルを選ぶ．',
  flow: '頂点3へ直接送るフロー．辺12は零，辺13は a₁，辺23は a₂．',
  via: '頂点2を経由するフロー．辺12は a₁，辺13は零，辺23は a₁+a₂．',
  capacity: '無向辺の容量．辺12は零，辺13は c‖a₁‖₂，辺23は c‖a₂‖₂．',
}))
</script>

<template>
  <figure class="flow-capacity-graph" :class="[kind, { 'vector-diagram': vectorExample }]" role="img"
    :aria-label="values ? '矢印の向きと流量．1から2へ' + values[0] + '，1から3へ' + values[1] + '，2から3へ' + values[2] + '．' : descriptions[kind]">
    <svg :viewBox="vectorExample ? '-81 -36 512 216' : '0 0 350 166'" aria-hidden="true">
      <path class="edge" :class="{ unused: firstUnused }" d="M39 115.5 L162.7 27.7" />
      <path class="edge" :class="{ unused: kind === 'via' }" d="M42 124 H308" />
      <path class="edge" d="M187.3 27.7 L310.7 115.3" />
      <g v-if="kind !== 'capacity' && kind !== 'demands'" class="heads">
        <path :class="{ unused: firstUnused }" d="M152.3 29.2 L162.7 27.7 L158 37.1" />
        <path :class="{ unused: kind === 'via' }" d="M298.8 118.8 L308 124 L298.8 129.2" />
        <path d="M306 105.9 L310.7 115.3 L300.3 113.8" />
      </g>
      <g v-if="kind === 'vector-flow' && (stage === 2 || stage === 3)" class="cycle" aria-hidden="true">
        <path d="M67 111 L175 38 L283 111 Z" />
        <path class="cycle-arrow" d="M112 75 L123 73 L118 83 M224 77 L235 79 L230 69 M179 107 L169 111 L179 115" />
        <circle r="4.5">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M67 111 L175 38 L283 111 Z" />
        </circle>
      </g>
      <g v-for="v in vertices" :key="v.id" class="vertex">
        <circle :cx="v.x" :cy="v.y" r="13" />
        <text :x="v.x" :y="v.y + 5.7">{{ v.id }}</text>
      </g>
    </svg>
    <template v-if="kind === 'demands'">
      <span v-for="(a, i) in demandVectors" :key="i" class="demand-label" :class="'v' + (i + 1)">
        <Katex :expr="a" />
      </span>
    </template>
    <template v-else>
      <span class="edge-label edge12"><Katex :expr="values ? String(values[0]) : labels[kind][0]" /></span>
      <span class="edge-label edge13"><Katex :expr="values ? String(values[1]) : labels[kind][1]" /></span>
      <span class="edge-label edge23"><Katex :expr="values ? String(values[2]) : labels[kind][2]" /></span>
    </template>
  </figure>
</template>

<style scoped>
.flow-capacity-graph {
  --edge-color: #315b81;
  position: relative;
  width: 100%;
  max-width: 400px;
  aspect-ratio: 350 / 166;
  margin: 0 auto;
  color: var(--edge-color);
}
.variables .edge:first-child, .variables .heads path:first-child, .variables .edge12 { color: #95541f; }
.demands { --edge-color: #8a9aaa; }
.vector-diagram { max-width:420px; aspect-ratio:512 / 216; }
.demand-label, .vector-flow .edge-label {
  position:absolute;
  transform:translateX(-50%);
  font-size:20px;
  line-height:1.2;
  white-space:nowrap;
}
.demand-label { color:#86491e; }
.demand-label.v1 { top:83%; left:21%; }
.demand-label.v2 { top:0; left:50%; }
.demand-label.v3 { top:83%; left:79%; }
.vector-flow .edge12 { top:29%; left:21%; }
.vector-flow .edge23 { top:29%; left:79%; right:auto; }
.vector-flow .edge13 { top:77%; left:50%; }
.cycle path { fill:none; stroke:#b35d25; stroke-width:1.8; stroke-dasharray:4 5; }
.cycle path.cycle-arrow { stroke-width:2.5; stroke-dasharray:none; stroke-linecap:round; }
.cycle circle { fill:#b35d25; }
@media (prefers-reduced-motion:reduce) { .cycle circle { display:none; } }
.capacity { --edge-color: #8c4d24; }
svg { display: block; width: 100%; height: 100%; }
.edge, .heads path {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.unused { color: #5f6c77; }
.edge.unused { stroke-width: 2; stroke-dasharray: 5 4; }
.vertex circle { fill: #fff; stroke: #344b60; stroke-width: 2; }
.vertex text { fill: #253d51; text-anchor: middle; font-size: 17px; font-weight: 650; }
.edge-label {
  position: absolute;
  padding: 0 3px;
  background: #fff;
  font-size: 21px;
  line-height: 1.14;
  white-space: nowrap;
}
.edge12 { top: 31%; left: 7%; }
.flow .edge12, .capacity .edge12, .via .edge13 { color: #475663; }
.edge23 { top: 31%; right: 1%; }
.edge13 { top: 82%; left: 50%; transform: translateX(-50%); }
</style>
