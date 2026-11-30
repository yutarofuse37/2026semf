<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  partition?: 'balanced' | 'unbalanced' | 'none'
  labels?: 'names' | 'binary' | 'binary-example' | 'real'
  signedExample?: boolean
  differences?: boolean | 'inside'
  emphasis?: 'normal' | 'groups' | 'cut' | 'removed'
}>(), { partition: 'unbalanced', labels: 'names', differences: false, emphasis: 'normal' })

const nodes = [
  { id: 'a', x: 40, y: 48 }, { id: 'b', x: 175, y: 48 },
  { id: 'c', x: 365, y: 48 }, { id: 'f', x: 175, y: 170 },
  { id: 'g', x: 365, y: 170 }, { id: 'h', x: 500, y: 170 },
] as const
type Vertex = typeof nodes[number]['id']
const exampleValues: Record<Vertex, number> = { a: -2, b: -1, c: 0, f: 0, g: 1, h: 2 }
const edges: { u: Vertex, v: Vertex, labelX: number, labelY: number }[] = [
  { u:'a', v:'b', labelX:106, labelY:29 }, { u:'a', v:'f', labelX:90, labelY:138 },
  { u:'b', v:'f', labelX:211, labelY:113 }, { u:'b', v:'c', labelX:271, labelY:31 },
  { u:'c', v:'h', labelX:448, labelY:111 }, { u:'h', v:'g', labelX:433, labelY:196 },
  { u:'g', v:'f', labelX:271, labelY:198 }, { u:'f', v:'c', labelX:270, labelY:91 },
]
function inFirstSet(id: Vertex) {
  return props.partition === 'none' || id === 'a' || id === 'b' || (props.partition === 'balanced' && id === 'f')
}
const firstSetSize = computed(() => nodes.filter(node => inFirstSet(node.id)).length)
const cutDifference = computed(() => props.labels === 'binary-example' ? String(nodes.length) : 'p + q')

function exampleValue(id: Vertex) {
  if (props.labels === 'real') return exampleValues[id]
  return inFirstSet(id) ? firstSetSize.value - nodes.length : firstSetSize.value
}
function valueLabel(value: number) {
  return value > 0 ? '+' + value : String(value).replace('-', '−')
}
const byId = new Map(nodes.map(node => [node.id, node]))
const segments = computed(() => edges.map(edge => ({
  ...edge, first: byId.get(edge.u)!, second: byId.get(edge.v)!,
  crossing: inFirstSet(edge.u) !== inFirstSet(edge.v),
})))
const differenceLabels = computed(() => segments.value.filter(edge => {
  if (edge.crossing) return props.differences === true
  return (edge.u === 'a' && edge.v === 'b') || (edge.u === 'h' && edge.v === 'g')
}))
const accessible = computed(() => {
  const graph = '頂点a,b,c,f,g,hと辺ab,af,bf,bc,fc,ch,hg,gfからなる無向グラフ．各辺の容量は1/8である．'
  const cut = props.partition === 'none' ? '' : props.partition === 'balanced'
    ? '集合Sにa,b,fを，集合Tにc,g,hを含める．カット辺はbc,fc,fgの3本である．'
    : '集合Sにa,bを，集合Tにc,f,g,hを含める．カット辺はaf,bf,bcの3本である．'
  const values = props.signedExample ? '頂点 a,b,c,f,g,h の順に ' + nodes.map(node => valueLabel(exampleValue(node.id))).join('，') + '．橙は負，灰は零，青は正を表す．' : props.labels === 'real' ? '各頂点の値を実数で表す．' : props.labels === 'binary-example' ? '集合Sには' + valueLabel(firstSetSize.value - nodes.length) + '，集合Tには' + valueLabel(firstSetSize.value) + 'を割り当てる．' : props.labels === 'binary' ? '集合Sには−q，集合Tには+pを割り当てる．' : ''
  const diffs = props.differences && cut ? '両端が同じ組にある辺では，端点の値の差の絶対値が0になる．' + (props.differences === true ? 'カット辺では差の絶対値が' + cutDifference.value + 'になる．' : '') : ''
  const removal = props.emphasis === 'removed' && cut ? 'カット辺を除くと，二組の間のつながりがなくなる．' : ''
  return graph + cut + values + diffs + removal
})
</script>

<template>
  <svg class="ac-ratio-graph" :class="['partition-' + partition, 'emphasis-' + emphasis]"
    :data-partition="partition" :data-labels="labels" :data-emphasis="emphasis" viewBox="0 0 540 218" role="img" :aria-label="accessible">
    <g v-if="signedExample" class="sign-regions" aria-hidden="true">
      <template v-if="labels === 'binary'">
        <rect x="4" y="4" width="532" height="210" rx="5" class="positive-region" />
        <path d="M4 4 H250 V109 H4 Z" class="negative-region" />
      </template>
      <template v-else>
        <rect x="4" y="4" width="532" height="210" rx="5" class="zero-region" />
        <path d="M4 4 H328.5 L48.8 214 H4 Z" class="negative-region" />
        <path d="M491 4 H536 V214 H211.3 Z" class="positive-region" />
        <path d="M328.5 4 L48.8 214" class="sign-line negative" />
        <path d="M491 4 L211.3 214" class="sign-line positive" />
      </template>
    </g>
    <path d="M270 5 V210" class="boundary" :class="{ active: partition === 'balanced' }" />
    <path d="M6 109 H250 V5" class="boundary" :class="{ active: partition === 'unbalanced' }" />
    <g v-for="edge in segments" :key="edge.u + edge.v" class="edge-group"
      :class="{ 'set-s': !edge.crossing && inFirstSet(edge.u), 'set-t': !edge.crossing && !inFirstSet(edge.u) }">
      <line :x1="edge.first.x" :y1="edge.first.y" :x2="edge.second.x" :y2="edge.second.y"
        :data-edge="edge.u + edge.v" class="edge" :class="{ crossing: edge.crossing }" />
    </g>
    <template v-if="differences && partition !== 'none' && emphasis !== 'removed'">
      <g class="differences">
        <text v-for="edge in differenceLabels"
          :key="edge.u + edge.v + (edge.crossing ? labels : '')" :x="edge.labelX" :y="edge.labelY" :class="{ crossing: edge.crossing }">{{ edge.crossing ? cutDifference : '0' }}</text>
      </g>
    </template>
    <g v-for="node in nodes" :key="node.id" class="vertex" :data-vertex="node.id"
      :class="signedExample ? (exampleValue(node.id) < 0 ? 'set-s' : exampleValue(node.id) > 0 ? 'set-t' : 'zero') : inFirstSet(node.id) ? 'set-s' : 'set-t'">
      <circle :cx="node.x" :cy="node.y" r="25" class="node" />
      <text :key="labels" :x="node.x" :y="node.y + 2" class="node-label" :class="{ 'plain-label': signedExample || labels === 'binary-example' || labels === 'names' }">
        <template v-if="signedExample || labels === 'binary-example'">{{ valueLabel(exampleValue(node.id)) }}</template>
        <template v-else-if="labels === 'real'">y<tspan class="subscript" dy="7">{{ node.id }}</tspan></template>
        <template v-else-if="labels === 'binary'">{{ inFirstSet(node.id) ? '−q' : '+p' }}</template>
        <template v-else>{{ node.id }}</template>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.ac-ratio-graph { display:block; width:100%; height:100%; overflow:visible; }
.edge { stroke:#344a76; stroke-width:4px; stroke-linecap:round; transition:stroke .38s, stroke-width .38s, opacity .38s; }
.edge.crossing { stroke:#b42318; }
.emphasis-groups .edge.crossing { stroke:#344a76; }
.emphasis-cut .edge:not(.crossing) { opacity:.48; }
.boundary { fill:none; stroke:#b42318; stroke-width:2.5; stroke-dasharray:7 6; opacity:0; transition:opacity .35s; }
.boundary.active { opacity:.68; }
.emphasis-removed .boundary { opacity:0; }
.emphasis-removed .edge.crossing { opacity:.15; stroke-width:3; stroke-dasharray:5 8; }
.edge-group, .vertex { transition:transform .52s cubic-bezier(.22,.61,.36,1); }
.emphasis-removed:not(.partition-none) .set-s { transform:translate(-11px,-6px); }
.emphasis-removed:not(.partition-none) .set-t { transform:translate(11px,6px); }
.node { fill:#ffe2c4; stroke:#a45425; stroke-width:3; transition:fill .36s, stroke .36s; }
.set-t .node { fill:#c5dff5; stroke:#315e89; }
.zero .node { fill:#f2f3f4; stroke:#596577; }
.positive-region { fill:#deecfa; }
.negative-region { fill:#f9dfc6; }
.zero-region { fill:#f2f3f4; }
.sign-line { fill:none; stroke-width:2.2; stroke-dasharray:7 6; }
.sign-line.positive { stroke:#537499; }
.sign-line.negative { stroke:#996039; }
.ac-ratio-graph .node-label { text-anchor:middle; dominant-baseline:middle; fill:#1a1a1a; font-family:'KaTeX_Main','Times New Roman',serif; font-size:29px; font-style:italic; }
.ac-ratio-graph .plain-label { font-family:inherit; font-style:normal; font-weight:600; }
.ac-ratio-graph .subscript { font-size:19px; }
.ac-ratio-graph .differences text { font-size:23px; fill:#253f70; text-anchor:middle; paint-order:stroke; stroke:white; stroke-width:7px; stroke-linejoin:round; }
.ac-ratio-graph .differences .crossing { fill:#b42318; font-family:'KaTeX_Main','Times New Roman',serif; }
@media (prefers-reduced-motion: no-preference) {
  .node-label, .differences text { animation:ac-label-in .28s ease-out both; }
  @keyframes ac-label-in { from { opacity:0; } to { opacity:1; } }
}
@media (prefers-reduced-motion: reduce), print {
  .ac-ratio-graph * { animation:none !important; transition:none !important; }
}
</style>
