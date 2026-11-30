<script setup lang="ts">
import Katex from './Katex.vue'
</script>

<template>
  <div class="sdp-ac-summary">
    <p class="target">今回の目的：<Katex expr="\mathsf{OPT}_{\mathrm{AC}}=\max_{w\in\Delta_E}\lambda_2(L(w))" /></p>
    <p class="packing"><Katex expr="\max_{X\succeq0,\ X\mathbf1=0}\{\operatorname{Tr}(X): b_e^\top Xb_e\le1\ (e\in E)\}=\frac1{\mathsf{OPT}_{\mathrm{AC}}}" /></p>
    <p class="context">制約 <Katex expr="i" /> → 辺 <Katex expr="e" />，<Katex expr="A_e=b_e b_e^\top,\ a_e=b_e^\top Xb_e,\ r=m" />．<Katex expr="\mathbf1" /> に直交する空間で扱う．</p>
    <div class="table-head"><strong>一般のPacking SDP</strong><strong>ACへの適用</strong></div>
    <div class="mapping-row">
      <div><p class="label">制約ごとの重み</p><Katex expr="p_i\propto(1+\eta)^{\operatorname{Tr}(A_iX)},\quad\sum_i p_i=1" /></div>
      <div><p class="label">辺容量（正規化 <Katex expr="O(m)" />）</p><Katex expr="w_e\propto(1+\eta)^{a_e},\quad\sum_e w_e=1" /></div>
    </div>
    <div class="mapping-row">
      <div><p class="label">重み付き和</p><Katex expr="M=\sum_i p_iA_i" /></div>
      <div><p class="label">ラプラシアン（行列とベクトルの積 <Katex expr="O(m)" />）</p><Katex expr="L(w)=\sum_e w_e b_e b_e^\top" /></div>
    </div>
    <div class="mapping-row">
      <div><p class="label">最小固有値の方向</p><Katex expr="v\in\operatorname*{arg\,min}_{\|u\|_2=1}u^\top Mu" /></div>
      <div><p class="label">Fiedlerベクトル</p><Katex expr="L(w)x=\lambda_2(L(w))x,\quad x\perp\mathbf1,\ \|x\|_2=1" /></div>
    </div>
    <div class="mapping-row">
      <div><p class="label">行列を更新</p><Katex expr="X\leftarrow X+\delta vv^\top" /></div>
      <div><p class="label">辺ごとに更新（<Katex expr="O(m)" />）</p><Katex expr="g_e=(x_u-x_v)^2,\quad a_e\leftarrow a_e+\delta g_e" /><p class="note"><Katex expr="e=\{u,v\},\quad\delta=1/\max_f g_f" />．<Katex expr="a_e=0" /> から開始．</p></div>
    </div>
    <div class="summary-output">
      <p><strong>ACの出力：</strong><Katex expr="\bar w=\frac{\sum_t\delta_tw_t}{\sum_t\delta_t}" />　各回の容量配分を，更新幅 <Katex expr="\delta_t" /> で平均．</p>
      <p class="note">終了：<Katex expr="\max_e a_e\ge\eta^{-2}\log(2m)" />（<Katex expr="\eta=\varepsilon/4,\ 0<\varepsilon<1" />）．既存MWUのACへの適用．</p>
    </div>
  </div>
</template>

<style scoped>
.sdp-ac-summary { color:#263551; font-size:16px; line-height:1.35; }
.sdp-ac-summary p { margin:0 !important; line-height:1.35 !important; }
.sdp-ac-summary strong { color:#1c3177; }
.target { font-size:18px; }
.sdp-ac-summary .packing { font-size:17px; margin:4px 0 3px !important; }
.context { font-size:13px; color:#52637d; }
.table-head, .mapping-row { display:grid; grid-template-columns:.78fr 1.22fr; gap:22px; }
.table-head { margin-top:6px; border-bottom:2px solid #9fb2d2; padding-bottom:5px; font-size:17px; }
.table-head > :last-child { color:#087f8c; }
.mapping-row { border-bottom:1px solid #dce4f0; padding:4px 0; align-items:center; }
.mapping-row > div { min-width:0; }
.mapping-row .label { font-size:14px; color:#52637d; margin-bottom:4px !important; }
.mapping-row > div:last-child .label { color:#087f8c; font-weight:650; }
.mapping-row > div > .kx { font-size:17px; }
.sdp-ac-summary .note { font-size:12.5px; color:#52637d; margin-top:4px !important; }
.summary-output { padding-top:5px; font-size:15px; }
</style>
