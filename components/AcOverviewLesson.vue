<script setup lang="ts">
import Katex from './Katex.vue'
import AlgorithmLink from './AlgorithmLink.vue'

const steps = [
  {
    label: '反復数を決める',
    formula: String.raw`\eta=\varepsilon,\quad T=\left\lceil C\log n/(\beta\eta^2)\right\rceil`,
    refs: [],
  },
  {
    label: '初期分布の定義',
    formula: String.raw`P=I-\mathbf1\mathbf1^\top/n,\quad X_1=P/(n-1)`,
    refs: [],
  },
  {
    label: '応答を作る',
    formula: String.raw`(z_1,\ldots,z_{t-1})\;\xrightarrow{\operatorname{Alg.\,2}}\;z_t`,
    refs: [{to:'response-design',label:'各回の応答'}, {to:17,label:'応答の保証'}],
  },
  {
    label: '辺容量だけを保持',
    formula: String.raw`(z_1,\ldots,z_{t-1})\;\longrightarrow\;(z_1,\ldots,z_t)`,
    refs: [],
  },
  {
    label: '次回の分布の定義',
    formula: String.raw`X_{t+1}=P\exp(-\eta S_t)P/\operatorname{tr}\!\left(P\exp(-\eta S_t)\right)`,
    refs: [{to:7,label:'固有値の下界'}],
  },
  {
    label: '総容量で割る',
    formula: String.raw`z^{\mathrm{sum}}=\textstyle\sum_{t=1}^T z_t,\quad w=z^{\mathrm{sum}}\big/\textstyle\sum_e z^{\mathrm{sum}}_e`,
    refs: [{to:8,label:'近似比'}],
  },
]
</script>

<template>
  <section class="overview-step">
    <div class="inputs"><strong>入力</strong>　連結無向グラフ <Katex expr="G" />，精度 <Katex expr="0<\varepsilon<1" /></div>
    <div class="workflow-list" role="group" aria-label="Alg. 1 の手順">
      <template v-for="(item, index) in steps" :key="item.label">
        <div v-if="index === 2" class="loop-header"><strong>反復</strong>　<Katex expr="t=1,\ldots,T" /></div>
        <div class="workflow-row" :class="{ loop: index >= 2 && index <= 4 }">
          <div class="row-main">
            <span class="row-label">{{ item.label }}<span v-if="index === 4" class="update-source"><br><span class="cite-cf"><a href="https://doi.org/10.1145/2837020" target="_blank" rel="noopener">[Arora, Kale 2016，§3]</a></span></span></span>
            <span class="row-body">
              <Katex :expr="item.formula" />
              <span v-if="index === 0" class="qualifier"><Katex expr="\beta" /> は期待利得の目標値，<i>C</i> は十分大きい定数</span>
              <Katex v-if="index === 4" class="aux" expr="t<T,\quad S_t=\sum_{s=1}^t M_s,\quad M_s=I-(I+L(z_s))^{-1}" />
            </span>
          </div>
          <div v-if="item.refs.length" class="refs"><AlgorithmLink v-for="ref in item.refs" :key="ref.to" :to="ref.to">{{ ref.label }}</AlgorithmLink></div>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.overview-step { color:#1d344c; }
.inputs { margin:3px 0 9px; font-size:24px; line-height:1.36; }
.inputs strong,.loop-header strong,.row-label { color:#26476b; font-weight:650; }
.workflow-list { border-top:1px solid #b6c8d7; }
.workflow-row { display:flex; align-items:center; gap:10px; border-left:3px solid transparent; border-bottom:1px solid #d6e1e9; }
.workflow-row.loop { border-left-color:#9db6cc; }
.row-main { display:grid; grid-template-columns:192px 1fr; width:100%; min-width:0; flex:1; padding:6px 8px 6px 11px; border:0; background:transparent; color:inherit; text-align:left; align-items:center; min-height:44px; }
.row-label { font-size:21px; white-space:nowrap; }
.row-body { display:flex; flex-wrap:wrap; align-items:baseline; column-gap:15px; line-height:1.25; color:#213647; }
.row-body > .kx { font-size:25px; }
.row-body > .aux { flex-basis:100%; font-size:22px; margin-top:3px; }
.qualifier,.refs { font-size:19px; }
.refs { padding-right:5px; display:flex; gap:9px; white-space:nowrap; }
.loop-header { padding:3px 12px; line-height:1.3; color:#274f74; background:#eff5fa; font-size:22px; }
</style>
