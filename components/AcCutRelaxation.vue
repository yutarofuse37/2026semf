<script setup lang="ts">
import Katex from './Katex.vue'

const positions = [42, 150, 258, 366]
const y = (value: number) => 145 - 108 * value
const cases = [
  {
    key: 'cut',
    title: 'カット：0 または 1 を割り当てる',
    values: [0, 0, 1, 1],
    labels: ['0', '0', '1', '1'],
    differences: ['0', '1', '0'],
    caption: '中央の辺だけに値の差がある．',
    quotient: 'R_w(x)=\\frac{1/3}{1}=\\frac13',
    accessible: '4頂点パスに左から0，0，1，1を割り当てる．中央の辺だけが二群の境界をまたぎ，両端の値の差は1．他の辺の差は0．',
  },
  {
    key: 'real',
    title: '実数：途中の値も割り当てられる',
    values: [0, 1 / 3, 2 / 3, 1],
    labels: ['0', '⅓', '⅔', '1'],
    differences: ['⅓', '⅓', '⅓'],
    caption: '値の差を3本の辺に分ける．',
    quotient: 'R_w(x)=\\frac{1/9}{5/9}=\\frac15',
    accessible: '同じ4頂点パスに左から0，3分の1，3分の2，1を割り当てる．全ての辺で両端の値の差は3分の1．これは実数の割り当ての一例で，ACを達成するとは限らない．',
  },
]
</script>

<template>
  <div class="cut-lesson">
    <p class="cut-setup">同じ4頂点のパス，辺容量はすべて <Katex expr="1/3" />．円内の数と高さが頂点の値 <Katex expr="x_v" />．</p>

    <div class="cut-comparison">
      <figure v-for="example in cases" :key="example.key" :class="example.key">
        <h2>{{ example.title }}</h2>
        <svg viewBox="0 0 408 178" role="img" :aria-label="example.accessible">
          <line class="guide" x1="22" y1="145" x2="386" y2="145" />
          <line class="guide" x1="22" y1="37" x2="386" y2="37" />
          <line v-if="example.key === 'cut'" class="cut-boundary" x1="204" y1="12" x2="204" y2="166" />
          <g v-for="i in [0, 1, 2]" :key="`edge-${i}`">
            <line
              :x1="positions[i]" :y1="y(example.values[i])"
              :x2="positions[i + 1]" :y2="y(example.values[i + 1])"
              class="edge" :class="{ active: example.values[i] !== example.values[i + 1] }"
            />
            <text
              :x="(positions[i] + positions[i + 1]) / 2"
              :y="(y(example.values[i]) + y(example.values[i + 1])) / 2 - 15"
              class="difference" :class="{ active: example.values[i] !== example.values[i + 1] }"
            >{{ example.differences[i] }}</text>
          </g>
          <g v-for="(value, i) in example.values" :key="`node-${i}`">
            <circle :cx="positions[i]" :cy="y(value)" r="17" :fill="`hsl(222 48% ${97 - 14 * value}%)`" class="node" />
            <text :x="positions[i]" :y="y(value) + 1" class="node-value">{{ example.labels[i] }}</text>
          </g>
        </svg>
        <figcaption>{{ example.caption }}</figcaption>
        <Katex :expr="example.quotient" display class="cut-value" />
      </figure>
    </div>

    <div class="cut-normalization">
      <div class="cut-normalization-label">辺のそばの数：<Katex expr="|x_u-x_v|" /><br>値の差を二乗し，ばらつきで割る．</div>
      <Katex expr="R_w(x)=\frac{\sum_{\{u,v\}\in E}w_{uv}(x_u-x_v)^2}{\sum_{v\in V}(x_v-\bar x)^2},\quad\bar x=\frac1n\textstyle\sum_v x_v" display />
    </div>

    <div class="cut-conclusion">
      <p><strong>ACは，すべての実数の割り当てでの最小値．</strong><br><span>右の図はその候補の一つ．定数の割り当ては除く．</span></p>
      <Katex expr="\lambda_2(L(w))\le\frac15<\frac13" display />
    </div>
  </div>
</template>

<style scoped>
.cut-lesson { font-size:17px; line-height:1.45; }
.cut-lesson p { margin:0; }
.cut-setup { color:#444; font-size:16px; margin-top:6px !important; }
.cut-comparison { display:grid; grid-template-columns:1fr 1fr; gap:30px; margin:12px 0 8px; }
.cut-comparison figure { margin:0; min-width:0; }
.cut-comparison figure + figure { border-left:1px solid #cfdbed; padding-left:28px; }
.cut-comparison h2 { margin:0 0 5px !important; font-size:18px !important; line-height:1.4; color:#1c3177; font-weight:650; }
.cut-comparison svg { display:block; width:100%; height:140px; overflow:visible; }
.guide { stroke:#e1e7f0; stroke-width:1; stroke-dasharray:3 5; }
.cut-boundary { stroke:#7f96c2; stroke-width:1.5; stroke-dasharray:5 5; }
.edge { stroke:#a9b7d0; stroke-width:3; stroke-linecap:round; }
.edge.active { stroke:#b42318; }
.node { stroke:#1c3177; stroke-width:1.8; }
.node-value { text-anchor:middle; dominant-baseline:middle; font-size:22px; fill:#1c3177; }
.difference { text-anchor:middle; font-size:18px; fill:#687890; paint-order:stroke; stroke:#fff; stroke-width:6px; stroke-linejoin:round; }
.difference.active { fill:#b42318; }
.cut-comparison figcaption { text-align:center; font-size:15px; color:#444; margin-top:2px; }
.cut-value { display:block; font-size:23px; }
.cut-value :deep(.katex-display) { margin:8px 0 0 !important; }
.cut-normalization { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:8px 0; border-top:1px solid #cfdbed; border-bottom:1px solid #cfdbed; }
.cut-normalization-label { font-size:14px; line-height:1.65; color:#444; flex-shrink:0; }
.cut-normalization > .kx { font-size:18px; }
.cut-normalization :deep(.katex-display) { margin:0 !important; }
.cut-conclusion { display:flex; align-items:center; justify-content:space-between; gap:18px; margin-top:10px; }
.cut-conclusion strong { color:#1c3177; font-size:17px; }
.cut-conclusion p > span { font-size:14px; color:#444; }
.cut-conclusion > .kx { font-size:23px; }
.cut-conclusion :deep(.katex-display) { margin:0 !important; }
</style>
