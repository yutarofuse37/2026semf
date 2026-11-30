<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'
import AcRatioCutGraph from './AcRatioCutGraph.vue'

defineProps<{ stage: 1 | 2 | 3 | 4 }>()
const { $clicks, $frontmatter, $renderContext, $nav } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const last = computed(() => Number($frontmatter.clicks))
const presenting = computed(() => !isPrintMode.value && ['slide', 'presenter'].includes($renderContext.value))
const step = computed(() => presenting.value || (isPrintMode.value && isPrintWithClicks.value)
  ? Math.min(last.value, Math.max(0, $clicks.value))
  : last.value)
const generalCut = computed(() => step.value >= 4)
</script>

<template>
  <div class="ac-ratio-lesson" :class="'stage-' + stage" :data-step="step">
    <template v-if="stage === 1">
      <p><strong>定義3．</strong> 頂点集合を空でない二組 <Katex expr="S,T" /> に分け，<Katex expr="p=|S|,\ q=|T|" /> とする．<br>
        二組を結ぶ辺を <strong>カット辺</strong> と呼び，容量の和を <Katex expr="C" /> とする． <span class="cite-cf"><a href="https://snap.stanford.edu/class/cs224w-readings/hagen91spectral.pdf#page=2" target="_blank" rel="noopener">[Hagen, Kahng 1992]</a> </span></p>
      <Katex class="main-equation" expr="\operatorname{RatioCut}(S,T)=\frac{C}{p}+\frac{C}{q}=\left(\frac1p+\frac1q\right)C" display />
      <div class="comparison">
        <figure>
          <Katex expr="p=3,\quad q=3" display />
          <div class="graph"><AcRatioCutGraph partition="balanced" :emphasis="step >= 1 ? 'cut' : 'groups'" /></div>
          <div v-if="step >= 1" class="result reveal">
            <Katex expr="C=3\cdot\frac{1}{8}=\frac{3}{8}" />
            <Katex expr="\operatorname{RatioCut}=\left(\frac{1}{3}+\frac{1}{3}\right)\cdot\frac{3}{8}=\frac{1}{4}" />
          </div>
        </figure>
        <figure>
          <Katex expr="p=2,\quad q=4" display />
          <div class="graph"><AcRatioCutGraph partition="unbalanced" :emphasis="step >= 2 ? 'cut' : 'groups'" /></div>
          <div v-if="step >= 2" class="result reveal">
            <Katex expr="C=3\cdot\frac{1}{8}=\frac{3}{8}" />
            <Katex expr="\operatorname{RatioCut}=\left(\frac{1}{2}+\frac{1}{4}\right)\cdot\frac{3}{8}=\frac{9}{32}" />
          </div>
        </figure>
      </div>
      <p class="caption">各辺の容量は <Katex expr="1/8" /> </p>
      <div v-if="step >= 3" class="takeaway reveal">
        <p>カット容量は等しく，RatioCut は <Katex expr="\frac14<\frac{9}{32}" /> より左の分割のほうが小さい．</p>
      </div>
    </template>

    <template v-else-if="stage === 2">
      <p>同じ組の頂点に同じ値を割り当て，二分割をベクトル <Katex expr="y" /> で表す． <span class="cite-cf"><a href="https://snap.stanford.edu/class/cs224w-readings/hagen91spectral.pdf#page=3" target="_blank" rel="noopener">[Hagen, Kahng 1992]</a></span></p>
      <div class="figure-and-math">
        <figure>
          <div class="graph"><AcRatioCutGraph partition="unbalanced" :labels="generalCut ? 'binary' : 'binary-example'"
            :emphasis="step >= 2 ? 'cut' : 'groups'" :differences="step >= 2 ? true : step === 1 ? 'inside' : false" /></div>
          <figcaption :key="generalCut ? 'parameters' : 'numbers'" :class="{ reveal: generalCut }">
            橙は <Katex expr="S" /> の<Katex :expr="generalCut ? 'p' : '2'" />頂点，青は <Katex expr="T" /> の<Katex :expr="generalCut ? 'q' : '4'" />頂点．
          </figcaption>
        </figure>
        <div class="working" :key="generalCut ? 'parameters' : 'numbers'" :class="{ reveal: generalCut }">
          <Katex v-if="generalCut" expr="y_v=\begin{cases}-q & (v\in S),\\ +p & (v\in T)\end{cases}" display />
          <Katex v-else expr="y_v=\begin{cases}-4 & (v\in S),\\ +2 & (v\in T)\end{cases}" display />
          <div v-if="step >= 1" class="reveal">
            <p>このとき，成分の和はゼロになる．</p>
            <Katex v-if="generalCut" expr="\sum_v y_v=p\cdot(-q)+q\cdot p=0" display />
            <Katex v-else expr="\sum_v y_v=2\cdot(-4)+4\cdot2=0" display />
          </div>
          <p v-if="step >= 2" class="reveal">端点の値の差の絶対値は，両端が同じ組なら <Katex expr="0" />，カット辺なら <Katex :expr="generalCut ? 'p+q' : '6'" /> となる．</p>
        </div>
      </div>
      <div v-if="step >= 3" class="calculation reveal" :key="generalCut ? 'parameters' : 'numbers'">
        <p>分子にはカット辺だけが寄与するので，この二値ベクトルの Rayleigh 商は二分割の RatioCut に等しい．</p>
        <Katex v-if="generalCut" expr="\frac{\sum_{e=\{u,v\}\in E}w_e(y_u-y_v)^2}{\sum_v y_v^2}=\frac{C(p+q)^2}{pq^2+qp^2}=\left(\frac1p+\frac1q\right)C" display />
        <Katex v-else expr="\frac{\sum_{e=\{u,v\}\in E}w_e(y_u-y_v)^2}{\sum_v y_v^2}=\frac{(3/8)\cdot6^2}{2\cdot(-4)^2+4\cdot2^2}=\frac{9}{32}" display />
      </div>
    </template>

    <template v-else-if="stage === 3">
      <div class="figure-and-math">
        <figure>
          <div class="graph"><AcRatioCutGraph signed-example :partition="step ? 'none' : 'unbalanced'" :labels="step ? 'real' : 'binary'" emphasis="groups" /></div>
          <figcaption class="sign-legend"><span>橙　負</span><span>灰　零</span><span>青　正</span></figcaption>
        </figure>
        <div class="working">
          <p v-if="!step"><strong>二分割の値</strong></p>
          <p v-else><strong>実数値に広げた例</strong></p>
          <Katex v-if="!step" expr="y_v\in\{-4,+2\}" display />
          <Katex v-else expr="y\in\mathbb R^V,\qquad y\ne0" display />
          <p>成分の和は <Katex expr="\sum_v y_v=0" />．</p>
        </div>
      </div>
      <div v-if="step >= 2" class="calculation reveal">
        <p>成分の和が <Katex expr="0" /> の非零ベクトルで Rayleigh 商を最小化する． <span class="cite-cf"><a href="https://dml.cz/handle/10338.dmlcz/101168" target="_blank" rel="noopener">[Fiedler 1973]</a></span></p>
        <Katex expr="\lambda_2(L(w))=\min_{\substack{\sum_{v\in V} y_v=0\\y\ne0}}\frac{y^\top L(w)y}{y^\top y}=\min_{\substack{\sum_{v\in V} x_v=0\\\sum_{v\in V} x_v^2=1}}x^\top L(w)x" display />
      </div>
      <div v-if="step >= 3" class="takeaway fiedler reveal">
        <p><strong>定義4．</strong> 右端の最小値を達成する <Katex expr="x" /> を <b>Fiedler ベクトル</b>と呼ぶ．</p>
        <Katex expr="L(w)x=\lambda_2(L(w))x" display />
      </div>
    </template>

    <template v-else>
      <p>任意の二分割で，カット辺の容量の和を <Katex expr="C" /> とする．</p>
      <div class="figure-and-math">
        <figure>
          <div class="graph"><AcRatioCutGraph partition="unbalanced" labels="binary"
            :emphasis="step >= 3 ? 'removed' : step >= 1 ? 'cut' : 'groups'" /></div>
          <figcaption v-if="step < 3">この二分割を表す二値ベクトル <Katex expr="y" /></figcaption>
          <figcaption v-else>カット辺を除くと，二組は切り離される．</figcaption>
        </figure>
        <div class="working">
          <p>二分割の RatioCut</p>
          <Katex expr="\operatorname{RatioCut}(S,T)=\left(\frac1p+\frac1q\right)C" display />
          <p v-if="step >= 1" class="reveal">図の <Katex expr="y" /> は <Katex expr="\sum_v y_v=0,\ y\ne0" /> を満たす．<br>AC は条件を満たす全ベクトルの<br>Rayleigh 商の最小値である．<br><span class="cite-cf"><a href="https://snap.stanford.edu/class/cs224w-readings/hagen91spectral.pdf#page=3" target="_blank" rel="noopener">[Hagen, Kahng 1992]</a></span></p>
          <p v-if="step >= 2" class="reveal">両組が空でないので<br>
            <Katex expr="1/p+1/q\le2" /> が成り立つ．</p>
        </div>
      </div>
      <div v-if="step >= 1" class="inequality">
        <Katex class="reveal" expr="\lambda_2(L(w))\le\frac{y^\top L(w)y}{y^\top y}=\operatorname{RatioCut}(S,T)" />
        <Katex v-if="step >= 2" class="reveal" expr="\le 2C" />
      </div>
      <div v-if="step >= 3" class="calculation cut-guarantee reveal">
        <Katex expr="C\ge\frac{\lambda_2(L(w))}{2}" display />
        <p>この下界は，どの二分割のカット容量にも成り立つ．</p>
      </div>
    </template>

    <nav v-if="presenting" class="step-nav" aria-label="説明の段階">
      <button type="button" aria-label="前の段階へ" @click.stop="$nav.prev()">‹</button>
      <span aria-live="polite">{{ step + 1 }} / {{ last + 1 }}</span>
      <button type="button" :aria-label="step === last ? '次のスライドへ' : '次の段階へ'" @click.stop="$nav.next()">›</button>
    </nav>
  </div>
</template>

<style scoped>
.ac-ratio-lesson { margin-top:8px; color:#252a37; font-size:24px; line-height:1.34; }
.ac-ratio-lesson p, .ac-ratio-lesson figure { margin:0; }
.ac-ratio-lesson strong { color:#1c3177; }
.ac-ratio-lesson :deep(.katex-display) { margin:0 !important; }
.main-equation, .working .kx:has(.katex-display), .takeaway > .kx, .calculation > .kx { display:block; }
.ac-ratio-lesson .main-equation { margin:6px 0 10px; text-align:center; font-size:28px; }
.comparison { display:grid; grid-template-columns:1fr 1fr; gap:24px; }
.comparison figure { min-width:0; text-align:center; min-height:178px; }
.comparison figure + figure { border-left:1px solid #d6deeb; padding-left:18px; }
.comparison .graph { height:112px; margin:4px 0; }
.result { display:flex; justify-content:center; align-items:baseline; gap:12px; color:#1c3177; font-size:21px; }
.caption, .ac-ratio-lesson figcaption { text-align:center; color:#495569; font-size:20px; }
.ac-ratio-lesson .caption { margin-top:5px; }
.figure-and-math { display:grid; grid-template-columns:1.05fr 1fr; align-items:center; gap:24px; min-height:175px; margin:8px 0; }
.figure-and-math figure, .working { min-width:0; }
.figure-and-math .graph { height:153px; margin:0 3px 4px; }
.working { border-left:2px solid #d8e0ed; padding-left:14px; font-size:22px; }
.working :deep(.katex-display) { padding:4px 0; }
.working > p + p, .working > div { margin-top:8px; }
.ac-ratio-lesson .takeaway { margin-top:9px; padding:8px 14px; background:#f1f5fb; border-left:3px solid #375788; font-size:23px; }
.takeaway > .kx, .calculation > .kx { margin-top:5px; font-size:25px; }
.calculation { margin-top:10px; font-size:23px; }
.stage-3 .figure-and-math { min-height:176px; margin:6px 0 12px; }
.stage-3 .graph { height:158px; }
.stage-3 .working { font-size:24px; line-height:1.42; }
.stage-3 .calculation > .kx, .stage-3 .fiedler > .kx { font-size:27px; }
.stage-3 .sign-legend { display:flex; justify-content:center; gap:24px; margin-top:5px; font-size:19px; font-weight:600; }
.sign-legend span:nth-child(1) { color:#8b471b; }
.sign-legend span:nth-child(2) { color:#4f5966; }
.sign-legend span:nth-child(3) { color:#315b88; }
.ac-ratio-lesson .fiedler { padding:7px 12px; margin-top:8px; }
.fiedler > .kx { font-size:23px; margin-top:3px; }
.inequality { display:flex; align-items:baseline; justify-content:center; gap:.16em; border-top:1px solid #d6deeb; padding-top:8px; color:#1c3177; font-size:28px; }
.cut-guarantee { display:flex; align-items:center; gap:22px; }
.cut-guarantee > .kx { flex-shrink:0; margin-top:0; font-size:27px; }
.step-nav { position:absolute; right:55px; bottom:39px; display:flex; align-items:center; gap:7px; height:25px; color:#465975; background:white; font-size:14px; font-variant-numeric:tabular-nums; }
.step-nav button { border:1px solid #cfdaea; border-radius:4px; width:28px; height:25px; color:#26416d; font:20px/20px system-ui,sans-serif; cursor:pointer; }
.step-nav button:hover, .step-nav button:focus-visible { background:#eaf0fa; }
@media (prefers-reduced-motion:no-preference) {
  .reveal { animation:appear .32s ease-out both; }
  @keyframes appear { from { opacity:0; transform:translateY(4px); } to { opacity:1; transform:translateY(0); } }
}
@media print {
  .step-nav { display:none; }
  .reveal { animation:none; }
}
</style>
