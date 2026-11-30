<script setup lang="ts">
import Katex from './Katex.vue'
import AlgorithmLink from './AlgorithmLink.vue'
</script>

<template>
  <section class="total-cost">
    <div class="parameters">
      <span>反復数 <Katex expr="T" />，列数 <Katex expr="r" />，多項式の次数 <Katex expr="k" /> は <Katex expr="O_\varepsilon(\log n)" />．</span>
      <span>失敗確率の上界 <Katex expr="0<\rho<1,\quad \log(1/\rho)=O(\log n)" /></span>
    </div>

    <div class="panels">
      <figure class="count">
        <figcaption>線形方程式を解く回数</figcaption>
        <div class="legend"><i aria-hidden="true" />過去の1反復につき高々 <Katex expr="rk" /> 回</div>
        <div class="count-grid" aria-label="第t回には過去のt−1回に対して方程式を解く">
          <Katex expr="t=1" /><div class="tiles"></div><Katex expr="0" />
          <Katex expr="t=2" /><div class="tiles" aria-hidden="true"><i /></div><Katex expr="rk" />
          <Katex expr="t=3" /><div class="tiles" aria-hidden="true"><i /><i /></div><Katex expr="2rk" />
          <span class="dots">⋮</span><span class="dots">⋱</span><span class="dots">⋮</span>
          <Katex expr="t=T" /><div class="tiles" aria-hidden="true"><i /><i /><span>⋯</span><i /></div><Katex expr="(T-1)rk" />
        </div>
        <div class="sum"><span>全反復で高々</span><Katex expr="S=rk\,T(T-1)/2" /><span>回</span></div>
      </figure>

      <figure class="failure">
        <figcaption>全反復の失敗確率の上界</figcaption>
        <div class="trials">線形方程式1回の試行数 <Katex expr="h=\left\lceil\log_4\dfrac{2\max\{1,S\}}{\rho}\right\rceil" /></div>
        <div class="budget">
          <div class="contributions">
            <div><span><AlgorithmLink to="compressed-demand-detail">ガウス行列 <Katex expr="\Omega" /></AlgorithmLink></span><Katex expr="T\cdot\dfrac{\rho}{2T}=\dfrac{\rho}{2}" /></div>
            <div><span><AlgorithmLink :to="20">線形方程式</AlgorithmLink></span><Katex expr="S\cdot 4^{-h}\le\dfrac{\rho}{2}" /></div>
          </div>
          <span class="bracket" aria-hidden="true" />
          <div class="combined"><span>合計</span><Katex expr="\le\rho" /></div>
        </div>
        <div class="success"><Katex expr="\rho=1/3" /><span>のとき，成功確率は</span><Katex expr="2/3" /><span>以上．</span></div>
      </figure>
    </div>

    <div class="work" aria-label="Rの構築に、反復数と1回あたりの演算数の積を加える">
      <div class="term"><span><AlgorithmLink to="routing-intro"><Katex expr="R" /> の構築</AlgorithmLink></span><Katex expr="\widetilde O(m)" /></div>
      <Katex class="operator" expr="+\ T\,\bigl(" />
      <div class="term"><span>需要 <Katex expr="Y" /></span><Katex expr="\widetilde O_\varepsilon(mr)" /></div>
      <Katex class="operator" expr="+" />
      <div class="term"><span>フロー <Katex expr="F" /> と辺容量 <Katex expr="z" /></span><Katex expr="\widetilde O((N+1)mr)" /></div>
      <Katex class="operator" expr="\bigr)=" />
      <div class="term bound"><strong>総演算数</strong><Katex expr="\widetilde O_\varepsilon(m)" /></div>
    </div>
    <div class="rounds">鏡像降下法の反復数は <Katex expr="N=\operatorname{polylog}_\varepsilon n" /> である．</div>
  </section>
</template>

<style scoped>
.total-cost { color:#20354b; font-size:19px; line-height:1.28; }
.parameters { display:flex; flex-wrap:wrap; align-items:baseline; gap:2px 18px; }
.panels { display:grid; grid-template-columns:minmax(0,.93fr) minmax(0,1.07fr); gap:20px; margin:12px 0 14px; }
figure { min-width:0; margin:0; border-top:2px solid #6585a5; }
figcaption { color:#234968; font-size:21px; font-weight:650; margin:5px 0 7px; }
.legend { display:flex; align-items:center; gap:5px; color:#37546c; font-size:16px; }
.legend i,.tiles i { display:inline-block; box-sizing:border-box; width:19px; height:15px; border:1px solid #4775a4; background:#a8c6e2; border-radius:2px; }
.legend i { margin-right:3px; }
.count-grid { display:grid; grid-template-columns:64px 117px auto; align-items:center; gap:2px 9px; margin:6px 0; }
.count-grid > :nth-child(3n+1) { text-align:right; }
.tiles { display:flex; gap:4px; align-items:center; height:20px; border-left:1px solid #aabac7; padding-left:6px; }
.tiles span { color:#516e87; }
.dots { color:#60758b; font-size:13px; line-height:9px; }
.sum { display:flex; align-items:baseline; gap:7px; padding-top:5px; border-top:1px solid #c3d2df; }
.trials { font-size:17px; display:flex; align-items:center; gap:8px; }
.budget { display:grid; grid-template-columns:minmax(0,1fr) 9px auto; align-items:center; gap:8px; margin:6px 0; }
.contributions { display:grid; gap:3px; }
.contributions > div { display:grid; grid-template-columns:118px 1fr; column-gap:12px; align-items:center; min-height:42px; padding:2px 9px; background:#f0f5f9; }
.contributions > div > span:first-child { font-size:18px; color:#284b6a; }
.bracket { border:solid #6884a1; border-width:1.5px 1.5px 1.5px 0; height:65%; }
.combined { display:grid; justify-items:center; gap:1px; }
.combined > span:first-child { font-size:15px; }
.combined > .kx { color:#234968; font-size:24px; }
.success { display:flex; align-items:baseline; gap:4px; padding-top:5px; border-top:1px solid #c3d2df; }
.work { display:flex; gap:10px; justify-content:space-between; align-items:stretch; padding-top:9px; border-top:2px solid #8ba2b6; }
.term { display:flex; flex-direction:column; align-items:center; justify-content:end; gap:5px; white-space:nowrap; }
.term > :first-child { color:#365670; font-size:17px; }
.term > .kx:last-child { font-size:22px; }
.operator { align-self:end; font-size:23px; }
.bound { color:#204b74; }
.rounds { margin-top:7px; font-size:16px; color:#445d72; }
</style>
