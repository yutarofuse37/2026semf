<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import AcGameTriangle from './AcGameTriangle.vue'
import Katex from './Katex.vue'

defineProps<{ mode: 'example' | 'expectation' }>()

const { $clicks, $frontmatter, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const summary = computed(() => isPrintMode.value ? !isPrintWithClicks.value : !['slide', 'presenter'].includes($renderContext.value))
const last = computed(() => Number($frontmatter.clicks))
const stage = computed(() => summary.value ? last.value : Math.min(last.value, Math.max(0, Number($clicks.value) || 0)))

const pureChoice = { name: 'x^{(1)}', weight: 3, values: [1, 1, -2], radicand: 6 }
const mixedChoices = [
  pureChoice,
  { name: 'x^{(2)}', weight: 1, values: [0, 1, -1], radicand: 2 },
]
const totalWeight = mixedChoices.reduce((sum, choice) => sum + choice.weight, 0)
const purePayoffs = ['0', '\\tfrac{3}{2}', '\\tfrac{3}{2}']
</script>

<template>
  <section class="distribution" :class="mode" :data-stage="stage">
    <template v-if="mode === 'example'">
      <div v-if="stage >= 1" class="example-round">
        <div class="example-strategies">
          <figure class="edge-choice">
            <figcaption><strong>最大化側</strong>　辺の選択確率 <Katex expr="w_e" /></figcaption>
            <AcGameTriangle show-edge-probabilities />
          </figure>
          <figure v-if="stage >= 2" class="pure-choice">
            <figcaption><strong>最小化側の純粋戦略</strong>　<Katex expr="x=x^{(1)}" /></figcaption>
            <AcGameTriangle :choice="pureChoice" :edge-payoffs="purePayoffs" />
          </figure>
        </div>
        <div v-if="stage >= 3" class="average">
          <strong>辺の選択に関する期待利得</strong>
          <Katex expr="\mathbb E_e[(x_u-x_v)^2]=\tfrac14\cdot 0 + \tfrac14\cdot\tfrac32+\tfrac12\cdot\tfrac32=\tfrac98" />
        </div>
      </div>
    </template>

    <template v-else>
      <div class="strategy-example">
        <figure class="edge-choice">
          <figcaption><strong>最大化側</strong>　辺の選択確率 <Katex expr="w_e" /></figcaption>
          <AcGameTriangle show-edge-probabilities />
        </figure>
        <div class="vertex-strategy">
          <p><strong>最小化側の混合戦略</strong>　<Katex expr="x^{(i)}" /> を確率 <Katex expr="p_i" /> で選ぶ．</p>
          <div class="mixed-choices">
            <figure v-for="(choice, i) in mixedChoices" :key="choice.name" class="mixed-choice">
              <figcaption>
                <Katex :expr="choice.name" />
                <Katex :expr="'p_' + (i + 1) + '=\\tfrac{' + choice.weight + '}{' + totalWeight + '}'" />
              </figcaption>
              <div class="probability-track" aria-hidden="true">
                <div :style="{ width: 100 * choice.weight / totalWeight + '%' }" />
              </div>
              <AcGameTriangle :choice="choice" />
            </figure>
          </div>
          <Katex display expr="X=\sum\nolimits_i p_i\,x^{(i)}(x^{(i)})^\top=\mathbb E[xx^\top],\quad X_{uv}=\mathbb E[x_u x_v]" />
          <Katex display expr="d_{uv}=\mathbb E_x[(x_u-x_v)^2]=X_{uu}-2X_{uv}+X_{vv}" />
        </div>
      </div>

      <div class="game-value">
        <Katex display expr="\mathcal X:=\Bigl\{\mathbb E[xx^\top]\;\Bigm|\;\Pr\!\bigl[x\in\mathbb R^V,\;\sum\nolimits_{v\in V} x_v=0,\;\sum\nolimits_{v\in V} x_v^2=1\bigr]=1\Bigr\}" />
        <p>独立に選んだ <Katex expr="e,x" /> の<strong>期待利得</strong>は <Katex expr="\mathbb E_{e,x}[(x_u-x_v)^2]=\sum\nolimits_{e=\{u,v\}\in E}w_e\,d_{uv}=\operatorname{tr}(XL(w))" /> である．</p>
        <Katex display expr="\mathsf{OPT}_{\rm AC}=\textcolor{#915021}{\max_{w\in\Delta_E}}\,\textcolor{#355d82}{\min_{X\in\mathcal X}}\operatorname{tr}(XL(w))=\textcolor{#355d82}{\min_{X\in\mathcal X}}\,\textcolor{#915021}{\max_{w\in\Delta_E}}\operatorname{tr}(XL(w))." />
      </div>
    </template>
  </section>
</template>

<style scoped>
.distribution { color:#203650; font-size:22px; line-height:1.3; }
.distribution p,.distribution figure { margin:0; }
.example-round { margin-top:5px; }
.example-strategies { display:grid; grid-template-columns:1fr 1fr; gap:20px; align-items:start; }
.edge-choice,.pure-choice { padding:3px 9px; text-align:center; font-size:20px; }
.edge-choice { background:#fcf4ea; border-left:3px solid #915021; }
.edge-choice strong { color:#915021; }
.pure-choice,.vertex-strategy { background:#eff5fa; border-left:3px solid #355d82; }
.pure-choice strong,.vertex-strategy strong { color:#355d82; }
.example-strategies .game-triangle { height:134px; }
.probability-track { height:6px; background:#dce9f5; border-radius:2px; overflow:hidden; }
.probability-track > div { height:100%; background:#355d82; }
.distribution .average { display:flex; align-items:center; gap:20px; margin-top:6px; padding:5px 11px; background:#edf4fa; border-left:3px solid #375788; font-size:21px; }
.average > .kx { font-size:31px; }

.strategy-example { display:grid; grid-template-columns:1fr 1.78fr; align-items:start; gap:17px; margin:6px 0 5px; }
.strategy-example .edge-choice .game-triangle { height:119px; }
.vertex-strategy { min-width:0; padding:4px 10px; font-size:20px; }
.mixed-choices { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:3px 0; }
.mixed-choice { border:1px solid #b8c7d4; background:#fff; text-align:center; padding:2px 4px 0; }
.mixed-choice figcaption { display:flex; justify-content:center; align-items:center; gap:16px; color:#355d82; font-size:19px; }
.mixed-choice .probability-track { max-width:136px; margin:2px auto; }
.mixed-choice .game-triangle { height:69px; }
.strategy-example .vertex-strategy :deep(.katex-display) { margin:3px 0 !important; font-size:20px; }
.distribution .game-value { margin-top:5px; }
.game-value > p { font-size:20px; }
.distribution .game-value :deep(.katex-display) { margin:3px 0 !important; font-size:25px; }
.game-conclusion { display:flex; justify-content:space-between; align-items:baseline; gap:10px; }
</style>
