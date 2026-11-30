<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ step: number }>()

const vertexX = [86, 181, 276]
const vertexLabels = ['v₁', 'v₂', 'v₃']
const columns = [
  { label: '第1列', color: '#265997', values: ['+a', '0', '−a'], flows: [1, 1] },
  { label: '第2列', color: '#99501c', values: ['0', '+a', '−a'], flows: [0, 1] },
]
const descriptions = [
  '三頂点の値が零和になる二つの直交単位ベクトルの例．初めはどちらの重みも二分の一．',
  '需要行列の第1列は頂点1から頂点3へ，第2列は頂点2から頂点3へ，それぞれ a を送る．',
  '流量行列の第1列は二つの辺を右に a ずつ運び，第2列は二番目の辺だけを右に a 運ぶ．',
  '辺1の流量ベクトルは (a,0)，辺2は (a,a)．その長さに比例して容量 c と √2 c を割り当てる．',
  '累積応答の小さい固有値に，大きな次の重みが対応する．',
  '各辺で合計した容量を，同じ総容量で割って出力する．',
]
const description = computed(() => descriptions[props.step])
</script>

<template>
  <svg class="operation-figure" viewBox="0 0 316 108" role="img" :aria-label="description">
    <g v-if="step === 0" class="initial">
      <text x="22" y="16" class="label">方向</text>
      <text v-for="(name,index) in vertexLabels" :key="name" :x="82 + 58 * index" y="16" class="math">{{ name }}</text>
      <text x="280" y="16" class="label">重み</text>
      <path class="separator" d="M 4 24 H 311 M 240 6 V 102" />
      <g v-for="(values,i) in [['1/√2', '0', '−1/√2'], ['1/√6', '−2/√6', '1/√6']]" :key="i">
        <text x="22" :y="53 + 37 * i" class="math">{{ i === 0 ? 'x₁' : 'x₂' }}</text>
        <text v-for="(value,j) in values" :key="j" :x="82 + 58 * j" :y="53 + 37 * i" class="number">{{ value }}</text>
        <rect x="257" :y="33 + 37 * i" width="46" height="27" rx="5" class="result-box" />
        <text x="280" :y="53 + 37 * i" class="number">1/2</text>
      </g>
    </g>

    <g v-else-if="step === 1 || step === 2">
      <text v-for="(name,index) in vertexLabels" :key="name" :x="vertexX[index]" y="16" class="math">{{ name }}</text>
      <g v-for="(column,index) in columns" :key="column.label" :transform="'translate(0,' + (43 + 43 * index) + ')'" :style="{ color: column.color }">
        <text x="23" y="5" class="channel">{{ column.label }}</text>
        <path d="M 86 0 H 276" class="edge" />
        <template v-if="step === 1">
          <g v-for="(value,j) in column.values" :key="j">
            <rect :x="vertexX[j] - 19" y="-14" width="38" height="28" rx="7" class="entry" :class="{ zero: value === '0' }" />
            <text :x="vertexX[j]" y="5.5" class="demand" :class="{ muted: value === '0' }">{{ value }}</text>
          </g>
        </template>
        <template v-else>
          <g v-for="(flow,j) in column.flows" :key="j">
            <template v-if="flow">
              <path :d="'M ' + (vertexX[j] + 7) + ' 0 H ' + (vertexX[j+1] - 12) + ' m -6 -5 6 5 -6 5'" class="flow" />
              <circle :cx="vertexX[j] + 13" cy="0" r="2.8" class="moving-dot" />
            </template>
            <text :x="(vertexX[j] + vertexX[j+1])/2" y="-6" class="flow-value" :class="{ muted: !flow }">{{ flow ? 'a' : '0' }}</text>
          </g>
          <circle v-for="(x,j) in vertexX" :key="x" :cx="x" cy="0" r="5" class="vertex-dot" :class="{ unused: index === 1 && j === 0 }" />
        </template>
      </g>
    </g>

    <g v-else-if="step === 3">
      <text x="22" y="24" class="label">流量</text>
      <text x="128" y="24" class="math">(a, 0)</text>
      <text x="239" y="24" class="math">(a, a)</text>
      <path d="M 73 56 H 184" class="capacity" stroke-width="5" />
      <path d="M 184 56 H 295" class="capacity" :stroke-width="5 * Math.SQRT2" />
      <g v-for="(name,j) in vertexLabels" :key="name">
        <circle :cx="73 + 111 * j" cy="56" r="12" class="vertex" />
        <text :x="73 + 111 * j" y="61" class="small-math">{{ name }}</text>
      </g>
      <text x="22" y="91" class="label">容量</text>
      <text x="128" y="92" class="math highlight">c</text>
      <text x="239" y="92" class="math highlight">√2 c</text>
    </g>

    <g v-else-if="step === 4" class="weights">
      <text x="61" y="18" class="label">累積応答</text>
      <text x="237" y="18" class="label">次の重み</text>
      <g v-for="(label,i) in ['σ₁', 'σ₂']" :key="label" :transform="'translate(0,' + (43 + i * 41) + ')'">
        <text x="18" y="5" class="math">{{ label }}</text>
        <rect x="38" y="-7" :width="i === 0 ? 35 : 83" height="13" rx="3" class="gain-bar" />
        <path class="scale-arrow" d="M 135 0 H 164 m -5 -4 5 4 -5 4" />
        <text x="187" y="5" class="math">{{ i === 0 ? 'p₁' : 'p₂' }}</text>
        <rect x="208" y="-7" :width="i === 0 ? 85 : 46" height="13" rx="3" class="weight-bar" />
      </g>
    </g>

    <g v-else class="normalise">
      <text x="115" y="17" class="label">辺ごとの合計</text>
      <text x="260" y="17" class="label">出力</text>
      <g v-for="(name,i) in ['v₁v₂', 'v₂v₃']" :key="name" :transform="'translate(0,' + (43 + i * 40) + ')'">
        <text x="24" y="6" class="math">{{ name }}</text>
        <rect x="72" y="-15" width="86" height="30" rx="5" class="sum-box" />
        <text x="115" y="6" class="math">{{ i === 0 ? 'U₁₂' : 'U₂₃' }}</text>
        <path class="scale-arrow" d="M 169 0 H 205 m -6 -5 6 5 -6 5" />
        <rect x="220" y="-15" width="80" height="30" rx="5" class="result-box" />
        <text x="260" y="6" class="math scale-result">{{ i === 0 ? 'w₁₂' : 'w₂₃' }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.operation-figure { display:block; width:100%; height:auto; max-height:190px; color:#253952; font-family:inherit; }
text { fill:currentColor; text-anchor:middle; }
.label, .channel { font-size:14px; font-weight:650; }
.label { fill:#475c76; }
.math, .small-math, .demand, .flow-value { font:italic 20px Georgia, 'Times New Roman', serif; }
.small-math { font-size:17px; }
.number { font:17px Georgia, 'Times New Roman', serif; }
.separator { stroke:#c8d4e3; fill:none; }
.edge { stroke:#aabaca; stroke-width:2; fill:none; }
.entry, .vertex, .vertex-dot { fill:#fff; stroke:currentColor; stroke-width:1.6; }
.entry.zero, .vertex-dot.unused { stroke:#a9b7c5; }
.muted { fill:#667886; }
.flow, .scale-arrow { fill:none; stroke:currentColor; stroke-width:2.3; stroke-linecap:round; stroke-linejoin:round; }
.flow-value { font-size:17px; }
.moving-dot { fill:currentColor; animation:travel 1.8s ease-in-out infinite; }
@keyframes travel { from { transform:translateX(0); opacity:0; } 15%,80% { opacity:1; } to { transform:translateX(60px); opacity:0; } }
.capacity { stroke:#27558a; stroke-linecap:round; }
.highlight { fill:#204b80; }
.gain-bar { fill:#8094aa; }
.weight-bar { fill:#275892; transform-box:fill-box; transform-origin:left; animation:grow .55s ease-out both; }
@keyframes grow { from { transform:scaleX(.15); } to { transform:scaleX(1); } }
.sum-box { fill:#eef3f7; stroke:#c6d3dc; }
.result-box { fill:#e4edf9; stroke:#adc0da; }
.scale-arrow { color:#68819a; }
.scale-result { animation:settle .45s ease-out both; }
@keyframes settle { from { transform:translateX(-7px); opacity:.35; } to { transform:translateX(0); opacity:1; } }
@media (prefers-reduced-motion: reduce), print { .moving-dot { display:none; } .weight-bar, .scale-result { animation:none; } }
</style>
