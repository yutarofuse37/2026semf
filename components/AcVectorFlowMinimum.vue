<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import AcCapacityFromFlow from './AcCapacityFromFlow.vue'
import Katex from './Katex.vue'

const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const stage = computed(() => {
  const summary = isPrintMode.value ? !isPrintWithClicks.value : !['slide', 'presenter'].includes($renderContext.value)
  return summary ? 4 : Math.min(4, Math.max(0, Number($clicks.value) || 0))
})
const flowHeadings = [
  '各辺のフロー',
  '頂点3へ直接送る',
  '閉路に沿って加える',
  'もう一周分を加える',
  '最小費用のフロー',
]
</script>

<template>
  <section class="vector-minimum" :data-stage="stage">
    <div class="graphs">
      <div><strong>三角形の例　頂点の需要</strong><AcCapacityFromFlow kind="demands" /></div>
      <div>
        <div class="graph-heading">
          <strong>{{ flowHeadings[stage] }}</strong>
          <Katex v-if="stage === 4" expr="s(H)=0.7\sqrt2" />
        </div>
        <AcCapacityFromFlow kind="vector-flow" :stage="stage" />
      </div>
    </div>

    <div class="detail">
      <p v-if="stage === 0">
        頂点1では <Katex expr="H_{12}+H_{13}=a_1" /> を課す．各頂点の需要を保ち，輸送費用 <Katex expr="s(H)=\sum_e\|H_e\|_2" /> を減らす．
      </p>
      <p v-else-if="stage === 1">
        頂点1と2から頂点3に直接送ると，輸送費用は <Katex expr="2\sqrt{0.38}\approx1.233" /> になる．
      </p>
      <p v-else-if="stage === 2">
        閉路 <Katex expr="1\to2\to3\to1" /> に沿って <Katex expr="(0.15,-0.15,0)" /> を加える．需要を保ち，費用は約 <b>1.072</b> に下がる．
      </p>
      <p v-else-if="stage === 3">
        同じベクトルをもう一周加えると，輸送費用は <Katex expr="(0.3+0.2+0.2)\sqrt2\approx0.990" /> になる．
      </p>
      <p v-else>
        容量をフローのノルムに比例させる．目標が同じなら，総容量は <Katex expr="s(H)^2" /> に比例する．
      </p>
    </div>

    <div v-if="stage === 4" class="capacity-example">
      <strong>総容量（目標 <Katex expr="\beta=\tfrac12" />）</strong>
      <Katex expr="\underbrace{1.52}_{\text{頂点3へ直接送る}}\quad\longrightarrow\quad\underbrace{0.42+0.28+0.28=0.98}_{\text{右図のフロー}}" />
    </div>
  </section>
</template>

<style scoped>
.vector-minimum { color:#203650; font-size:22px; line-height:1.25; }
.graphs { display:grid; grid-template-columns:1fr 1fr; gap:18px; margin:5px 0; }
.graphs > div { display:grid; justify-items:center; gap:2px; min-width:0; }
.graphs > div + div { border-left:2px solid #d6e0e8; }
.graphs strong { font-size:22px; color:#274a67; }
.graph-heading { display:flex; align-items:baseline; gap:14px; }
.graphs :deep(.vector-diagram) { max-width:348px; }
.detail { border-left:3px solid #67859e; background:#f2f6fa; padding:4px 12px; }
.detail p { font-size:21px; line-height:1.25 !important; margin:0 !important; }
.capacity-example { display:flex; align-items:center; gap:19px; justify-content:center; margin:8px 0 0; font-size:23px; color:#294b66; }
.capacity-example strong { white-space:nowrap; }
</style>
