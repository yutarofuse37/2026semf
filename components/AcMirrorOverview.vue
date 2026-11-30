<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'

const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const stage = computed(() => {
  const showAll = isPrintMode.value ? !isPrintWithClicks.value : !['slide', 'presenter'].includes($renderContext.value)
  return showAll ? null : Math.min(2, Math.max(0, Number($clicks.value) || 0))
})
</script>

<template>
  <section class="mirror-overview" :data-stage="stage">
    <div class="goal">
      <div>需要 <Katex expr="Y\in\mathbb R^{V\times[r]}" /> を満たすフローのうち，輸送費用が小さいものを求める．</div>
      <div class="goal-math"><Katex expr="\tau(Y)=\min_{BF=Y}\|F\|_{1,2},\qquad \|F\|_{1,2}=\sum_{e\in E}\|F_e\|_2" /></div>
    </div>
    <ol class="phases">
      <li :aria-current="stage === 0 ? 'step' : undefined">
        <strong>準備</strong>
        <div>
          <div>初期値を <Katex expr="F_1=0" /> とする．残った需要を運ぶ写像 <Katex expr="R" /> を用意する．</div>
        </div>
      </li>
      <li :aria-current="stage === 1 ? 'step' : undefined">
        <strong>反復<small><Katex expr="j=1,\ldots,N" /></small></strong>
        <div>
          <div>鏡像降下法で最小化する目的関数 <Katex expr="J" /> を次で定める．</div>
          <div class="equation"><Katex expr="J(F):=\underbrace{\|F\|_{1,2}}_{\text{候補 }F\text{ の輸送費用}}+\underbrace{\|R(Y-BF)\|_{1,2}}_{\text{残った需要を }R\text{ で運ぶ費用}}" /></div>
          <div>候補 <Katex expr="F_j" /> での <Katex expr="J" /> の劣勾配を使い，次の候補 <Katex expr="F_{j+1}" /> を選ぶ．</div>
        </div>
      </li>
      <li :aria-current="stage === 2 ? 'step' : undefined">
        <strong>反復後</strong>
        <div>
          <div>候補を平均し，残った需要を運ぶフローを一度だけ加える．</div>
          <div class="equation"><Katex expr="\bar F=\tfrac1N\sum_{j=1}^N F_j,\qquad \widehat F=\bar F+R(Y-B\bar F)" /></div>
        </div>
      </li>
    </ol>
    <div class="output">
      <strong>出力の保証</strong>
      <Katex expr="B\widehat F=Y,\quad \|\widehat F\|_{1,2}\le(1+\theta)\,\tau(Y)\quad (0<\theta<1)" />
    </div>
  </section>
</template>

<style scoped>
.mirror-overview { color:#20374b; font-size:22px; line-height:1.33; }
.goal { display:grid; gap:3px; }
.goal-math { color:#243e56; font-size:25px; }
.phases { display:grid; padding:0; margin:9px 0 6px; list-style:none; border-block:1px solid #c1ced9; }
.phases li { display:grid; grid-template-columns:108px 1fr; gap:16px; align-items:center; margin:0; padding:7px 12px; border-left:4px solid transparent; }
.phases li + li { border-top:1px solid #d1dce4; }
.phases li[aria-current="step"] { background:#eaf2f8; border-left-color:#365f88; }
.phases strong { color:#224d74; font-size:25px; font-weight:650; }
.phases small { display:block; margin-top:3px; font-size:17px; font-weight:500; }
.equation { margin:3px 0; font-size:25px; color:#152e48; }
.output { display:flex; gap:18px; align-items:baseline; font-size:23px; }
</style>
