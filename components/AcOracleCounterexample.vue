<script setup lang="ts">
import Katex from './Katex.vue'

// A four-vertex clique illustrates the family for arbitrary k.
const center = { x: 140, y: 97 }
const leaves = [{ x: 60, y: 31 }, { x: 26, y: 73 }, { x: 26, y: 127 }, { x: 60, y: 169 }]
const clique = [{ x: 230, y: 33 }, { x: 316, y: 66 }, { x: 303, y: 150 }, { x: 210, y: 134 }]
const cliqueEdges = clique.flatMap((p, i) =>
  clique.slice(i + 1).map((q, j) => ({ p, q, repeated: i === 0 && j === 0 })),
)
</script>

<template>
  <div class="oracle-example">
    <p class="stop-rule">辺ごとに更新量を足す．<strong>どれか1辺の累積値が閾値に達すると停止する．</strong></p>
    <div class="example-body">
      <figure>
        <svg viewBox="0 0 343 200" role="img" aria-label="星の中心から左の葉と右の完全グラフの全頂点に辺を引く．成功回の更新を左の太い2辺，失敗回に繰り返し更新する辺を右上の破線で示す．">
          <g fill="none" stroke-linecap="round">
            <line v-for="(p, i) in leaves" :key="'leaf'+i" :x1="center.x" :y1="center.y" :x2="p.x" :y2="p.y" :stroke="i < 2 ? '#286697' : '#8798b1'" :stroke-width="i < 2 ? 4.5 : 2" />
            <line v-for="(p, i) in clique" :key="'spoke'+i" :x1="center.x" :y1="center.y" :x2="p.x" :y2="p.y" stroke="#8798b1" stroke-width="2" />
            <line v-for="({ p, q, repeated }, i) in cliqueEdges" :key="'edge'+i" :x1="p.x" :y1="p.y" :x2="q.x" :y2="q.y" :stroke="repeated ? '#a43d28' : '#8798b1'" :stroke-width="repeated ? 5 : 2" :stroke-dasharray="repeated ? '7 4' : undefined" />
          </g>
          <g stroke-width="2">
            <circle v-for="(p, i) in leaves" :key="'l'+i" :cx="p.x" :cy="p.y" r="7" :stroke="i < 2 ? '#286697' : '#60738d'" :fill="i < 2 ? '#deedf7' : 'white'" />
            <circle v-for="(p, i) in clique" :key="'c'+i" :cx="p.x" :cy="p.y" r="7" :stroke="i < 2 ? '#a43d28' : '#60738d'" :fill="i < 2 ? '#fae9e4' : 'white'" />
          </g>
          <circle :cx="center.x" :cy="center.y" r="8" fill="#283e68" />
        </svg>
        <figcaption><span>次数1の葉 <Katex expr="k" /> 個</span><span>完全グラフ <Katex expr="k" /> 頂点</span></figcaption>
      </figure>
      <div class="steps">
        <div class="step good">
          <strong>成功回では更新先が分散する</strong>
          <p>毎回，新しい葉を2個選ぶ．厳密なFiedlerベクトルが得られ，その2辺の累積値が1ずつ増える．</p>
        </div>
        <div class="step bad">
          <strong>失敗回では同じ辺に集中させられる</strong>
          <p>破線の辺の累積値が毎回1増え，閾値に達する．一度も選ばれない葉の辺は，停止まで容量が初期値以下にとどまる．</p>
        </div>
      </div>
    </div>
    <div class="ratio">
      <span><b>反例8．</b> 葉の数 <Katex expr="k" /> を限りなく増やすと</span>
      <strong>失敗回の割合 <Katex expr="\to 0" /></strong>
      <strong>出力の <Katex expr="\mathsf{AC}/\,\mathsf{OPT}_{\mathrm{AC}}\le\dfrac{4}{k+3}\to0" /></strong>
    </div>
    <p class="our-method"><strong>本発表</strong>　容量を直接更新し，決めた <Katex expr="T" /> 回の平均を返す．成功回の数から近似比を下から評価できる．</p>
  </div>
</template>

<style scoped>
.oracle-example { color:#263551; font-size:18px; line-height:1.45; }
.oracle-example p { margin:0; line-height:1.45; }
.stop-rule { padding:7px 12px; background:#f0f4fa; }
.stop-rule strong { color:#223965; }
.example-body { display:grid; grid-template-columns:0.93fr 1.07fr; gap:30px; align-items:center; margin:15px 0 17px; }
figure { margin:0; }
svg { display:block; width:100%; max-height:194px; }
figcaption { display:flex; justify-content:space-between; margin:0 4px; color:#465974; font-size:15px; }
.step { padding-left:13px; border-left:3px solid; }
.step strong { font-size:18px; }
.step p { margin-top:4px; font-size:17px; }
.good { border-color:#286697; } .good strong { color:#225982; }
.bad { margin-top:15px; border-color:#a43d28; } .bad strong { color:#8b3424; }
.ratio { display:flex; flex-wrap:wrap; align-items:center; gap:10px 24px; padding:10px 12px; background:#edf2f8; color:#1c3177; font-size:19px; border-left:3px solid #607ca6; }
.oracle-example .our-method { font-size:17px; margin:10px 0 0; color:#214953; }
.ratio > span { font-size:15px; color:#465974; }
</style>
