<script setup lang="ts">
import { computed, onBeforeUnmount, useId } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'
import SdpMwuAcSummary from './SdpMwuAcSummary.vue'

const { $clicks, $clicksContext, $nav, $page, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const last = 6
const clickId = `sdp-ac-${useId()}`
$clicksContext.register(clickId, { max: last, delta: 0 })
onBeforeUnmount(() => $clicksContext.unregister(clickId))
const isPresentation = computed(() => ['slide', 'presenter'].includes($renderContext.value))
const showSummary = computed(() => isPrintMode.value ? !isPrintWithClicks.value : !isPresentation.value)
const stage = computed(() => Math.max(0, Math.min(last, Number($clicks.value ?? 0))))
const captions = ['一般のPacking SDP', '制約を辺に対応させる', '重みを辺容量と読む', '集約行列がラプラシアンになる', 'Fiedlerベクトルを計算する', '辺ごとの値を更新する', '容量配分を返す']
const contextKey = computed(() => stage.value >= 1 ? 'ac' : 'general')
const weightKey = computed(() => stage.value >= 2 ? 'ac' : 'general')
const matrixKey = computed(() => stage.value >= 3 ? 'ac' : 'general')
const directionKey = computed(() => stage.value >= 5 ? 'edge' : stage.value >= 4 ? 'fiedler' : stage.value >= 1 ? 'restricted' : 'general')
const outputKey = computed(() => stage.value >= 6 ? 'ac' : 'general')
async function move(to: number) {
  await $nav.value.go($page.value, Math.max(0, Math.min(last, to)))
}
async function advance() {
  if (stage.value === last) await $nav.value.nextSlide()
  else await move(stage.value + 1)
}
async function retreat() {
  if (stage.value === 0) await $nav.value.prev()
  else await move(stage.value - 1)
}
</script>

<template>
  <SdpMwuAcSummary v-if="showSummary" />
  <div v-else class="sdp-ac-animation" :data-stage="stage" @keydown.right.capture.prevent.stop="advance" @keydown.left.capture.prevent.stop="retreat">
    <div class="problem" :class="{ focus: stage === 1, applied: stage >= 1 }">
      <Transition name="replace" mode="out-in">
        <div :key="contextKey">
          <template v-if="stage === 0">
            <p class="context-label">入力：半正定値行列 <Katex expr="A_1,\ldots,A_r" />（<Katex expr="\sum_i A_i\succ0" />）</p>
            <p class="problem-formula"><Katex expr="\max_{X\succeq0}\operatorname{Tr}(X)\quad\text{s.t.}\quad\operatorname{Tr}(A_iX)\le1\quad(i=1,\ldots,r)" /></p>
            <p class="explanation"><Katex expr="X" />：候補行列．<Katex expr="\operatorname{Tr}" />：対角成分の和．<Katex expr="X=0" /> から開始．</p>
          </template>
          <template v-else>
            <p class="context-label"><strong>制約 <Katex expr="i" /> → 辺 <Katex expr="e" /></strong>　<Katex expr="A_e=b_e b_e^\top,\quad r=m" />．<Katex expr="\mathbf1^\perp" /> 上で扱う．</p>
            <p class="problem-formula"><Katex expr="\max_{X\succeq0,\ X\mathbf1=0}\operatorname{Tr}(X)\quad\text{s.t.}\quad b_e^\top Xb_e\le1\quad(e\in E)" /></p>
            <p class="explanation">この最適値は <Katex expr="1/\mathsf{OPT}_{\mathrm{AC}}" />．目標は <Katex expr="\max_{w\in\Delta_E}\lambda_2(L(w))" /> を与える容量配分．</p>
          </template>
        </div>
      </Transition>
    </div>

    <div class="method-row weights" :class="{ focus: stage === 2, applied: stage >= 2 }">
      <div class="row-label"><strong>{{ stage >= 2 ? '辺容量に対応' : '1　制約に重みを付ける' }}</strong><p v-if="stage >= 2"><Katex expr="p_e\ \longrightarrow\ w_e" /></p><p v-else><Katex expr="p_i" />：制約を重視する度合い</p></div>
      <Transition name="replace" mode="out-in">
        <div :key="weightKey" class="row-detail">
          <template v-if="stage < 2">
            <p class="formula"><Katex expr="p_i=\dfrac{(1+\eta)^{\operatorname{Tr}(A_iX)}}{\sum_{j=1}^{r}(1+\eta)^{\operatorname{Tr}(A_jX)}}" /></p>
            <p class="explanation">左辺が大きい制約ほど重くする．<Katex expr="\eta>0" />：更新の強さ．</p>
          </template>
          <template v-else>
            <p class="formula"><Katex expr="a_e:=b_e^\top Xb_e,\qquad w_e=\dfrac{(1+\eta)^{a_e}}{\sum_{f\in E}(1+\eta)^{a_f}}" /></p>
            <p class="explanation"><Katex expr="w_e>0,\ \sum_e w_e=1" />．正規化は全辺走査 <Katex expr="O(m)" />．</p>
          </template>
        </div>
      </Transition>
    </div>

    <div class="method-row matrix" :class="{ focus: stage === 3, applied: stage >= 3 }">
      <div class="row-label"><strong>{{ stage >= 3 ? 'ラプラシアンに対応' : '2　1本の制約に緩和' }}</strong><p v-if="stage >= 3"><Katex expr="M\ \longrightarrow\ L(w)" /></p></div>
      <Transition name="replace" mode="out-in">
        <div :key="matrixKey" class="row-detail">
          <template v-if="stage < 3">
            <p class="formula"><Katex expr="M=\sum_i p_iA_i,\qquad\operatorname{Tr}(MX)\le1" /></p>
            <p class="explanation">元の全制約を満たせば成立．逆は一般に成り立たない．</p>
          </template>
          <template v-else>
            <p class="formula"><Katex expr="M=\sum_{e\in E}w_e b_e b_e^\top=L(w)" /></p>
            <p class="explanation">辺リストで保持．<Katex expr="L(w)z" /> は辺走査 <Katex expr="O(m)" /> で計算．</p>
          </template>
        </div>
      </Transition>
    </div>

    <div class="method-row direction" :class="{ focus: stage === 4 || stage === 5, applied: stage >= 4 }">
      <div class="row-label"><strong>{{ stage >= 5 ? '辺ごとの値を更新' : stage >= 4 ? 'Fiedlerベクトルに対応' : '3　候補行列を更新' }}</strong><p v-if="stage >= 5"><Katex expr="X\ \longrightarrow\ (a_e)_{e\in E}" /></p><p v-else-if="stage >= 4"><Katex expr="v\ \longrightarrow\ x" /></p></div>
      <Transition name="replace" mode="out-in">
        <div :key="directionKey" class="row-detail">
          <template v-if="stage < 4">
            <p class="formula"><Katex v-if="stage === 0" expr="v\in\operatorname*{arg\,min}_{\|u\|_2=1}u^\top Mu,\quad X\leftarrow X+\delta vv^\top" /><Katex v-else expr="v\in\operatorname*{arg\,min}_{\substack{\|u\|_2=1\\u\perp\mathbf1}}u^\top Mu,\quad X\leftarrow X+\delta vv^\top" /></p>
            <p class="explanation"><Katex expr="v" />：最小固有値に対応する単位固有ベクトル．</p>
            <p class="explanation">更新幅：<Katex expr="\delta=1/\max_i v^\top A_i v" />．更新後，1へ戻る．</p>
          </template>
          <template v-else-if="stage === 4">
            <p class="formula"><Katex expr="x\in\operatorname*{arg\,min}_{\substack{\|z\|_2=1\\z\perp\mathbf1}}z^\top L(w)z,\quad L(w)x=\lambda_2(L(w))x" /></p>
            <p class="explanation">固有値 <Katex expr="0" /> に対応する <Katex expr="\mathbf1" /> を除くと，最小は <Katex expr="\lambda_2" />．</p>
            <p class="explanation">候補行列の更新は <Katex expr="X\leftarrow X+\delta xx^\top" />．</p>
          </template>
          <template v-else>
            <p class="formula"><Katex expr="g_e=(x_u-x_v)^2,\quad\delta=\frac1{\max_f g_f},\quad a_e\leftarrow a_e+\delta g_e" /></p>
            <p class="explanation">辺 <Katex expr="e=\{u,v\}" /> では <Katex expr="b_e^\top xx^\top b_e=(x_u-x_v)^2" />．</p>
            <p class="explanation">行列 <Katex expr="X" /> を保持せず，辺ごとの <Katex expr="a_e" /> だけを <Katex expr="O(m)" /> で更新．</p>
          </template>
        </div>
      </Transition>
    </div>

    <div class="output" :class="{ focus: stage === 6, applied: stage >= 6 }">
      <Transition name="replace" mode="out-in">
        <div :key="outputKey">
          <template v-if="stage < 6">
            <p><strong>Packingの出力：</strong><Katex expr="\widehat X=X/\max_i\operatorname{Tr}(A_iX)" />．元の全制約を満たす．</p>
            <p class="explanation">終了：<Katex expr="\max_i\operatorname{Tr}(A_iX)\ge\eta^{-2}\log(2r)" />（<Katex expr="\eta=\varepsilon/4,\ 0<\varepsilon<1" />）</p>
          </template>
          <template v-else>
            <p><strong>ACの出力：</strong><Katex expr="\bar w=\frac{\sum_t\delta_t w_t}{\sum_t\delta_t}" />　各回の容量配分を，更新幅 <Katex expr="\delta_t" /> で平均．</p>
            <p class="explanation">終了：<Katex expr="\max_e a_e\ge\eta^{-2}\log(2m)" />．既存MWUをACへ適用した形．</p>
          </template>
        </div>
      </Transition>
    </div>

    <div v-if="isPresentation && !isPrintMode" class="animation-controls" @click.stop>
      <button type="button" @click="retreat" :disabled="stage === 0">戻る</button>
      <button type="button" class="primary" @click="advance">{{ stage === 0 ? 'ACへ当てはめる' : stage === last ? '次のスライド' : '次へ' }}</button>
      <button type="button" @click="move(0)">一般形へ</button>
      <span>{{ stage }} / {{ last }}　{{ captions[stage] }}</span>
    </div>
  </div>
</template>

<style scoped>
.sdp-ac-animation { height:414px; color:#263551; font-size:16px; line-height:1.35; }
.sdp-ac-animation p { margin:0 !important; line-height:1.35 !important; }
.sdp-ac-animation strong { color:#1c3177; font-weight:700; }
.problem { height:87px; box-sizing:border-box; border-bottom:2px solid #9fb2d2; padding:3px 6px 5px; }
.context-label { font-size:14px; }
.sdp-ac-animation .problem-formula { font-size:17.5px; margin:5px 0 !important; }
.method-row { display:grid; grid-template-columns:208px 1fr; gap:16px; align-items:center; padding:4px 6px; box-sizing:border-box; border-bottom:1px solid #dce4f0; }
.weights { height:78px; }
.matrix { height:62px; }
.direction { height:94px; }
.row-label { font-size:16px; }
.row-label p { padding-top:6px; font-size:14px; color:#52637d; }
.row-detail { min-width:0; }
.formula { font-size:18px; }
.sdp-ac-animation .explanation { font-size:13px; color:#52637d; margin-top:4px !important; }
.output { height:64px; padding:7px 6px 0; box-sizing:border-box; border-top:1px solid #9fb2d2; font-size:15px; }
.problem, .method-row, .output { transition:background-color .28s ease; }
.focus { background:#edf6f6; }
.applied .row-label strong, .applied .context-label strong { color:#087f8c; }
.replace-enter-active, .replace-leave-active { transition:opacity .18s ease, transform .18s ease; }
.replace-enter-from { opacity:0; transform:translateY(6px); }
.replace-leave-to { opacity:0; transform:translateY(-6px); }
.animation-controls { display:flex; align-items:center; gap:6px; height:29px; box-sizing:border-box; }
.animation-controls button { border:1px solid #a9b8d0; background:#fff; color:#35466a; border-radius:4px; padding:2px 9px; font-size:12px; line-height:1.5; cursor:pointer; }
.animation-controls .primary { background:#1c3177; border-color:#1c3177; color:#fff; }
.animation-controls button:disabled { opacity:.38; cursor:default; }
.animation-controls button:focus-visible { outline:3px solid #7f96c2; outline-offset:2px; }
.animation-controls span { font-size:12px; color:#52637d; margin-left:7px; }
@media (prefers-reduced-motion: reduce) { .replace-enter-active, .replace-leave-active, .problem, .method-row, .output { transition:none; } }
@media print { .animation-controls { display:none; } }
</style>
