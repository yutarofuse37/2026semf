<script setup lang="ts">
import Katex from './Katex.vue'
</script>

<template>
  <div class="ac-mwu-implementation">
    <p class="scope">前頁の既存MWUをACへ適用．<Katex expr="\eta=\alpha=\varepsilon/4" /> とし，固有ベクトルを精度 <Katex expr="\alpha" /> で近似する．</p>
    <p class="oracle-guarantee"><Katex expr="x\perp\mathbf1,\quad\|x\|_2=1,\quad x^\top L(w)x\le(1+\varepsilon/4)\lambda_2(L(w))" /></p>
    <div class="operation-table">
      <div class="table-head"><strong>各回の処理</strong><strong>実装</strong><strong>1回の計算量</strong></div>
      <div class="operation">
        <strong>近似Fiedler</strong>
        <div><p>乱数初期化・逆反復・ラプラシアン方程式の近似求解</p><p class="note"><Katex expr="L(w)z=b" /> を <Katex expr="\mathbf1^\perp" /> 上で解く．前処理の構築も含む． <span class="cite-cf"><a href="https://doi.org/10.1137/090771430" target="_blank" rel="noopener">[Spielman, Teng 2014]</a></span></p></div>
        <Katex expr="\widetilde O(m/\varepsilon)" />
      </div>
      <div class="operation">
        <strong>辺の応答</strong><Katex expr="g_e=(x_u-x_v)^2,\quad\delta=1/\max_f g_f" /><Katex expr="O(m)" />
      </div>
      <div class="operation">
        <strong>平均の蓄積</strong><div><Katex expr="Y_e\leftarrow Y_e+\delta w_e,\quad S\leftarrow S+\delta" /><p class="note">初期値 <Katex expr="Y=0,\ S=0" />．終了時に <Katex expr="\bar w=Y/S" /> を返す．</p></div><Katex expr="O(m)" />
      </div>
      <div class="operation">
        <strong>容量の更新</strong><div><Katex expr="a_e\leftarrow a_e+\delta g_e,\quad w_e\propto(1+\eta)^{a_e-a_{\max}}" /><p class="note"><Katex expr="a_{\max}=\max_f a_f" /> を引いてから，総和 <Katex expr="1" /> に正規化．</p></div><Katex expr="O(m)" />
      </div>
    </div>
    <p class="storage">辺リストと配列を保持．行列 <Katex expr="X" />・全反復の履歴は不要．外側の記憶量 <Katex expr="O(m+n)" />．</p>
    <div class="cost-result">
      <p><strong>ACの構造を使う回数評価：</strong><Katex expr="K=O(n\log m/\varepsilon^2)" /> 回の近似Fiedler計算</p>
      <p><strong>総計算量：</strong><Katex expr="K\!\left(\widetilde O(m/\varepsilon)+O(m)\right)=\widetilde O(mn/\varepsilon^3)" /></p>
      <p class="note">確率 <Katex expr="\ge2/3" /> で，上記時間内に <Katex expr="(1-\varepsilon)" /> 近似．実数演算モデルでの適用評価．</p>
    </div>
  </div>
</template>

<style scoped>
.ac-mwu-implementation { color:#263551; font-size:16px; line-height:1.35; }
.ac-mwu-implementation p { margin:0 !important; line-height:1.35 !important; }
.ac-mwu-implementation strong { color:#1c3177; font-weight:700; }
.scope { font-size:15px; }
.ac-mwu-implementation .oracle-guarantee { font-size:19px; margin:5px 0 7px !important; }
.table-head, .operation { display:grid; grid-template-columns:122px 1fr 126px; gap:17px; align-items:center; }
.table-head { font-size:15px; border-bottom:2px solid #9fb2d2; padding-bottom:5px; }
.operation { border-bottom:1px solid #dce4f0; padding:5px 0; font-size:15px; }
.operation > .kx:last-child { font-size:18px; color:#087f8c; }
.operation > div > .kx, .operation > .kx:not(:last-child) { font-size:17px; }
.ac-mwu-implementation .note { color:#52637d; font-size:12.5px; margin-top:4px !important; }
.cite-cf { font-size:12px; }
.ac-mwu-implementation .storage { font-size:13px; color:#52637d; margin:6px 0 !important; }
.cost-result { border-top:2px solid #9fb2d2; padding-top:7px; font-size:17px; }
.cost-result p + p { margin-top:4px !important; }
.cost-result > p > .kx { font-size:19px; }
.cost-result > .note > .kx { font-size:12.5px; }
</style>
