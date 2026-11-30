<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'

const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const staticView = computed(() => isPrintMode.value
  ? !isPrintWithClicks.value
  : !['slide', 'presenter'].includes($renderContext.value))
const stage = computed(() => staticView.value ? undefined : Number($clicks.value))
</script>

<template>
  <section class="game" :data-stage="stage">
    <div class="loop">
      <div class="loop-title"><strong>Alg. 1　行列 MWU</strong><span>初期値 <Katex expr="X_1=(I-\mathbf1\mathbf1^\top/n)/(n-1)" /> から <Katex expr="T" /> 回繰り返す．</span></div>
      <div class="turns">
        <div class="turn capacity">
          <strong>最大化側<span class="condition">（期待利得を大きくしたい）</span></strong>
          <div class="action">Alg. 2　応答の構築</div>
          <p>辺容量 <Katex expr="z_t" /> を選び，現在の <Katex expr="X_t" /> に対する<br>4条件を満たす応答を作る．</p>
        </div>
        <span class="forward" aria-hidden="true">→</span>
        <div class="turn vector">
          <strong>最小化側<span class="condition">（次の回があるとき）</span></strong>
          <div class="action">Alg. 1 の更新式　<Katex expr="X_t\to X_{t+1}" /></div>
          <p>辺容量 <Katex expr="z_t" /> までの履歴を使い，<br>期待利得を小さくしたい．</p>
        </div>
      </div>
      <div class="repeat">
        <span>次の回は，履歴 <Katex expr="(z_1,\ldots,z_t)" /> から <Katex expr="X_{t+1}" /> に応じた辺容量 <Katex expr="z_{t+1}" /> を作る．</span>
      </div>
    </div>
    <div class="output">
      <div><strong>最終配分</strong>　各回の辺容量を足し，総容量で割って <Katex expr="w" /> を返す．</div>
      <div class="guarantee">
        <Katex expr="\displaystyle \underbrace{\min_{X\in\mathcal X}\operatorname{tr}(XL(w))}_{\text{最小の期待利得}}=\lambda_2(L(w))\ \ge\ (1-\varepsilon)\underbrace{\mathsf{OPT}_{\mathrm{AC}}}_{\text{ゲームの値}}" />
        <span>（確率 <Katex expr="2/3" /> 以上）</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.game { color:#1c314b; font-size:23px; line-height:1.35; }
.loop { margin:8px 0 10px; padding:7px 18px 8px; border:1px solid #a7bacc; border-radius:5px; }
.loop-title { display:flex; align-items:baseline; gap:20px; margin-bottom:8px; }
.loop-title strong,.output strong { font-size:26px; color:#23496c; }
.turns { display:grid; grid-template-columns:1fr 56px 1fr; align-items:stretch; }
.turn { padding:7px 15px 8px; border:2px solid #c9d6e2; border-radius:4px; }
.turn strong { color:#355d82; font-size:21px; }
.capacity strong,.capacity .action { color:#915021; }
.condition { font-weight:500; font-size:19px; }
.action { font-weight:650; font-size:26px; margin:2px 0 4px; }
.game .turn p { margin:0; font-size:21px; line-height:1.37; }
.forward { align-self:center; justify-self:center; color:#60758b; font-size:34px; }
.repeat { position:relative; text-align:center; margin:0 0 2px; padding-top:12px; }
.repeat::before { content:''; position:absolute; top:0; bottom:15px; left:8%; right:8%; border:solid #879eb2; border-width:0 2px 2px; }
.repeat::after { content:''; position:absolute; top:3px; left:8%; width:8px; height:8px; border:solid #647e96; border-width:2px 2px 0 0; transform:translateX(-3px) rotate(-45deg); }
.repeat > span { position:relative; display:inline-block; background:white; padding:0 11px; font-size:21px; }
.output { padding:5px 16px 6px; border-left:4px solid #91abc1; }
.guarantee { display:flex; align-items:baseline; justify-content:center; gap:12px; margin-top:7px; font-size:26px; }
.guarantee > span:last-child { white-space:nowrap; font-size:19px; }
.game[data-stage="1"] .vector { background:#eaf2fa; border-color:#49749d; }
.game[data-stage="0"] .capacity { background:#fcf1e5; border-color:#a75f2e; }
.game[data-stage="1"] .forward { color:#355d82; animation:pass .4s ease-out; }
.game[data-stage="2"] .repeat::before,.game[data-stage="2"] .repeat::after { border-color:#2a5e8f; }
.game[data-stage="2"] .repeat > span { color:#204d77; font-weight:650; background:#eaf2fa; }
.game[data-stage="3"] .output { background:#edf4fa; border-color:#34638e; }
@keyframes pass { from { transform:translateX(-8px); } to { transform:translateX(0); } }
@media (prefers-reduced-motion:reduce), print { .game[data-stage="1"] .forward { animation:none; } }
</style>
