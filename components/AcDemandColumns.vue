<script setup lang="ts">
import Katex from './Katex.vue'
</script>

<template>
  <figure class="demand-columns" aria-label="ガウス行列の各列で行列指数を多項式近似し，全列を合わせて正規化する">
    <div class="matrix-stage">
      <strong>ガウス行列 <Katex expr="\Omega" /></strong>
      <div class="columns-icon" aria-hidden="true"><i /><i /><span>⋯</span><i /></div>
      <span><Katex expr="r" /> 列</span>
    </div>
    <span class="flow-arrow" aria-hidden="true">→</span>
    <div class="operation">
      <div><strong>各列で多項式近似</strong> <span class="cite-cf"><a href="https://doi.org/10.1145/2837020" target="_blank" rel="noopener">[Arora, Kale 2016，補題7.4]</a></span></div>
      <Katex class="main-formula" expr="\widehat Z\approx e^{-\eta S_{t-1}/2}P\Omega" />
      <div class="solve-line">線形方程式 <Katex expr="Qx=b,\ Q=I+L(z_s)\ (s<t)" /></div>
    </div>
    <span class="flow-arrow" aria-hidden="true">→</span>
    <div class="normalization">
      <strong>行列全体を正規化</strong>
      <Katex class="main-formula" expr="Y=\dfrac{\widehat Z}{\|\widehat Z\|_{\mathrm F}}" />
    </div>
  </figure>
</template>

<style scoped>
.demand-columns { display:grid; grid-template-columns:minmax(105px,0.65fr) 25px minmax(260px,1.65fr) 25px minmax(190px,1fr); align-items:center; column-gap:8px; row-gap:4px; margin:12px 0 0; color:#20374f; text-align:center; font-size:17px; line-height:1.22; }
.matrix-stage,.operation,.normalization { display:grid; justify-items:center; align-content:center; row-gap:4px; }
strong { color:#234765; font-size:19px; font-weight:650; }
.columns-icon { border-left:2px solid #526d84; border-right:2px solid #526d84; display:flex; align-items:center; gap:4px; padding:1px 4px; height:37px; }
.columns-icon i { width:9px; height:100%; background:#d8e6f0; border:1px solid #7897b0; box-sizing:border-box; }
.columns-icon i:first-child { background:#7198b8; border-color:#547a98; }
.columns-icon span { font-size:15px; }
.flow-arrow { color:#57758e; font-size:29px; text-align:center; }
.operation { border-left:3px solid #7d9db8; background:#f1f5f9; padding:6px 4px; }
.main-formula { font-size:22px; }
.solve-line { font-size:16px; }
</style>
