<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import Katex from './Katex.vue'

const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode, isPrintWithClicks } = useNav()
const stage = computed(() => {
  const staged = isPrintMode.value ? isPrintWithClicks.value : ['slide', 'presenter'].includes($renderContext.value)
  return staged ? Math.min(2, Math.max(0, Number($clicks.value) || 0)) : 2
})
</script>

<template>
  <figure class="solver-choice" :data-stage="stage">
    <div class="plot-title"><strong>4試行の例</strong><span><i class="dot" />候補 <Katex expr="x" /></span></div>
    <div class="level-key">楕円は <Katex expr="\tfrac12 x^\top Qx-b^\top x" /> の等高線である．</div>
    <svg viewBox="0 0 330 179" role="img" aria-label="中央の交点が真の解．楕円は二次関数の等高線．4つの候補のうち最も内側にある候補を選ぶ．">
      <g transform="translate(163 90) rotate(-16)">
        <g class="levels">
          <ellipse rx="139" ry="70.89" />
          <ellipse rx="110" ry="56.10" />
          <ellipse class="tolerance" rx="82" ry="41.82" />
          <ellipse rx="45" ry="22.95" />
        </g>
        <g class="points">
          <circle cx="-49" cy="21" r="4.8" />
          <circle cx="108" cy="3.5" r="4.8" />
          <circle cx="-84" cy="-44" r="4.8" />
          <circle cx="36" cy="-13.77" r="4.8" />
        </g>
        <circle class="picked" cx="36" cy="-13.77" r="8.5" />
      </g>
      <path class="center" d="M159 86L167 94 M167 86L159 94" />
      <foreignObject x="145" y="94" width="48" height="30"><div class="point-label"><Katex expr="x^\star" /></div></foreignObject>
      <g class="picked">
        <path class="leader" d="M200 62 L224 32 H236" />
        <foreignObject x="237" y="18" width="39" height="33"><div class="point-label selected"><Katex expr="\widehat x" /></div></foreignObject>
      </g>
    </svg>
    <figcaption><span class="swatch" />精度を満たす範囲</figcaption>
    <Katex class="criterion" expr="\|x-x^\star\|_Q\le\nu\|x^\star\|_Q" />
  </figure>
</template>

<style scoped>
.solver-choice { margin:0; padding:6px 8px 8px; border-top:2px solid #6888a5; text-align:center; color:#20364b; font-size:19px; line-height:1.28; }
.plot-title strong { color:#234969; font-size:20px; font-weight:650; }
.plot-title { display:flex; justify-content:space-between; align-items:baseline; text-align:left; }
.plot-title span { font-size:15px; }
.level-key { margin-top:2px; font-size:16px; text-align:left; }
.dot { display:inline-block; width:9px; height:9px; margin-right:6px; border-radius:50%; background:#274b69; }
svg { display:block; width:100%; max-height:178px; margin-top:3px; }
.levels ellipse { fill:none; stroke:#b6c3cf; stroke-width:1.3; }
.levels .tolerance { fill:#dfeaF5; stroke:#5d84a8; stroke-width:1.6; }
.points circle { fill:#274b69; stroke:white; stroke-width:1.4; }
.center { stroke:#20374b; stroke-width:2; }
.picked { opacity:1; transition:opacity .25s ease; }
circle.picked,.leader { fill:none; stroke:#a65417; stroke-width:2.2; }
.leader { stroke-width:1.5; }
.point-label { color:#20374b; font-size:19px; line-height:1.2; text-align:left; }
.selected { display:inline-block; padding:0 2px; color:#8b4513; background:white; }
.solver-choice[data-stage="0"] .picked { opacity:0; }
.solver-choice[data-stage="2"] .tolerance { stroke-width:2.5; }
figcaption { display:flex; gap:7px; align-items:center; justify-content:center; font-size:15px; }
.swatch { width:15px; height:10px; border:1px solid #5d84a8; background:#dfeaF5; }
.criterion { display:block; font-size:19px; }
@media (prefers-reduced-motion: reduce) { .picked { transition:none; } }
</style>
