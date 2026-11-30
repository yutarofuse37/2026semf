<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'

const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const summary = computed(() => isPrintMode.value
  ? !isPrintWithClicks.value
  : !['slide', 'presenter'].includes($renderContext.value))
const stage = computed(() => Math.max(0, Math.min(2, Number($clicks.value) || 0)))
</script>

<template>
  <section class="guarantee" :data-stage="stage" :class="{ summary }">
    <div class="given">Alg. 2 が返す辺容量 <Katex expr="z_t" /> から <Katex expr="M_t=I-(I+L(z_t))^{-1}" /> を定める．</div>
    <div class="round" :class="{ current: stage === 0 }">
      <strong>各回の応答</strong>
      <div class="pair">
        <div><span>期待値の下界</span><Katex expr="\operatorname{tr}(X_t M_t)\ge\beta" /></div>
        <div><span>総容量の上界</span><Katex expr="\textstyle\sum_e z_{t,e}\le C_0/\mathsf{OPT}_{\rm AC}" /></div>
      </div>
    </div>
    <div class="round" :class="{ current: stage === 1 }">
      <strong>全反復の和　<Katex expr="z^{\rm sum}=\sum_{t=1}^T z_t" /></strong>
      <div class="pair">
        <div><span>行列 MWU による下界</span><Katex expr="\lambda_2(L(z^{\rm sum}))\ge(1-\varepsilon)\beta T" /></div>
        <div><span>各回の上界を足す</span><Katex expr="\textstyle 0<s:=\sum_e z^{\rm sum}_e\le C_0T/\mathsf{OPT}_{\rm AC}" /></div>
      </div>
    </div>
    <div class="round final" :class="{ current: stage === 2 }">
      <strong>総容量で割って出力する</strong>
      <div class="conclusion"><Katex expr="\displaystyle w=\frac{z^{\rm sum}}{s}\qquad\Longrightarrow\qquad\lambda_2(L(w))\ge(1-\varepsilon)\frac{\beta}{C_0}\,\mathsf{OPT}_{\rm AC}" /></div>
    </div>
  </section>
</template>

<style scoped>
.guarantee { margin-top:7px; color:#20384f; font-size:24px; line-height:1.3; }
.given { font-size:23px; margin-bottom:8px; }
.round { padding:8px 15px 10px; border-top:1px solid #becedc; border-left:4px solid transparent; }
.round strong { display:block; color:#214667; font-size:25px; font-weight:700; }
.round strong .kx { font-weight:normal; }
.pair { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-top:5px; }
.pair > div { display:grid; justify-items:start; gap:3px; }
.pair > div + div { border-left:1px solid #cddbe8; padding-left:18px; }
.pair span:not(.kx) { color:#3c5369; font-size:21px; }
.pair .kx { font-size:26px; }
.final { border-top:2px solid #6787a5; }
.conclusion { margin:8px 0 0; text-align:center; font-size:29px; }
.guarantee:not(.summary) .current { background:#edf4fa; border-left-color:#396d98; }
</style>
