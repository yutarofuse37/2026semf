<script setup lang="ts">
import Katex from './Katex.vue'

defineProps<{
  choice?: { values: number[]; radicand: number }
  showEdgeProbabilities?: boolean
  edgePayoffs?: readonly string[]
}>()

const vertices = [
  { x: 180, y: 23, labelX: 207, align: 'start' },
  { x: 84, y: 82, labelX: 61, align: 'end' },
  { x: 276, y: 82, labelX: 299, align: 'start' },
]

const edges = [
  { path: 'M84 82 L180 23', x: 107, y: 44, denominator: 4 },
  { path: 'M180 23 L276 82', x: 253, y: 44, denominator: 4 },
  { path: 'M84 82 H276', x: 180, y: 61, denominator: 2 },
]

function vertexValue(value: number, radicand: number) {
  if (value === 0) return '0'
  const sign = value < 0 ? '-' : ''
  return String.raw`${sign}\frac{${Math.abs(value)}}{\sqrt{${radicand}}}`
}
</script>

<template>
  <svg
    class="game-triangle"
    :viewBox="edgePayoffs ? '50 -6 260 116' : showEdgeProbabilities ? '61 0 238 106' : '0 0 360 106'"
    role="img"
    :aria-label="showEdgeProbabilities
      ? '辺1・2と辺1・3の選択確率はそれぞれ4分の1，辺2・3は2分の1．'
      : '三角形．' + (choice
      ? `${edgePayoffs ? '上，左下，右下の頂点' : '頂点1，2，3'}の値は順に ${choice.values.join('，')} をそれぞれ ${choice.radicand} の平方根で割った値．`
      : '')"
  >
    <g v-for="(edge, i) in edges" :key="edge.path" class="triangle-edge" :class="{ 'edge-probability': showEdgeProbabilities }">
      <path :d="edge.path" :stroke-width="showEdgeProbabilities ? 16 / edge.denominator : 2.5" />
      <foreignObject v-if="showEdgeProbabilities || edgePayoffs" :x="edge.x - 20" :y="edge.y - 18" width="40" height="36">
        <div class="value edge-label">
          <Katex :expr="showEdgeProbabilities ? '\\tfrac{1}{' + edge.denominator + '}' : edgePayoffs?.[i] ?? ''" />
        </div>
      </foreignObject>
    </g>
    <g v-for="(v, i) in vertices" :key="i">
      <circle :cx="v.x" :cy="v.y" :r="edgePayoffs ? 24 : 15" :class="{ assigned: choice }" />
      <text v-if="!edgePayoffs" :x="v.x" :y="v.y + 1">{{ i + 1 }}</text>
      <foreignObject
        v-if="choice"
        :x="edgePayoffs ? v.x - 22 : v.align === 'end' ? v.labelX - 61 : v.labelX"
        :y="v.y - (edgePayoffs ? 19 : 18)"
        :width="edgePayoffs ? 44 : 61"
        height="38"
      >
        <div class="value" :class="{ 'value-centered': edgePayoffs, 'value-left': !edgePayoffs && v.align === 'end' }">
          <Katex :expr="vertexValue(choice.values[i], choice.radicand)" />
        </div>
      </foreignObject>
    </g>
  </svg>
</template>

<style scoped>
.game-triangle { display:block; width:100%; color:#203650; }
.triangle-edge path { fill:none; stroke:#9aa8b6; stroke-linecap:round; }
.edge-probability path { stroke:#915021; }
.edge-label,.value-centered { justify-content:center; }
.edge-label { color:#355d82; }
.edge-probability .edge-label { color:#915021; }
circle { fill:#f2f4f7; stroke:#64748b; stroke-width:2; }
circle.assigned { fill:#dfedfa; stroke:#355d82; }
text { fill:#203650; dominant-baseline:middle; text-anchor:middle; font-size:21px; font-weight:600; }
.value { display:flex; height:100%; align-items:center; font-size:23px; }
.value-centered { font-size:21px; }
.value-left { justify-content:flex-end; }
</style>
