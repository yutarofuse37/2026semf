<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'
import AcResponseTriangle from './AcResponseTriangle.vue'
import AlgorithmLink from './AlgorithmLink.vue'

const props = defineProps<{ kind: 'response' | 'mirror' }>()
const { $clicks, $nav, $page, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const interactive = computed(() => !isPrintMode.value && ['slide', 'presenter'].includes($renderContext.value))
const staged = computed(() => interactive.value || (isPrintMode.value && isPrintWithClicks.value))

const tasks = {
  response: [
    { text: 'この回の需要行列を作る', math: String.raw`(z_1,\ldots,z_{t-1})\ \longmapsto\ Y\in\mathbb R^{V\times[r]}`, refs: [] },
    { text: '鏡像降下法でフローを求める', math: String.raw`B\widehat F=Y,\qquad s=\sum_e\|\widehat F_e\|_2`, refs: [] },
    { text: '辺容量を Alg. 1 に返す', math: String.raw`z_{t,e}=\theta s\|\widehat F_e\|_2\qquad(e\in E)`, refs: [] },
  ],
  mirror: [
    { text: 'フローの候補を零にする', math: String.raw`F_1=0,\qquad \|F\|_{1,2}=\sum_e\|F_e\|_2`, refs: [] },
    { text: '残った需要を運ぶ費用を足す', math: String.raw`J(F_j)=\|F_j\|_{1,2}+\|R(Y-BF_j)\|_{1,2}`, refs: [{ to: 12, label: '写像の定義' }] },
    { text: '次の候補を選ぶ', math: String.raw`F_j\;\xrightarrow{\;g_j\in\partial J(F_j)\;}\;F_{j+1}\quad(j=1,\ldots,N)`, refs: [{ to: 14, label: '目的関数' }, { to: 15, label: '更新式' }] },
    { text: '候補の平均を補正して返す', math: String.raw`\bar F=N^{-1}\sum_{j=1}^N F_j,\quad \widehat F=\bar F+R(Y-B\bar F)`, refs: [{ to: 16, label: '輸送費用の保証' }] },
  ],
}
const stage = computed(() => Math.min(tasks[props.kind].length - 1, Math.max(0, Number($clicks.value) || 0)))

function selectStep(index: number) {
  if (interactive.value) $nav.value.go($page.value, index)
}
</script>

<template>
  <section class="response-algorithm" :data-kind="kind" :data-stage="staged ? stage : undefined">
    <div class="io" v-if="kind === 'response'">
      <div><strong>入力</strong><span>過去の辺容量 <Katex expr="(z_1,\ldots,z_{t-1})" /> と <Katex expr="0&lt;\theta&lt;1" /></span></div>
    </div>
    <div class="io" v-else>
      <div><strong>入力</strong><span>頂点ごとの需要 <Katex expr="Y\in\mathbb R^{V\times[r]}" />（行は頂点，列は成分）．</span></div>
      <div><strong>出力</strong><span>各成分の需要を満たすフロー <Katex expr="\widehat F\in\mathbb R^{E\times[r]}" />（<Katex expr="B\widehat F=Y" />）．</span></div>
    </div>
    <div class="explanation">
      <div class="algorithm-list" role="group" :aria-label="kind === 'response' ? 'Alg. 2 の手順' : '鏡像降下法の手順'">
        <div v-for="(task, i) in tasks[props.kind]" :key="task.text" class="step-line">
          <component :is="interactive ? 'button' : 'div'" class="algorithm-row" :type="interactive ? 'button' : undefined"
            :aria-current="staged && stage === i ? 'step' : undefined"
            @click.stop="selectStep(i)" @keydown.right.stop.prevent="$nav.next()" @keydown.left.stop.prevent="$nav.prev()">
            <strong>{{ task.text }}</strong>
            <Katex :expr="task.math" />
          </component>
          <span v-if="task.refs.length" class="step-links">
            <AlgorithmLink v-for="ref in task.refs" :key="ref.to" :to="ref.to">{{ ref.label }}</AlgorithmLink>
          </span>
        </div>
      </div>
      <AcResponseTriangle v-if="kind === 'mirror'" kind="mirror" :stage="3" :print="!staged" />
    </div>
    <p v-if="kind === 'mirror'" class="takeaway">
      <strong>輸送費用の保証</strong>　<Katex expr="\sum_e\|\widehat F_e\|_2\le (1+\theta)\min_{BH=Y}\sum_e\|H_e\|_2" />
    </p>
  </section>
</template>

<style scoped>
.response-algorithm { color:#20344b; }
.io { margin:1px 0 10px; font-size:23px; line-height:1.28; }
.io > div { display:flex; gap:14px; align-items:baseline; margin:3px 0; }
.io strong,.takeaway strong { color:#244766; }
.io strong { flex:none; }
.explanation { display:grid; grid-template-columns:minmax(0,1.53fr) minmax(0,1fr); gap:20px; align-items:start; }
.algorithm-list { border-top:1px solid #acbece; }
.step-line { display:grid; grid-template-columns:minmax(0,1fr) auto; }
.algorithm-row { grid-area:1 / 1 / 2 / -1; display:grid; grid-template-columns:subgrid; align-content:center; row-gap:4px; min-height:66px; padding:5px 9px 6px 12px; box-sizing:border-box; background:transparent; color:inherit; border:0; border-bottom:1px solid #d3dee8; border-left:3px solid transparent; font:inherit; text-align:left; }
.algorithm-row strong { grid-column:1; color:#244766; font-size:23px; line-height:1.24; font-weight:600; }
.algorithm-row > .kx { grid-column:1 / -1; font-size:23px; line-height:1.24; }
.step-links { grid-area:1 / 2; z-index:1; align-self:start; display:flex; gap:9px; margin:8px 9px 0 6px; font-size:17px; line-height:1.25; white-space:nowrap; }
.algorithm-row[aria-current="step"] { background:#edf3fa; border-left-color:#32649b; }
button.algorithm-row { cursor:pointer; }
.response-algorithm[data-kind="response"] button.algorithm-row:hover { background:#f0f4f9; }
button.algorithm-row:focus-visible { outline:2px solid #295c95; outline-offset:-2px; }
.response-algorithm p.takeaway { margin:8px 0 0 !important; line-height:1.35 !important; font-size:20px; }
.response-algorithm[data-kind="response"] .io { margin:10px 0 18px; font-size:25px; }
.response-algorithm[data-kind="response"] .explanation { display:block; }
.response-algorithm[data-kind="response"] .algorithm-row {
  grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);
  align-items:center;
  min-height:78px;
  column-gap:22px;
  padding:12px 18px;
}
.response-algorithm[data-kind="response"] .algorithm-row strong { font-size:26px; }
.response-algorithm[data-kind="response"] .algorithm-row > .kx { grid-column:2; font-size:27px; }
</style>
