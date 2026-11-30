<script setup lang="ts">
import Katex from './Katex.vue'
</script>

<template>
  <div class="aac-literature">
    <div class="literature-columns">
      <div class="left-column">
      <section class="direct-research">
        <h2>Algebraic Connectivity の研究</h2>

        <div class="study">
          <p><span class="cite-cf"><a href="https://doi.org/10.1080/03081089008817967" target="_blank" rel="noopener">[Fiedler 1990]</a></span>　<strong>AACを定義．</strong></p>
        </div>

        <div class="study">
          <p class="citations"><span class="cite-cf"><a href="https://stanford.edu/~boyd/papers/pdf/fmmp.pdf" target="_blank" rel="noopener">[Sun, Boyd, Xiao, Diaconis 2006]</a></span> <span class="cite-cf"><a href="https://stanford.edu/~boyd/papers/pdf/cvx_opt_graph_lapl_eigs.pdf" target="_blank" rel="noopener">[Boyd 2006]</a></span></p>
          <p><strong>連続容量配分：</strong>半正定値計画による定式化</p>
        </div>

        <div class="study">
          <p class="citations"><span class="cite-cf"><a href="https://skoge.folk.ntnu.no/prost/proceedings/cdc-2008/data/papers/0353.pdf" target="_blank" rel="noopener">[Wan et al. 2008]</a></span></p>
          <p><strong>木の最適配分</strong> <Katex expr="O(n^2)" /> 演算．葉1個の追加後は <Katex expr="O(n)" /> 演算．</p>
        </div>

        <div class="study">
          <p class="citations"><span class="cite-cf"><a href="https://doi.org/10.1016/j.dam.2015.08.009" target="_blank" rel="noopener">[Richter, Rocha 2016]</a></span></p>
          <p><strong>木のAAC</strong> <Katex expr="O(n^3)" /> 演算．両端に葉を付けた道では明示式．</p>
        </div>

        <div class="study">
          <p class="citations"><span class="cite-cf"><a href="https://arxiv.org/abs/2403.19879" target="_blank" rel="noopener">[Doherty et al. 2024]</a></span></p>
          <p><strong>候補辺から <Katex expr="K" /> 本を選び，ACを最大化．</strong><br>連続緩和をFrank–Wolfe法で解き，丸め込む．</p>
        </div>
      </section>
      </div>

      <section class="general-methods">
        <h2>半正定値計画の一般手法</h2>

        <div class="study">
          <p class="citations"><span class="cite-cf"><a href="https://doi.org/10.1145/3357713.3384284" target="_blank" rel="noopener">[Jiang, Lee, Song, Wong 2020]</a></span></p>
          <p><strong>切断平面法：</strong>総時間は <Katex expr="\widetilde O(m^3+mn^\omega)" /> である．</p>
          <p class="qualification">行列積指数を <Katex expr="\omega" /> とする．精度への依存は <Katex expr="\operatorname{polylog}(1/\varepsilon)" /> に収まる．</p>
        </div>

        <div class="study em-comparison">
          <p class="citations"><span class="cite-cf"><a href="https://link.springer.com/chapter/10.1007/978-981-16-4095-7_4" target="_blank" rel="noopener">[Elbassioni, Makino 2022]</a></span></p>
          <p><strong>Packing SDPのMWU</strong>　制約が <Katex expr="r" /> 本なら，最小固有値に対応する固有ベクトルを <Katex expr="O(r\log r/\varepsilon^2)" /> 回求める．</p>
          <div class="ac-application">
            <p><strong>AC最大化に適用した場合（本発表での評価）</strong></p>
            <p>両法とも，各反復で近似Fiedlerベクトルを1本求め，辺容量を更新する．<span class="cite-cf"><a href="https://cs-www.cs.yale.edu/homes/spielman/PAPERS/77143.pdf#page=26" target="_blank" rel="noopener">[Spielman, Teng 2014]</a></span></p>
            <p>直接適用は <Katex expr="O(n\log m/\varepsilon^2)" /> 回，本発表は <Katex expr="O(n\log n\log m/\varepsilon^2)" /> 回．</p>
          </div>
        </div>
      </section>

    </div>

    <section class="guarantees">
      <h3>ACの <Katex expr="(1-\varepsilon)" /> 近似を保証する条件</h3>
      <dl>
        <dt>Elbassioni–Makino 法の直接適用</dt>
        <dd><strong>すべての反復</strong>で，得られたベクトルが要求精度を満たすと仮定する．</dd>
        <dt>本発表</dt>
        <dd><strong>精度を満たさない回の割合が <Katex expr="\varepsilon/8" /> 以下</strong>であれば保証する．</dd>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.aac-literature { color:#263551; font-size:15px; line-height:1.45; }
.aac-literature p { margin:0 !important; line-height:1.4 !important; }
.aac-literature strong { color:#1c3177; font-weight:700; }
.aac-literature .context { font-size:13px; padding:0 0 5px; }
.literature-columns { display:grid; grid-template-columns:.95fr 1.19fr; gap:20px; }
.literature-columns section { min-width:0; }
.general-methods { border-left:1px solid #cfdbed; padding-left:17px; }
.aac-literature h2 { color:#1c3177; font-size:21px !important; font-weight:700; line-height:1.3; margin:0 0 7px !important; padding-bottom:5px; border-bottom:2px solid #9fb2d2; }
.aac-literature .section-context { font-size:13px; color:#52637d; padding-bottom:5px; border-bottom:2px solid #9fb2d2; }
.study { padding:1px 0; }
.study + .study { border-top:1px solid #dce4f0; }
.aac-literature .citations { line-height:1.35 !important; margin-bottom:3px !important; }
.aac-literature .cite-cf { font-size:12px; }
.aac-literature .qualification { color:#52637d; font-size:12.5px; margin-top:4px !important; }
.aac-literature .method-scope { color:#52637d; font-size:12.5px; margin-bottom:3px !important; }
.em-comparison { font-size:14px; }
.ac-application { margin:5px 0 2px; padding:3px 0 1px 8px; border-left:2px solid #b7c7df; }
.ac-application p + p { margin-top:3px !important; }
.guarantees { margin-top:10px; padding:9px 14px; border-left:3px solid #087f8c; background:#edf6f6; }
.guarantees h3 { margin:0 0 6px; color:#19376f; font-size:18px; line-height:1.3; }
.guarantees dl { display:grid; grid-template-columns:max-content 1fr; align-items:baseline; gap:5px 20px; margin:0; font-size:16px; line-height:1.45; }
.guarantees dt { margin:0; font-weight:600; }
.guarantees dd { margin:0; }
</style>
