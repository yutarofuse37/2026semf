---
theme: seriph
title: Multiplicative Weights Update for Maximizing Algebraic Connectivity
info: |
  辺容量の総和を1として代数的連結度を最大化する．行列MWUの応答を，鏡像降下法と oblivious routing で構成する．
seminar: true
duration: 50min
colorSchema: light
routerMode: history
download: ./seminar.pdf
presenter: true
wakeLock: false
browserExporter: true
drawings:
  persist: false
fonts:
  sans: Noto Sans JP
  serif: Noto Sans JP
layout: cover
background: /bg_title.png
---

<!-- markdownlint-disable-file MD003 MD022 MD025 MD033 -->

# Multiplicative Weights Update<br>for Maximizing Network Connectivity

<div class="mt-10 text-sm text-gray-600">

修論ゼミ　布施祐大郎

</div>

<!--
0:00–0:30　表題を示す．
-->

---
class: roomy
routeAlias: contents
---

# 目次

<DeckContents />

<!--
0:30–1:00　目次で本編の順序を指す．45分で本編を終え，5分を予備とする．
-->

---
layout: section
class: seminar-chapter
routeAlias: chapter-problem
level: 1
---

<div class="chapter-number">第1章</div>

# 問題設定と主結果

<p class="chapter-detail">代数的連結度とカット容量，AAC の近似結果</p>

---
class: roomy ac-overview-intro
routeAlias: problem-setting
level: 2
---

# 問題設定

自己ループのない連結無向グラフ $G=(V,E)$ を考える．<br>
頂点数を $n=|V|\ge2$，辺数を $m=|E|$ とする．<br>
与えられた辺集合 $E$ 上で，総和が $1$ になるように各辺の容量 $w_e$ を選ぶ．

$$
w\in\Delta_E:=\left\{w\in\mathbb R_{\ge0}^E:\sum_{e\in E}w_e=1\right\}
$$

**代数的連結度（Algebraic Connectivity，以下 AC）．** <span class="cite-cf"><a href="https://dml.cz/handle/10338.dmlcz/101168" target="_blank" rel="noopener">[Fiedler 1973]</a></span>

ラプラシアン行列の第2最小固有値で，グラフの分断されにくさを測る．

**目的．** AC を最大にする辺容量の配分を，辺数にほぼ比例する演算数で近似する．

<!--
1:00–2:45　グラフ，容量の制約，最大化の目的を順に指す．
-->

---
class: roomy ac-definitions
title: ACとAACの定義
level: 2
---
# 代数的連結度とその最大値

<div class="laplacian-row">
  <figure class="edge-example" aria-label="辺 e の両端の頂点値は y_u と y_v，容量は w_e．">
    <div class="edge-key">頂点 <Katex expr="v" /> の値　<Katex expr="y_v" /></div>
    <div class="edge-picture" aria-hidden="true">
      <span class="vertex-value"><Katex expr="y_u" /></span>
      <span class="edge-line"><span><Katex expr="w_e" /></span></span>
      <span class="vertex-value"><Katex expr="y_v" /></span>
    </div>
    <figcaption>辺 <Katex expr="e=\{u,v\}" /> の寄与<br><Katex expr="w_e(y_u-y_v)^2" /></figcaption>
  </figure>
  <div class="laplacian-formulas">
    <p>辺 <Katex expr="e=\{u,v\}" /> に対し，<Katex expr="b_e=\mathbf e_u-\mathbf e_v" /> とする．</p>
    <Katex expr="\displaystyle L(w)=\sum_{e\in E} w_e b_e b_e^\top" />
    <Katex expr="\displaystyle y^\top L(w)y=\sum_{e=\{u,v\}\in E} w_e(y_u-y_v)^2 \quad(y\in\mathbb R^V)" />
  </div>
</div>

<div class="callout-bar ac-term">
  <div class="term-heading"><strong>定義1．代数的連結度（Algebraic Connectivity，AC）</strong><span class="cite-cf"><a href="https://dml.cz/handle/10338.dmlcz/101168" target="_blank" rel="noopener">[Fiedler 1973]</a></span></div>
  <p>配分 <Katex expr="w" /> での AC は，<Katex expr="L(w)" /> の<strong>第2最小固有値</strong> <Katex expr="\lambda_2(L(w))" /> である．</p>
</div>

<div class="callout-bar ac-term">
  <div class="term-heading"><strong>定義2．Absolute Algebraic Connectivity（AAC）</strong><span class="cite-cf"><a href="https://doi.org/10.1080/03081089008817967" target="_blank" rel="noopener">[Fiedler 1990]</a></span></div>
  <p>総容量 <Katex expr="1" /> での <strong>AC の最大値</strong>を AAC と呼ぶ．</p>
  <div class="optimum"><Katex expr="\displaystyle\mathsf{OPT}_{\mathrm{AC}}=\max_{w\in\Delta_E}\lambda_2(L(w))" /></div>
</div>

<!--
2:45–4:00　図の1辺の寄与を指し，定義1の第2最小固有値と定義2の最大化の式を順に示す．
-->

---
class: roomy
clicks: 3
title: 二分割の容量と RatioCut
level: 2
---
# 二分割の容量と RatioCut

<AcRatioCutLesson :stage="1" />

<!--
4:00–5:00　左右は同じ6頂点のグラフで，各辺の容量は1/8である．左は3対3，右は2対4に分ける．どちらもカット辺は3本なので，カット容量は3/8である．RatioCut は左が1/4，右が9/32になる．
-->

---
class: roomy
clicks: 4
title: 二分割をベクトルで表す
level: 2
---
# 二分割をベクトルで表す

<AcRatioCutLesson :stage="2" />

<!--
5:00–6:30　前ページ右の分割を使い，橙の2頂点に−4，青の4頂点に+2を割り当てる．1クリックで成分の和が0，2クリックでカット辺の端点の値の差の絶対値が6であることを示す．3クリックで Rayleigh 商が前ページと同じ9/32になる．4クリックで頂点数2と4を p と q に置き換え，同じ計算を一般の二分割に適用する．
-->

---
class: roomy
clicks: 3
title: 連続緩和と Algebraic Connectivity
level: 2
---
# 連続緩和と Algebraic Connectivity
<AcRatioCutLesson :stage="3" />

<!--
6:30–8:00　まず橙と青の頂点の二値を指す．1クリックで同じ図に現れる負・零・正の値を順に指し，成分和が0であることを確認する．2クリックでRayleigh 商の最小化の範囲を左から右にたどる．3クリックで右端の最小解と定義4の固有ベクトルの式を指す．
-->

---
class: roomy
clicks: 3
routeAlias: cut-capacity
title: ACが保証するカット容量
level: 2
---
# Algebraic Connectivity が保証するカット容量

<AcRatioCutLesson :stage="4" />

<!--
8:00–9:00　図の二分割を表す y は，8ページの最小化で使う条件を満たす．したがって AC は y の Rayleigh 商以下であり，7ページの等式により，その商は RatioCut に等しい．最後にすべての二分割に共通の下界を示す．
-->

---
class: ac-proof ac-runtime ac-talk-readable
result: 5
title: 主結果　精度を定数としたときの AAC の近似
level: 2
---

# 主結果

<div class="stmt stmt-thm">

**定理5．** 頂点数 $n\ge2$，辺数 $m$ の連結無向グラフを入力とする．任意の定数 $0<\varepsilon<1$ に対し，実数演算 $\widetilde O(m)$ 回で，確率 $2/3$ 以上で次を満たす容量配分 $w$ を出力する乱択アルゴリズムが存在する．

$$
w\in\Delta_E,\qquad
\lambda_2(L(w))\ge(1-\varepsilon)\,\mathsf{OPT}_{\mathrm{AC}} .
$$

</div>

記号 $\widetilde O$ は，$\log n$ の多項式を省略する．

<!--
9:00–10:30　定理5の精度，成功確率，実数演算数を読み，計算モデルの記述を指す．
-->

---
class: ac-proof ac-runtime opt-table compare-aac
level: 2
---

# AAC の近似に必要な演算数

精度 $0<\varepsilon<1/2$ を定数とし，定理5と同じ近似保証を得るための演算数を比較する．

| 方法 | 実数演算数 |
| --- | --- |
| AAC の SDP に切除平面法を適用<br><span class="cite-cf"><a href="https://doi.org/10.1137/S0036144504443821" target="_blank" rel="noopener">[Sun et al. 2006]</a> <a href="https://doi.org/10.1145/3357713.3384284" target="_blank" rel="noopener">[Jiang et al. 2020]</a></span> | $\widetilde O(m^3)$ |
| 既存のMWU を AAC に適用　<span class="cite-cf"><a href="https://doi.org/10.1007/978-981-16-4095-7_4" target="_blank" rel="noopener">[Elbassioni, Makino 2022]</a></span><br>近似 Fiedler ベクトルの計算　<span class="cite-cf"><a href="https://cs-www.cs.yale.edu/homes/spielman/PAPERS/77143.pdf#page=26" target="_blank" rel="noopener">[Spielman, Teng 2014，定理7.2]</a></span> | $\widetilde O(mn)$ |
| **本研究の行列 MWU（定理5）** | **$\widetilde O(m)$** |

<!--
10:30–11:30　上段から順に手法と演算数を指し，最後に本研究の行を示す．
-->

---
layout: section
class: seminar-chapter
routeAlias: chapter-mwu
level: 1
---

<div class="chapter-number">第2章</div>

# 行列 MWU による近似

<p class="chapter-detail">二人零和ゲームと Alg. 1</p>

---
class: ac-game-intro
routeAlias: technical-overview
clicks: 3
level: 2
---

# AAC を二人零和ゲームとして表す

$$
\mathsf{OPT}_{\rm AC}
=\textcolor{#915021}{\boxed{\max_{w\in\Delta_E}}}\enspace \textcolor{#355d82}{\boxed{\min_{\substack{\sum\nolimits_v x_v=0\\\sum\nolimits_v x_v^2=1}}}}\;
\sum_{e=\{u,v\}\in E}w_e(x_u-x_v)^2 .
$$

<div class="players">
<div class="maximizer"><strong>最大化側　混合戦略 <Katex expr="w\in\Delta_E" /></strong><p>辺 <Katex expr="e" /> の容量 <Katex expr="w_e" /> を選択確率とする．</p></div>
<div class="minimizer"><strong>最小化側　<Katex expr="x=(x_v)_{v\in V}\in\mathbb R^V" /></strong><p>成分の和が <Katex expr="0" /> で長さ <Katex expr="1" /> の <Katex expr="x" /> を選ぶ．</p></div>
</div>

<AcOverviewDistribution mode="example" />

<!--
11:30–12:25　橙の max と青の min を下の図に対応させる．1クリックで3辺の選択確率を示す．2クリックで最小化側が選んだ1本のベクトルと，3辺それぞれの利得を示す．3クリックで辺の選択確率を使って平均し，期待利得9/8を得る．
-->

---
class: ac-game-intro
routeAlias: mixed-strategy-example
title: 最小化側の混合戦略を行列 X で表す
clicks: 0
level: 2
---

# 最小化側の混合戦略を行列 $X$ で表す

<AcOverviewDistribution mode="expectation" />

<!--
12:25–13:25　辺の選択確率は前ページと同じである．最小化側は，前ページのベクトルともう1本をそれぞれ確率3/4，1/4で選ぶ．各辺の期待利得 dᵤᵥ を X の成分で表し，下の枠で X の定義，期待利得のトレース表示，ミニマックスの等式を確認する．次ページでは最小化側の X の更新を説明する．
補足．X=E[xxᵀ] は半正定値で，X1=0，tr(X)=1 を満たす．固有分解では，X の正の固有値を確率に取り，対応する正規直交固有ベクトルをその確率で選ぶと同じ X を得る．選ぶベクトルの最小本数は rank(X) である．
-->

---
class: ac-overview
routeAlias: overview-transport
clicks: 3
level: 2
---

# 2人のゲームを繰り返して容量配分を求める

<AcTechnicalOverview />

<!--
13:25–15:45　初期値を示す．各回では左の最大化側が先に応答し，次の回があれば右の最小化側が混合戦略を更新する．戻り矢印で次回の応答を示す．最後に各回の辺容量を合わせた配分と，ゲームの値に対する保証を指す．
-->

---
class: ac-overview
routeAlias: ac
level: 2
---

# Alg. 1　行列 MWU

<AcOverviewLesson />

<!--
15:45–16:45　入力を示す．各回の応答から次回へ引き継ぐのは辺容量 zₜ だけである．混合戦略と応答行列は辺容量の履歴から定まり，計算では必要な積を求める．最後に正規化した出力を示す．
-->

---
class: ac-proof ac-runtime ac-talk-readable
result: 6
title: Alg. 1 が各回に必要とする四つの不等式
level: 2
---


<div class="stmt stmt-def">

**定義6．** $X\in\mathcal X$，$0<\beta\le 1$，$C_0>0$ とし，$P=I-\mathbf1\mathbf1^\top/n$ とおく．頂点集合 $V$ 上のラプラシアン $M$ と辺容量 $z\ge0$ の組が次を満たすとき，$(M,z)$ を $X$ に対する **$(\beta,C_0)$-応答**と呼ぶ．
$$
\begin{aligned}
\operatorname{tr}(XM)&\ge\beta, &\qquad \sum_{e\in E}z_e&\le C_0/\mathsf{OPT}_{\rm AC},\\[3pt]
0\preceq M&\preceq P, &M&\preceq L(z).
\end{aligned}
$$

</div>

上段は，現在の分布での期待値と，この回に使う総容量を評価する．

行列の順序 $A\preceq B$ は，任意の $v\in\mathbb R^V$ に対する $v^\top Av\le v^\top Bv$ を表す．

<!--
16:45–18:20　定義6の上段，次いで下段を指す．行列の順序は最下段の二次形式で読む．
-->

---
class: ac-proof ac-runtime ac-talk-readable
result: 7
title: 各回の期待利得から累積行列を評価する
level: 2
---

<div class="stmt stmt-lem">

**補題7．** 正整数 $T$ と実数 $\eta>0$ をとり，$P=I-\mathbf1\mathbf1^\top/n$ とする．各 $t=1,\ldots,T$ で実対称行列 $M_t$ が $0\preceq M_t\preceq P$ を満たすとする．累積行列 $S_t$ と混合戦略 $X_t$ を次で定める．
$$
S_0=0,\qquad S_t=\sum_{i=1}^t M_i,\qquad
X_t=\frac{P e^{-\eta S_{t-1}}P}{\operatorname{tr}(P e^{-\eta S_{t-1}}P)} .
$$

累積行列 $S_T$ の第2最小固有値は，次の不等式を満たす．
$$
\lambda_2(S_T)\ge
\frac{1-e^{-\eta}}{\eta}\sum_{t=1}^T\operatorname{tr}(X_tM_t)
-\frac{\log(n-1)}{\eta}.
$$

</div>

定義6の応答では，各回の期待利得が $\beta$ 以上なので，その和は $T\beta$ 以上となる．

<!--
18:20–19:15　各回の期待利得と，累積行列の第2最小固有値を結ぶ不等式を示す．
-->

---
class: ac-proof ac-runtime ac-talk-readable
routeAlias: response-normalization
result: 8
title: 正規化した容量配分の近似保証
level: 2
---

<div class="stmt stmt-prop">

**命題8．** 任意の $0<\varepsilon<1$ に対し，次を満たす定数 $C>0$ が存在する．$0<\beta\le1$，$C_0>0$ とし，Alg. 1 で次を選ぶ．
$$
\eta=\varepsilon,\qquad T=\left\lceil\frac{C\log n}{\beta\varepsilon^2}\right\rceil .
$$
全 $T$ 回で Alg. 2 が $X_t$ に対する $(\beta,C_0)$-応答を返せば，出力 $w\in\Delta_E$ は次を満たす．
$$
\lambda_2(L(w))\ge (1-\varepsilon)\frac{\beta}{C_0}\,\mathsf{OPT}_{\rm AC}.
$$

</div>

各回の容量の和を $z^{\rm sum}=\sum_t z_t$，その総容量を $s=\sum_e z^{\rm sum}_e$ とする．
補題7と定義6より，出力 $w=z^{\rm sum}/s$ の分子と分母は次を満たす．
$$
\lambda_2(L(z^{\rm sum}))\ge\lambda_2(S_T)\ge (1-\varepsilon)\beta T,
\qquad 0<s\le C_0 T/\mathsf{OPT}_{\rm AC}.
$$

<!--
19:15–20:50　応答の期待利得は分子の下界に，各回の容量は分母の上界に用いる．二つを合わせた結論が命題8である．
η=ε として C≥2 を選ぶと，(1−exp(−ε))/ε≥1−ε/2 と log(n−1)/ε≤εβT/2 から λ₂(S_T)≥(1−ε)βT を得る．総容量 s が零なら，全 t で z_t=0，さらに 0≼M_t≼L(z_t)=0 となり tr(X_t M_t)≥β>0 に反する．
-->

---
layout: section
class: seminar-chapter
routeAlias: chapter-response
level: 1
---

<div class="chapter-number">第3章</div>

# 各回の応答の構成

<p class="chapter-detail">Alg. 2　頂点間の距離から辺容量へ</p>

---
class: ac-proof ac-runtime ac-response-payoff
routeAlias: response-payoff
result: 9
level: 2
---

# Alg. 2　辺容量を選ぶときに確かめる二つの条件

命題8が仮定する定義6の四条件のうち，次の二つは任意の辺容量で成り立つ．

<div class="stmt stmt-lem">

**補題9．** 任意の $z\in\mathbb R_{\ge0}^E$ に対し，$M(z)=I-(I+L(z))^{-1}$ はラプラシアンであり，$0\preceq M(z)\preceq P$ かつ $M(z)\preceq L(z)$ を満たす．

</div>

第 $t$ 回の混合戦略での頂点対 $u,v$ の期待利得を $d_{uv}:=\mathbb E[(x_u-x_v)^2]$ とおく．補題9より，応答の期待利得は全頂点対にわたる非負の重み付き和になる．
$$
\operatorname{tr}(X_tM(z))=\sum_{u<v}(-M(z)_{uv})\,d_{uv},\qquad -M(z)_{uv}\ge0\quad(u\ne v).
$$

各回の応答の保証を得るには，残る二条件を満たす辺容量を選べばよい．

$$
\operatorname{tr}(X_tM(z))\ge \beta,\qquad
\sum_e z_e\le\frac{C_0}{\mathsf{OPT}_{\rm AC}} .
$$

<!--
20:50–21:15　定義6のうち行列に関する不等式は補題9で満たされる．容量を選ぶ際に必要なのは期待利得を β 以上にし，総容量を C₀/OPT_AC 以下にすることである．応答の期待利得は各頂点対の期待利得の非負重み付き和である．
-->

---
class: ac-proof ac-runtime ac-response-opt
routeAlias: response-design
title: 二つの条件から応答の最適化問題を立てる
clicks: 2
level: 2
---

# 二つの条件から応答の最適化問題を立てる

混合戦略 $X_t$ と $0<\beta<1$ に対し，定義6の二条件を満たす辺容量 $z\ge0$ を求める．

<div class="target-row">
  <div><strong>① 期待利得</strong><Katex expr="\operatorname{tr}(X_tM(z))\ge\beta" /></div>
  <div><strong>② 総容量</strong><Katex expr="\sum_e z_e\le C_0/\mathsf{OPT}_{\rm AC}" /></div>
</div>

<div v-click="1" class="capacity-optimum">
  <span>①を制約にして，②の左辺を最小にする．</span>
  <Katex expr="\displaystyle\min_{z\ge0}\Bigl\{\sum_e z_e\ \Bigm|\ \operatorname{tr}(X_tM(z))\ge\beta\Bigr\}" />
</div>

<div v-click="2" class="trace-step">
  <p>以下では <Katex expr="D=X_t^{1/2},\ L=L(z)" /> とし，<Katex expr="L^+" /> は <Katex expr="L" /> の擬似逆行列を表す．</p>
  <p>行列方程式 <Katex expr="LU=D" /> が解をもつとき，<Katex expr="\operatorname{tr}(X_t)=1" /> と Jensen の不等式より次を得る．</p>
  <Katex display expr="\operatorname{tr}(X_tM(z))=\operatorname{tr}\!\left(D^\top[I-(I+L)^{-1}]D\right)\ \ge\ \frac{1}{1+\operatorname{tr}(D^\top L^+D)}." />
  <p>分母に現れる <Katex expr="\operatorname{tr}(D^\top L^+D)" /> を <Katex expr="(1-\beta)/\beta" /> 以下にすれば①を満たす．</p>
</div>

<!--
21:15–22:10　定義6の二条件を並べ，最初のクリックで期待利得の条件を制約に移す．この問題の実行可能解を構成し，その総容量が②を満たすことを示す．次に D を混合戦略の平方根とし，期待利得を固有値ごとに展開する．正の固有値 λ_i に対する重みは ‖u_iᵀD‖₂² であり，LU=D の可解性と tr(X_t)=1 からその和は1である．凸関数 x↦1/(1+x) を 1/λ_i に適用すると，分母に擬似逆行列のトレースが現れる．
-->

---
class: ac-proof ac-runtime ac-flow-energy
routeAlias: response-flow-energy
clicks: 0
level: 2
---

# 分母のトレースはフローの最小エネルギーに等しい

前ページでは $D=X_t^{1/2}$，$L=L(z)$ とおき，期待利得を次のように評価した．

$$
\operatorname{tr}(X_tM(z))\ \ge\ \frac{1}{1+\operatorname{tr}(D^\top L^+D)}
$$

行列 $D$ の各行を頂点の需要とする．接続行列 $B$ は各辺の始点を $+1$，終点を $-1$，他を $0$ とする．フロー $H\in\mathbb R^{E\times V}$ が需要を満たす条件は $BH=D$ である．

辺 $e$ のフローを $H_e$ と書く．

<div class="energy-identity">
  <div class="principle"><strong>Thomson の原理</strong><span class="cite-cf"><a href="https://rdlyons.pages.iu.edu/prbtree/book_online.pdf" target="_blank" rel="noopener">[Lyons, Peres 2016]</a></span></div>
  <Katex expr="\displaystyle \operatorname{tr}(D^\top L^+D)=\min_{\substack{BH=D\\z_e=0\Rightarrow H_e=0}}\sum_{e:z_e>0}\frac{\|H_e\|_2^2}{z_e}" />
</div>

実行可能なフロー $H$ が次の条件を満たせば，①の期待利得を保証できる．

$$
\sum_{e:z_e>0}\frac{\|H_e\|_2^2}{z_e}\le\frac{1-\beta}{\beta}
\quad\Longrightarrow\quad
\operatorname{tr}(X_tM(z))\ge\frac{1}{1+(1-\beta)/\beta}=\beta
$$

<!--
22:10–22:35　前ページの分母のトレースを再掲する．Thomson の原理を D の各列に適用すると，そのトレースは需要を満たすベクトルフローの最小エネルギーに等しい．したがって，エネルギーが (1−β)/β 以下のフローを一つ作れば①を満たす．
-->

---
class: ac-proof ac-runtime ac-flow-allocation
routeAlias: response-capacity-rule
clicks: 0
level: 2
---

# 総容量を最小にするフローの選択

需要を満たすフロー $H$ に対して，$s(H):=\sum_e\|H_e\|_2$ とおく．<br>
次の制約で期待利得が $\beta$ 以上になることを保証し，総容量を最小にする．

$$
\min_{z\ge0}\Bigl\{\sum\nolimits_e z_e\ \Bigm|\;
\sum\nolimits_{e:z_e>0}\tfrac{\|H_e\|_2^2}{z_e}\le\tfrac{1-\beta}{\beta},
\quad z_e=0\Rightarrow H_e=0\ (e\in E)\Bigr\}
$$

$$
\bigl[s(H)\bigr]^2
=\left(\sum\nolimits_{e:z_e>0}\sqrt{z_e}\,\frac{\|H_e\|_2}{\sqrt{z_e}}\right)^2
\overset{\text{Cauchy–Schwarz}}{\le}
\bigl(\sum\nolimits_e z_e\bigr)
\Bigl(\sum\nolimits_{e:z_e>0}\tfrac{\|H_e\|_2^2}{z_e}\Bigr)
$$

制約式から $\sum_e z_e\ge\tfrac{\beta}{1-\beta}[s(H)]^2$ が得られ，次の配分でこの下界を達成する．

$$
z_e=\frac{\beta}{1-\beta}\,s(H)\,\|H_e\|_2\quad(e\in E)
\quad\xRightarrow{\text{全辺で和をとる}}\quad
\sum\nolimits_e z_e=\frac{\beta}{1-\beta}\bigl[s(H)\bigr]^2
$$

<div class="transport-choice">
  <span>係数 <Katex expr="\tfrac{\beta}{1-\beta}>0" /> は <Katex expr="H" /> によらず，<Katex expr="s(H)\ge0" /> なので，<br>
  需要を満たすフローの中で <Katex expr="s(H)" /> が最小のものを選ぶ．</span>
  <Katex expr="\displaystyle \min_{H:\,BH=D}\sum_e\|H_e\|_2" />
</div>

<!--
22:35–23:05　需要を満たすフロー H に対し，前ページの不等式を使って期待利得が β 以上になるように z を選ぶ．各辺のノルムを √zₑ と ‖Hₑ‖₂/√zₑ の積に直して Cauchy–Schwarz の不等式を適用する．エネルギーの制約と Cauchy–Schwarz の不等式の両方で等号を達成する比例配分が総容量を最小にする．需要を満たすフローどうしでこの最小値を比較する．係数は H によらず，s(H) は非負なので，s(H) を最小にするフローを選ぶ．
-->

---
class: ac-proof ac-runtime ac-design-transport
routeAlias: response-transport-cost
clicks: 0
result: 10
level: 2
---

# 応答に必要な総容量を評価する

前ページで構成した配分 $z$ は①を満たす．その総容量を評価し，②を示す．

需要の成分数を $r$ とし，需要行列を $D\in\mathbb R^{V\times[r]}$（$[r]=\{1,\ldots,r\}$）とする．

**フロベニウスノルム**は，全成分の二乗和の平方根 $\|D\|_{\mathrm F}:=\sqrt{\sum_{u,j}D_{uj}^2}$ である．

<div class="stmt stmt-lem">

**補題10．** 正整数 $r$ を任意にとる．需要行列 $D\in\mathbb R^{V\times[r]}$ が $\mathbf1^\top D=0$ と $\|D\|_{\rm F}=1$ を満たすとき，最小輸送費用には次の上界が成り立つ．
$$
\tau(D):=\min_{H:\,BH=D}\sum_e\|H_e\|_2,\qquad
\bigl[\tau(D)\bigr]^2\le\frac{1}{\mathsf{OPT}_{\rm AC}} .
$$

</div>

今回の $D=X_t^{1/2}$ は $\mathbf1^\top D=0$，$\|D\|_{\rm F}^2=\operatorname{tr}(X_t)=1$ を満たす．

<div class="transport-bound">
  <Katex expr="\displaystyle \text{22ページの最適値}\ \le\ \sum_e z_e\ =\frac{\beta}{1-\beta}\cdot\bigl[\tau(D)\bigr]^2\ \le\ \frac{\beta}{(1-\beta)\mathsf{OPT}_{\rm AC}}" />
</div>

これで $C_0=\beta/(1-\beta)$ として②を得る．

<!--
23:05–23:35　前ページの配分が①を満たすので，22ページの最適値はこの配分の総容量以下である．ここではこの総容量が②を満たすことを示す．圧縮前の需要 X_t の平方根に補題10を適用する．最小費用フローを使った場合，C₀ を β/(1−β) とすれば総容量の条件を満たす．実際の計算では需要の成分数を減らす．
-->

---
class: ac-proof ac-runtime ac-compress-demands
routeAlias: demand-idea
title: 需要を圧縮しても期待利得と総容量を評価できる
level: 2
result: 11
---

# 需要を圧縮しても期待利得と総容量を評価できる

Johnson–Lindenstrauss 変換で需要行列を $n$ 列から $r$ 列に圧縮する．<span class="cite-cf"><a href="https://arxiv.org/pdf/1204.2136#page=6" target="_blank" rel="noopener">[Blocki et al. 2012，定理2.4]</a></span>

$$
Z=X^{1/2}\Omega,\qquad \Omega_{ij}\stackrel{\rm iid}{\sim}N(0,1/r),\qquad Y=Z/\|Z\|_{\rm F}\in\mathbb R^{V\times[r]}\quad(Z\ne0).
$$

<div class="stmt stmt-lem">

**補題11．** 任意の $\theta>0$ に対し定数 $C_\theta>0$ が存在する．$X\in\mathcal X$，$0<\delta<1$ とし，$r=\lceil C_\theta\log(n/\delta)\rceil$ とおく．圧縮前後の第 $u$ 行を $a_u,Y_u$ とすると，確率 $1-\delta$ 以上で $\mathbf1^\top Y=0$，$\|Y\|_{\rm F}=1$ が成り立ち，全頂点対 $u,v$ について次を満たす．
$$
(1-\theta)\|a_u-a_v\|_2^2\le\|Y_u-Y_v\|_2^2\le(1+\theta)\|a_u-a_v\|_2^2.
$$

</div>

**① 期待利得．** 二乗距離を非負の重み $-M_{uv}$ で足す（$M=M(z)$）．
$$
\underbrace{\operatorname{tr}(XM)}_{\text{元の期待利得}}
=\sum_{u<v}(-M_{uv})\|a_u-a_v\|_2^2
\ge \frac{1}{1+\theta}\underbrace{\operatorname{tr}(Y^\top M Y)}_{\text{圧縮後の期待利得}} .
$$

**② 総容量．** 圧縮後も補題10の仮定を満たすので，$\bigl[\tau(Y)\bigr]^2\le 1/\mathsf{OPT}_{\rm AC}$ を使える．

<!--
需要行列にガウス行列を右から掛けて列数を減らし，行列全体を正規化する．①では補題9のラプラシアン表示を用いる．距離の比較は全頂点対で同時に成り立つので，Y から辺容量 z を選んでも，同じ M(z) を用いて元の期待利得を評価できる．②では補題10を D=Y に適用する．距離の誤差は期待利得の比較に現れ，補題10の最小輸送費用の上界は圧縮後も同じである．
-->

---
class: ac-overview
routeAlias: sketch
clicks: 2
level: 2
---

# Alg. 2　応答の構成

<AcResponseAlgorithm kind="response" />

<!--
24:00–24:55　過去の辺容量から，この回で使う圧縮した需要行列 Y を作る．鏡像降下法で需要を満たすフローを求め，その輸送費用を s とする．各辺のフローのノルムに θs を掛け，得られた辺容量だけを Alg. 1 に返す．
-->

---
layout: section
class: seminar-chapter
routeAlias: chapter-transport
level: 1
---

<div class="chapter-number">第4章</div>

# 鏡像降下法によるベクトル輸送

<p class="chapter-detail">残った需要を oblivious routing で補う</p>

---
class: ac-proof ac-runtime ac-mirror-start
routeAlias: transport-idea
clicks: 2
level: 2
---

# 鏡像降下法で需要を満たすフローを求める

<AcMirrorOverview />

<!--
24:55–25:50　まず，入力の需要と目標の費用を示す．各反復では候補の費用に，その候補が満たしていない需要を運ぶ費用を足し，その和の劣勾配で次の候補を選ぶ．反復を終えてから候補を平均し，残った需要を運ぶフローを一度だけ加えて返す．
-->

---
class: ac-proof ac-runtime ac-main-detail ac-routing-intro ac-talk-readable ac-routing-statement
routeAlias: routing-intro
clicks: 2
level: 2
result: 12
---

# 準備　残った需要を運ぶ写像を用意する

<AcObliviousRoutingExample />

<div class="stmt stmt-def">

**定義12．** <span class="cite-cf"><a href="https://arxiv.org/pdf/2204.05874v2#page=12" target="_blank" rel="noopener">[Rozhoň et al. 2022，定義2.4]</a></span> 競合比 $\alpha\ge1$ の $\ell_1$ oblivious routing とは，任意の零和需要 $b$ に対し次を満たす線形写像 $R:\mathbb R^V\to\mathbb R^E$ である．
$$
\mathbf1^\top b=0\quad\Longrightarrow\quad B(Rb)=b,\qquad \|Rb\|_1\le\alpha\min_{Bf=b}\|f\|_1 .
$$

</div>

<div class="stmt stmt-thm">

**定理13．** 連結無向グラフでは $\alpha=\operatorname{polylog}n$ を達成できる．$R$ の構成，$R,R^\top$ の各適用はそれぞれ $\widetilde O(m)$ 演算である．<span class="cite-cf"><a href="https://arxiv.org/pdf/2204.05874v2#page=21" target="_blank" rel="noopener">[Rozhoň et al. 2022]</a></span>

</div>

<!--
25:50–27:10　両図で頂点の需要は同じである．左では，すべての零和需要を頂点3に接する2本の辺で運ぶ線形写像をあらかじめ選んだ．1クリックでそのフローを示す．2クリックで三角形全体での最小費用を示す．頂点1から少なくとも4を送り出す必要があり，直接の辺なら費用4で達成できる．この需要での費用比2と，定義12の全需要に対する上界を対応させる．
-->

---
class: ac-proof ac-runtime ac-main-detail ac-talk-readable ac-transport-statement
routeAlias: transport-correctness
clicks: 2
level: 2
result: 14
---

# 反復　候補を二つの費用で評価する

<AcMirrorCandidateCost />

<div class="stmt stmt-prop">

**命題14．** 各列の和が $0$ の需要 $Y$ と，競合比 $\alpha$ の写像 $R$（定義12）を与える．任意の候補 $F$ に対し，以下が成り立つ．
$$
J(F):=\|F\|_{1,2}+\|R(Y-BF)\|_{1,2},\qquad \min_F J(F)=\tau(Y),
$$
$$
B\bigl(F+R(Y-BF)\bigr)=Y,\qquad \|F+R(Y-BF)\|_{1,2}\le J(F).
$$

</div>

反復中は $J(F_j)$ で候補を評価し，最後に平均 $\bar F$ を補正して返す．<br>
初期値 $F_1=0$ での費用は $\tau(Y)\le a_0:=J(0)=\|RY\|_{1,2}\le\alpha\,\tau(Y)$ を満たす．

<!--
27:10–29:25　前ページと同じ1列の需要と同じ写像 R を使う．候補は直接の辺で3を送る．最初のクリックでは，需要からこの候補の正味流出量を引き，残りが (1,−1,0) であることを示す．次のクリックでは，その残りを2本の辺で運ぶ費用を候補の費用に加える．各反復ではこの J を評価し，劣勾配で次の候補を選ぶ．実際に需要を満たすよう補正して返すのは，反復後の平均である．
-->

---
class: ac-proof ac-runtime ac-talk-readable ac-mirror-step-statement
routeAlias: mirror-intro
level: 2
result: 15
---

# 反復　劣勾配から次の候補を求める


第 $j$ 回では，命題14の費用 $J(F)=\|F\|_{1,2}+\|R(Y-BF)\|_{1,2}$ に対し，次を満たす劣勾配 $g_j$ を求める．
$$
J(H)\ge J(F_j)+\langle g_j,H-F_j\rangle\qquad (\forall H).
$$

<div class="mirror-update">

$$
F_{j+1}=\operatorname*{arg\,min}_{\|F\|_{p,2}\le a_0}
\Bigl\{\underbrace{\gamma\langle g_j,F-F_j\rangle}_{\text{費用の変化を一次近似}}
+\underbrace{D_h(F,F_j)}_{\text{現在の候補からのずれ}}\Bigr\},
\qquad \gamma>0 .
$$
$$
D_h(F,F_j)=h(F)-h(F_j)-\langle\nabla h(F_j),F-F_j\rangle .
$$

</div>

ここで $a_0=\|RY\|_{1,2}$，$\ell=\max\{1,\log(2m)\}$，$p=1+1/\ell$ とし，次を用いる．
$$
\|F\|_{p,2}=\Bigl(\sum_e\|F_e\|_2^p\Bigr)^{1/p},\qquad h(F)=\tfrac{\ell}{2}\|F\|_{p,2}^2 .
$$

<div class="stmt stmt-prop">

**命題15．** 定理13の写像 $R$ を用いる．各回の劣勾配 $g_j$ と次の候補 $F_{j+1}$ は，$R,R^\top$ を各 $r$ 回適用し，合計 $\widetilde O(mr)$ 演算で求められる．更新は辺ごとの式で計算できる．

</div>

<!--
29:25–31:35　現在の候補でJの劣勾配を計算する．更新式の第1項が費用の一次近似，第2項が現在の候補からのずれを測る．両方の和を探索範囲で最小にする．近似の最小化は辺ごとの式で実行できる．
-->

---
class: ac-proof ac-runtime ac-talk-readable ac-mirror-guarantee
routeAlias: mirror-output
level: 2
result: 16
---

# 反復後　候補を平均して残った需要を補う

候補 $F_1,\ldots,F_N$ を平均し，残った需要を運ぶフローを加えて返す．
$$
\bar F=\frac1N\sum_{j=1}^N F_j,\qquad
\widehat F=\bar F+R(Y-B\bar F) .
$$

<div class="stmt stmt-lem">

**補題16．** $\mathbf1^\top Y=0$，$\|Y\|_{\rm F}=1$ とする．競合比 $\alpha$（定義12）と $0<\theta<1$ に対し，命題15の更新で次を選ぶ．
$$
F_1=0,\quad N=\left\lceil\frac{\mathrm e^2\alpha^2(1+\alpha)^2\ell}{\theta^2}\right\rceil,\qquad
\gamma=\frac{a_0}{\mathrm e(1+\alpha)}\sqrt{\frac{\ell}{N}} .
$$
このとき，平均と出力は次を満たす．
$$
J(\bar F)-\tau(Y)\le a_0\,\mathrm e(1+\alpha)\sqrt{\ell/N}\le\theta\,\tau(Y),
$$
$$
B\widehat F=Y,\qquad \|\widehat F\|_{1,2}\le J(\bar F)\le(1+\theta)\,\tau(Y).
$$

</div>

ここで $\ell=\max\{1,\log(2m)\}$ とし，命題14の $a_0=\|RY\|_{1,2}\le\alpha\,\tau(Y)$ を用いた．

<!--
31:35–32:50　N回の更新で得る評価は，候補F₁からF_Nの平均に対する費用の上界である．Nの選び方とa₀≤ατ(Y)を用いて，超過費用はθτ(Y)以下となる．命題14を平均に適用すると，出力が需要を満たし，実際の輸送費用はJ(F̄)以下になる．
-->

---
class: ac-proof ac-runtime ac-talk-readable ac-capacity-statement
result: 17
title: フローから辺容量を決める
level: 2
---

# Alg. 2 が Alg. 1 に返す辺容量

補題16で求めたフローを $\widehat F$ とし，その輸送費用を $s=\sum_e\|\widehat F_e\|_2$ とする．

<div class="return-example">
  <figure>
    <figcaption>候補の補正例　各辺の輸送費用の比</figcaption>
    <svg viewBox="0 0 300 97" role="img" aria-label="フローの大きさの比．頂点1から2へ3，1から3へ1，3から2へ1．">
      <g class="via"><path d="M48 68 L137 26 M127 26 L137 26 L132 35 M163 26 L253 68 M247 59 L253 68 L242 68"/><text x="84" y="44">1</text><text x="215" y="44">1</text></g>
      <g class="direct"><path d="M50 77 H249 M239 72 L249 77 L239 82"/><text x="150" y="70">3</text></g>
      <g class="vertices"><circle cx="34" cy="77" r="13"/><circle cx="266" cy="77" r="13"/><circle cx="150" cy="19" r="13"/><text x="34" y="78">1</text><text x="266" y="78">2</text><text x="150" y="20">3</text></g>
    </svg>
  </figure>
  <div class="share"><div>辺 <Katex expr="\{1,2\}" /> が費用の <Katex expr="\tfrac{3}{3+1+1}=\tfrac35" /> を占める．</div><strong>この辺に，今回の総容量の <Katex expr="3/5" /> を配分する．</strong></div>
</div>

<div class="rule">

$$
z_{t,e}
=\underbrace{\theta\,s^2}_{\text{今回の総容量}}\times
 \underbrace{\tfrac{\|\widehat F_e\|_2}{s}}_{\text{辺 }e\text{ の費用の割合}}
=\theta s\,\|\widehat F_e\|_2 .
$$

</div>

この配分では，輸送費用 $s$ が小さいほど総容量 $\theta\,s^2$ も小さい．

<div class="stmt stmt-prop">

**命題17．** 定数 $0<\theta<1$，$c>0$ に対し，$T=O_\theta(\log n)$ とする．Alg. 2 は各回 $\widetilde O_{\theta,c}(m)$ 演算で終了し，確率 $1-n^{-c}$ 以上で全回の $z_t$ が $X_t$ に対する$(\beta,C_0)$-応答を定める．
$$
\text{期待利得}\ \ge\ \beta=\tfrac{\theta}{(1+\theta)^2},
\qquad
\text{総容量}\ \le\ \tfrac{C_0}{\mathsf{OPT}_{\rm AC}}=\tfrac{\theta(1+\theta)^2}{\mathsf{OPT}_{\rm AC}} .
$$

</div>

<!--
32:50–34:20　直前のスライドの出力は各辺のフローである．候補を補正した例と同じ比を使い，辺{1,2}には総容量の5分の3が割り当たることを示す．図は配分規則の例である．フローのノルムに比例させる配分を圧縮した需要に適用する．期待利得の目標値を θ/(1+θ) と置くと，比例係数はθsである．全辺で足すとθs²になるので，輸送費用の近似が総容量の保証につながる．命題17は元の混合戦略X_tに対する保証であり，次のページでその4条件を示す．
-->

---
class: ac-proof ac-runtime ac-talk-readable
routeAlias: response-correctness
level: 2
result: 18
---

# 応答の4条件を確認する

<div class="stmt stmt-prop">

**命題18．** 精度 $0<\theta<1$ とし，需要 $Y$ は補題11の正規化と全頂点対の距離条件を満たすとする．$BF=Y$，$s=\|F\|_{1,2}\le(1+\theta)\,\tau(Y)$ を満たすフローから $z_e=\theta s\|F_e\|_2$，$M=I-(I+L(z))^{-1}$ を定めると，以下が成り立つ．
$$
\begin{aligned}
0\preceq M&\preceq P, &
 M&\preceq L(z),\\
\sum_e z_e&\le \frac{\theta(1+\theta)^2}{\mathsf{OPT}_{\mathrm{AC}}}, &
\operatorname{tr}(X_tM)&\ge\frac{\theta}{(1+\theta)^2}.
\end{aligned}
$$

</div>

**総容量．** 補題10の $\bigl[\tau(Y)\bigr]^2\le1/\mathsf{OPT}_{\mathrm{AC}}$ を，$\sum_e z_e=\theta\,s^2$ に用いる．

**期待利得．** 圧縮後の需要でも，すべての頂点対で距離の二乗を比較できる．
$$
\frac{\theta}{1+\theta}\le\operatorname{tr}(Y^\top M Y)
\le(1+\theta)\operatorname{tr}(X_tM).
$$

<!--
上段の行列不等式は応答の行列に関する補題．下段の総容量は輸送費の近似から評価する．トレースの比較は，二乗距離を非負の係数で足した式に基づく．
-->

---
layout: section
class: seminar-chapter
routeAlias: chapter-guarantee
level: 1
---

<div class="chapter-number">第5章</div>

# 近似保証と計算量

<p class="chapter-detail">最終配分の精度，総演算数，成功確率</p>

---
class: ac-proof ac-runtime ac-talk-readable
routeAlias: summary
result: 19
title: 正当性　最終配分の近似比
level: 2
---

# 最終配分の近似比

<div class="stmt stmt-cor">

**系19．** $0<\theta<1$ とし，命題8で精度 $\theta$ の $\eta,T$ を選ぶ．全反復で需要が補題11の条件を満たせば，出力 $w\in\Delta_E$ は次式を満たす．

$$
\lambda_2(L(w))\ge\frac{1-\theta}{(1+\theta)^4}\,\mathsf{OPT}_{\mathrm{AC}} .
$$

</div>

**目標の精度．** $0<\varepsilon<1$ に対し，命題17で $\theta=\varepsilon/5$ と選ぶと，
$$
(1-\theta)\,\frac{\beta}{C_0}
=\frac{1-\theta}{(1+\theta)^4}\ge 1-5\theta=1-\varepsilon .
$$


<!--
37:20–39:10　系19に θ=ε/5 を代入して，最終配分の近似比を示す．
-->

---
class: ac-proof ac-runtime ac-talk-readable ac-demand-count
routeAlias: running-time
title: 圧縮した需要行列の計算
level: 2
---

# 圧縮した需要行列の計算

第 $t$ 回に引き継ぐ応答の情報は，辺容量 $(z_1,\ldots,z_{t-1})$ だけである．<br>
需要行列 $Y$ は，$X_t^{1/2}\Omega$ の正の定数倍 $e^{-\eta S_{t-1}/2}P\Omega$ の近似を正規化して得る．

<div class="demand-calculation">
  <p>行列 <Katex expr="P\Omega" /> の列 <Katex expr="u" /> ごとに，次数 <Katex expr="k" /> の <strong>Taylor 近似</strong>を計算する．<span class="cite-cf"><a href="https://doi.org/10.1145/2837020" target="_blank" rel="noopener">[Arora, Kale 2016，補題7.4]</a></span></p>
  <Katex display expr="v_0=u,\quad v_j=S_{t-1}v_{j-1}\ (1\le j\le k),\qquad e^{-\eta S_{t-1}/2}u\approx\sum\nolimits_{j=0}^k\tfrac{(-\eta/2)^j}{j!}v_j." />
</div>

<div class="demand-calculation">
  <p><strong>積 <Katex expr="S_{t-1}v" /> の計算</strong>では，保存した辺容量 <Katex expr="z_s" /> から <Katex expr="M_sv" /> を求めて足す．</p>
  <Katex display expr="S_{t-1}v=\sum\nolimits_{s=1}^{t-1}M_sv,\qquad u_s=(I+L(z_s))^{-1}v,\qquad M_sv=v-u_s." />
  <p>逆行列を掛けた値 <Katex expr="u_s" /> は，線形方程式 <Katex expr="(I+L(z_s))u_s=v" /> を解いて求める．</p>
</div>

<div class="system-count">
  <p>第 <Katex expr="t" /> 回は <Katex expr="r" /> 列で，列ごとの積は高々 <Katex expr="k" /> 回，積ごとの方程式は <Katex expr="t-1" /> 本である．</p>
  <Katex display expr="S:=\sum\nolimits_{t=1}^T rk(t-1)=rk\,\tfrac{T(T-1)}{2}=O_\varepsilon(\log^4 n)\qquad\bigl(T,r,k=O_\varepsilon(\log n)\bigr)." />
</div>

<!--
39:10–41:10　保存した辺容量からこの回の需要を作る．Taylor 多項式の項は Sₜ₋₁ との積を繰り返して得る．必要な Mₛv の計算では，過去の辺容量 zₛ から係数行列を定め，線形方程式を1本解く．全反復での本数の上界を S とする．同じ係数行列でも右辺ごとに数え，近似解を得るための試行数は次ページで掛ける．
-->

---
class: ac-proof ac-runtime ac-talk-readable ac-fixed-total
routeAlias: total-work
result: 20
level: 2
---

# 方程式の本数から総演算数を求める

<div class="stmt stmt-lem">

**補題20．** <span class="cite-cf"><a href="https://arxiv.org/pdf/1102.4842v4#page=9" target="_blank" rel="noopener">[Koutis, Miller, Peng 2011，補題4.3・4.5の系]</a></span>　$z\ge0$，$b\in\mathbb R^V$，$0<\nu<1$ とする．$Q=I+L(z)$，$x^\star=Q^{-1}b$，$\|v\|_Q^2=v^\top Qv$ とおく．次を満たす候補 $x$ を計算できる．
$$
\text{1試行の演算数}\ \le B_\nu=\widetilde O(m\log(2/\nu)),\qquad
\Pr\!\left[\|x-x^\star\|_Q\le\nu\|x^\star\|_Q\right]\ge\tfrac34 .
$$

</div>

各方程式で独立に $h$ 回試し，Alg. 2 の各呼び出しで鏡像降下法を $N$ 回反復する．

| 操作 | 回数の上界 | 1回の演算数 |
| --- | ---: | ---: |
| 写像 $R$ の構成 | $1$ | $\widetilde O(m)$ |
| 線形方程式の候補を計算・比較 | $S\times h$ | $O(B_\nu+m)$ |
| フローの更新・補正と辺容量の計算 | $T(N+1)$ | $\widetilde O(mr)$ |

精度 $\varepsilon$ が定数なら，$S,h,T,N,r,\log(2/\nu)$ はすべて $\log n$ のべきで上から抑えられる．表の各行の積を足すと，**合計は $\widetilde O_\varepsilon(m)$ 演算**となる．

<!--
41:10–43:10　表の各行で回数と1回の演算数を掛けて足す．次のページで1本あたりの試行数を選ぶ．
-->

---
class: ac-proof ac-runtime ac-talk-readable ac-fixed-total
routeAlias: closing
level: 2
---

# 全反復が成功する確率は $2/3$ 以上

各方程式で，左辺が最小の候補を選ぶ．右辺より，この候補の誤差も最小である．
$$
\tfrac12 x^\top Qx-b^\top x
=\tfrac12\|x-x^\star\|_Q^2-\tfrac12 b^\top x^\star .
$$

| 計算 | 1回の失敗確率 | 全反復での上界 |
| --- | ---: | ---: |
| 需要の近似（ガウス行列） | $\le 1/(6T)$ | $T\cdot 1/(6T)=1/6$ |
| 線形方程式（$h$ 試行すべて失敗） | $\le (1/4)^h$（補題20） | $S\cdot 4^{-h}\le 1/6$ |

各確率は直前までの計算結果を条件とする． $h=\lceil\log_4(6\max\{1,S\})\rceil$ とすれば，確率 $1-1/6-1/6=2/3$ 以上で系19の条件が成り立つ．

<div class="stmt stmt-thm">

**定理5（再掲）．** 任意の連結無向グラフ（$n\ge2$ 頂点，$m$ 辺）と定数 $0<\varepsilon<1$ に対し，Alg. 1 は $\widetilde O_\varepsilon(m)$ 回の実数演算で次を満たす $w\in\Delta_E$ を返す．
$$
\Pr\!\left[\lambda_2(L(w))\ge(1-\varepsilon)\mathsf{OPT}_{\mathrm{AC}}\right]\ge\tfrac23 .
$$

</div>
<!--
43:10–45:00　同じ方程式の試行には独立な乱数を用いる．二種類の失敗の上界を足し，系19を適用する．
-->

---
class: refs reference-list
routeAlias: references
---

# 参考文献

<ul class="papers">
<li><a href="https://doi.org/10.1145/2837020" target="_blank" rel="noopener">[Arora, Kale 2016]</a> A Combinatorial, Primal-Dual Approach to Semidefinite Programs.</li>
<li><a href="https://doi.org/10.1007/BF01231769" target="_blank" rel="noopener">[Ball, Carlen, Lieb 1994]</a> Sharp Uniform Convexity and Smoothness Inequalities for Trace Norms.</li>
<li><a href="https://doi.org/10.1016/S0167-6377(02)00231-6" target="_blank" rel="noopener">[Beck, Teboulle 2003]</a> Mirror Descent and Nonlinear Projected Subgradient Methods for Convex Optimization.</li>
<li><a href="https://arxiv.org/pdf/1204.2136#page=6" target="_blank" rel="noopener">[Blocki, Blum, Datta, Sheffet 2012]</a> The Johnson–Lindenstrauss Transform Itself Preserves Differential Privacy.</li>
<li><a href="https://doi.org/10.1002/rsa.10073" target="_blank" rel="noopener">[Dasgupta, Gupta 2003]</a> An Elementary Proof of a Theorem of Johnson and Lindenstrauss.</li>
<li><a href="https://doi.org/10.1007/978-981-16-4095-7_4" target="_blank" rel="noopener">[Elbassioni, Makino 2022]</a> Oracle-Based Primal-Dual Algorithms for Packing and Covering Semidefinite Programs.</li>
<li><a href="https://dml.cz/handle/10338.dmlcz/101168" target="_blank" rel="noopener">[Fiedler 1973]</a> Algebraic Connectivity of Graphs.</li>
<li><a href="https://doi.org/10.1080/03081089008817967" target="_blank" rel="noopener">[Fiedler 1990]</a> Absolute Algebraic Connectivity of Trees.</li>
<li><a href="https://doi.org/10.1103/PhysRev.137.B1127" target="_blank" rel="noopener">[Golden 1965]</a> Lower Bounds for the Helmholtz Function.</li>
<li><a href="https://snap.stanford.edu/class/cs224w-readings/hagen91spectral.pdf#page=3" target="_blank" rel="noopener">[Hagen, Kahng 1992]</a> New Spectral Methods for Ratio Cut Partitioning and Clustering.</li>
<li><a href="https://doi.org/10.1145/3357713.3384284" target="_blank" rel="noopener">[Jiang, Lee, Song, Wong 2020]</a> An Improved Cutting Plane Method for Convex Optimization, Convex-Concave Games, and its Applications.</li>
<li><a href="https://arxiv.org/pdf/1102.4842v4#page=9" target="_blank" rel="noopener">[Koutis, Miller, Peng 2011]</a> A Nearly-m log n Time Solver for SDD Linear Systems.</li>
<li><a href="https://rdlyons.pages.iu.edu/prbtree/book_online.pdf" target="_blank" rel="noopener">[Lyons, Peres 2016]</a> Probability on Trees and Networks.</li>
<li><a href="https://doi.org/10.1145/3519935.3520074" target="_blank" rel="noopener">[Rozhoň, Grunau, Haeupler, Zuzic, Li 2022]</a> Undirected (1+ε)-Shortest Paths via Minor-Aggregates: Near-Optimal Deterministic Parallel and Distributed Algorithms.</li>
<li><a href="https://doi.org/10.1137/1.9781611974782.49" target="_blank" rel="noopener">[Sherman 2017]</a> Generalized Preconditioning and Undirected Minimum-Cost Flow.</li>
<li><a href="https://msp.org/pjm/1958/8-1/pjm-v8-n1-p14-s.pdf#page=5" target="_blank" rel="noopener">[Sion 1958]</a> On General Minimax Theorems.</li>
<li><a href="https://arxiv.org/pdf/cs/0607105v1#page=16" target="_blank" rel="noopener">[Spielman, Teng 2006]</a> Nearly-Linear Time Algorithms for Preconditioning and Solving Symmetric, Diagonally Dominant Linear Systems.</li>
<li><a href="https://cs-www.cs.yale.edu/homes/spielman/PAPERS/77143.pdf#page=26" target="_blank" rel="noopener">[Spielman, Teng 2014]</a> Nearly Linear Time Algorithms for Preconditioning and Solving Symmetric, Diagonally Dominant Linear Systems.</li>
<li><a href="https://doi.org/10.1137/S0036144504443821" target="_blank" rel="noopener">[Sun, Boyd, Xiao, Diaconis 2006]</a> The Fastest Mixing Markov Process on a Graph and a Connection to a Maximum Variance Unfolding Problem.</li>
<li><a href="https://www.math.cmu.edu/~af1p/Teaching/ATIRS/Papers/LRA/Thompson.pdf" target="_blank" rel="noopener">[Thompson 1965]</a> Inequality with Applications in Statistical Mechanics.</li>
<li><a href="https://arxiv.org/pdf/2110.15944#page=25" target="_blank" rel="noopener">[Zuzic et al. 2022]</a> Universally-Optimal Distributed Shortest Paths and Transshipment via Graph-Based ℓ₁-Oblivious Routing.</li>
</ul>

---
class: roomy ac-appendix-index
routeAlias: ac-details
---

# 付録　AAC の証明

<div class="grid grid-cols-2 gap-8">
<div>

**<AlgorithmLink to="paper-ext-courant">行列 MWU</AlgorithmLink>**

- <AlgorithmLink to="mwu-bound-proof">補題7　累積行列の固有値</AlgorithmLink>
- <AlgorithmLink to="paper-3-4">命題8　配分の近似保証</AlgorithmLink>

**<AlgorithmLink to="paper-4-1">応答行列と辺容量</AlgorithmLink>**

- <AlgorithmLink to="certificate">辺容量の配分式</AlgorithmLink>
- <AlgorithmLink to="response-matrix-detail">補題9　応答行列の性質</AlgorithmLink>
- <AlgorithmLink to="transport-bound-detail">補題10　最小輸送費用の上界</AlgorithmLink>

**<AlgorithmLink to="paper-4-2">需要の圧縮</AlgorithmLink>**

- <AlgorithmLink to="paper-a-1">二乗距離の確率評価</AlgorithmLink>

</div>
<div>

**<AlgorithmLink to="paper-4-8">ベクトル輸送と鏡像降下法</AlgorithmLink>**

- <AlgorithmLink to="transport-objective-detail">命題14　補正後の最小値</AlgorithmLink>
- <AlgorithmLink to="mirror-update-detail">命題15　更新式</AlgorithmLink>
- <AlgorithmLink to="mirror-bound-detail">補題16　輸送費用の誤差</AlgorithmLink>

**<AlgorithmLink to="paper-4-17">応答の期待利得</AlgorithmLink>**

- <AlgorithmLink to="payoff-from-flow">命題18　期待利得の下界</AlgorithmLink>

**<AlgorithmLink to="paper-4-3">計算量と成功確率</AlgorithmLink>**

- <AlgorithmLink to="compressed-demand-detail">需要行列の計算と失敗確率</AlgorithmLink>
- <AlgorithmLink to="sdd-cost">補題20　線形方程式の解法</AlgorithmLink>

</div>
</div>

---
class: ac-paper-statements
routeAlias: paper-ext-courant
title: 定理21　Courant–Fischer の定理
level: 2
---

<div class="stmt stmt-thm">

**定理21．** Courant–Fischer の定理． 実対称行列 $A\in\mathbb R^{n\times n}$ の固有値を $\lambda_1\le\cdots\le\lambda_n$ と並べる．任意の $1\le k\le n$ に対して以下が成り立つ．

$$
\lambda_k(A)=
\min_{\dim U=k}\ \max_{\substack{x\in U\\\|x\|_2=1}}x^\top Ax
=\max_{\dim U=n-k+1}\ \min_{\substack{x\in U\\\|x\|_2=1}}x^\top Ax .
$$

<span class="cite-cf"><a href="https://www.press.jhu.edu/books/title/10678/matrix-computations" target="_blank" rel="noopener">[Golub, Van Loan 2013，定理8.1.2]</a></span>

</div>

ラプラシアンは $L(w)\mathbf1=0$ を満たす．零和部分空間上で Rayleigh 商を最小化すると，次の表示を得る．

$$
\lambda_2(L(w))=\min_{\substack{\mathbf1^\top x=0\\\|x\|_2=1}}x^\top L(w)x .
$$

---
class: ac-paper-statements
routeAlias: paper-3-1
title: 補題22　行列指数関数のトレース（論文3.1）
level: 2
---

<div class="stmt stmt-lem">

**補題22．** 実対称行列 $H,N\in\mathbb R^{d\times d}$ と実数 $a\ge0$ をとる．$0\preceq N\preceq I$ ならば，次の不等式が成り立つ．

$$
\operatorname{tr} e^{H-aN}
\le \operatorname{tr}e^H-(1-e^{-a})\operatorname{tr}(N e^H).
$$

</div>

証明では，任意の実対称行列 $A,B$ に対する Golden–Thompson 不等式を用いる．

$$
\operatorname{tr}e^{A+B}\le \operatorname{tr}(e^A e^B).
$$

<span class="cite-cf"><a href="https://doi.org/10.1103/PhysRev.137.B1127" target="_blank" rel="noopener">[Golden 1965]</a> <a href="https://www.math.cmu.edu/~af1p/Teaching/ATIRS/Papers/LRA/Thompson.pdf#page=2" target="_blank" rel="noopener">[Thompson 1965，定理I]</a></span>

---
class: ac-paper-statements ac-paper-rate
routeAlias: paper-3-2
title: 補題7　各回の期待利得と累積行列（論文3.2）
level: 2
---

<div class="stmt stmt-lem">

**補題7（再掲）．** 正整数 $T$ と $\eta>0$ をとる．実対称行列 $M_t$ は，各 $t\in[T]$ で $M_t\mathbf1=0$，$0\preceq M_t\preceq P$ を満たすとする．ここで $P=I-\mathbf1\mathbf1^\top/n$ とする．

$$
S_0=0,\qquad S_t=\sum_{s=1}^{t}M_s,\qquad
X_t=\frac{P e^{-\eta S_{t-1}}P}{\operatorname{tr}(P e^{-\eta S_{t-1}}P)}.
$$

このとき，累積行列の第2最小固有値は次を満たす．

$$
\lambda_2(S_T)\ge
\frac{1-e^{-\eta}}{\eta}\sum_{t=1}^T\operatorname{tr}(X_tM_t)
-\frac{\log(n-1)}{\eta}.
$$

特に $\eta=\varepsilon>0$，$\beta>0$ とする．各回で $\operatorname{tr}(X_tM_t)\ge\beta$ ならば，十分大きな定数 $C>0$ に対し次が成り立つ．

$$
T\ge\frac{C\log n}{\beta\varepsilon^2}
\quad\Longrightarrow\quad S_T\succeq (1-\varepsilon)\beta T P .
$$

</div>

---
class: ac-proof ac-runtime ac-mwu-proof
routeAlias: mwu-bound-proof
title: 補題7の証明
level: 2
---

<div class="cite-cf absolute top-3 right-14 leading-tight">行列 MWU の解析　<a href="https://doi.org/10.1145/2837020" target="_blank" rel="noopener">[Arora, Kale 2016，§3]</a></div>

**各回の評価．** 累積行列を $S_t=\sum_{s=1}^t M_s$ とする．$S_t\mathbf1=0$ より，定数ベクトルの寄与 $1$ を除く．

$$
\Psi_t=\operatorname{tr}(e^{-\eta S_t})-1,\qquad
\Psi_{t-1}X_t=e^{-\eta S_{t-1}}-\frac{\mathbf1\mathbf1^\top}{n}.
$$

補題22に $(H,N,a)=(-\eta S_{t-1},M_t,\eta)$ を代入し，$M_t\mathbf1=0$ と $c=1-e^{-\eta}$ を用いる．

$$
\Psi_t \le \Psi_{t-1}-c\,\operatorname{tr}(M_t e^{-\eta S_{t-1}}) =\Psi_{t-1}\bigl(1-c\,\operatorname{tr}(X_tM_t)\bigr).\tag{7.1}
$$

**全反復の評価．** 式 (7.1) を繰り返し，$\Psi_0=n-1$ と $1-y\le e^{-y}$ を用いる．

$$
e^{-\eta\lambda_2(S_T)}
\le \Psi_T=\sum\nolimits_{j=2}^n e^{-\eta\lambda_j(S_T)}
\le (n-1)\exp\!\left(-c\sum\nolimits_{t=1}^T\operatorname{tr}(X_tM_t)\right).\tag{7.2}
$$

両端の対数を取ると，補題7の下界を得る．

$$
\lambda_2(S_T)\ge
\frac{1-e^{-\eta}}{\eta}\sum_{t=1}^{T}\operatorname{tr}(X_t M_t)
-\frac{\log(n-1)}{\eta}.\qquad\square
$$

<AlgorithmLink :to="7" class="proof-step">補題7の証明　›　累積行列の固有値の下界</AlgorithmLink>

<!--
定数ベクトルの方向では行列指数関数の固有値は1なので，正規化の分母は Ψₜ₋₁ となる．Mₜ1=0 より，Mₜ と定数ベクトルへの射影との積は零行列である．したがって式 (7.1) のトレースは Ψₜ₋₁ tr(XₜMₜ) に等しい．各因子は正であり，積を取って式 (7.2) を得る．−ηで割ると不等号の向きが反転する．
-->

---
class: ac-paper-statements
routeAlias: paper-3-4
title: 命題8　応答から得る近似保証（論文3.4）
level: 2
---

<div class="stmt stmt-prop">

**命題8（再掲）．** 任意の $\varepsilon>0$ に対し定数 $C_\varepsilon>0$ が存在する．$0<\beta\le1$，$C_0>0$ とし，Alg. 1 で $\eta=\varepsilon$，$T=\lceil C_\varepsilon\log n/(\beta\varepsilon^2)\rceil$ とおく．

各回で，辺容量 $z_t\ge0$ とラプラシアン $M_t$ が次の四条件をすべて満たすとする．

$$
0\preceq M_t\preceq P,\quad M_t\preceq L(z_t),\quad
\operatorname{tr}(X_tM_t)\ge\beta,\quad
\sum_e z_{t,e}\le C_0/\mathsf{OPT}_{\rm AC}.
$$

容量の和 $s=\sum_{t,e}z_{t,e}$ は正であり，正規化した配分は次の保証を満たす．

$$
w=\frac{\sum_{t=1}^T z_t}{s}\in\Delta_E,
\qquad
\lambda_2(L(w))\ge(1-\varepsilon)\frac{\beta}{C_0}\mathsf{OPT}_{\rm AC}.
$$

</div>

---
class: ac-paper-statements
routeAlias: paper-4-1
title: 命題23　各回の応答の構成（論文4.1）
level: 2
---

<div class="stmt stmt-prop">

**命題23．** 任意の定数 $\theta>0$ に対し，行列 MWU の各回で，混合戦略 $X_t$ に対する $(\beta,C_0)$-応答を高確率で構成する乱択アルゴリズムが存在する．期待計算時間は $\widetilde O(m)$ であり，応答の定数は次の通りである．

$$
\beta=\frac{\theta}{(1+\theta)^2},\qquad C_0=\theta(1+\theta)^2.
$$

</div>

応答を決める辺容量を $z\in\mathbb R_{\ge0}^E$，応答行列を $M=I-(I+L(z))^{-1}$ とする．定義6の条件を再掲する．

$$
0\preceq M\preceq P,\quad M\preceq L(z),\quad
\operatorname{tr}(X_tM)\ge\beta,\quad
\sum_e z_e\le\frac{C_0}{\mathsf{OPT}_{\rm AC}}.
$$

本編の命題17では各試行を打ち切り，各回の演算数にも上界を設ける．

---
class: ac-paper-statements
routeAlias: paper-4-14
title: 命題24・補題9　輸送から定まる辺容量と応答行列（論文4.14・4.15）
level: 2
---

<div class="stmt stmt-prop">

**命題24．** 精度 $\theta>0$ と非零のフロー $F\in\mathbb R^{E\times[r]}$ を与え，$s=\sum_e\|F_e\|_2$ とおく．以下の問題の最適解は $z_e=\theta s\|F_e\|_2$ であり，最適値は $\theta\,s^2$ である．
$$
\min_{z\ge0}\ \sum_e z_e
\quad\text{subject to}\quad
z_e=0\ \Longrightarrow\ F_e=0,\qquad
\sum_{e:z_e>0}\frac{\|F_e\|_2^2}{z_e}\le\frac1\theta.
$$

</div>

<div class="stmt stmt-lem">

**補題9（再掲）．** 任意の $z\in\mathbb R_{\ge0}^E$ に対し，$L(z)=B\operatorname{diag}(z)B^\top$，$P=I-\mathbf1\mathbf1^\top/n$ とおく．応答行列 $M$ はラプラシアンであり，次を満たす．
$$
M=I-(I+L(z))^{-1},\qquad 0\preceq M\preceq P,\qquad M\preceq L(z).
$$

</div>

---
class: ac-proof ac-runtime ac-talk-readable
routeAlias: certificate
title: 総容量が最小となる辺容量の導出
level: 2
---

<AlgorithmLink to="response-capacity-rule" class="proof-step">Alg. 2　›　辺容量の配分式</AlgorithmLink>

**総容量の下界．** 非零のフロー $H\in\mathbb R^{E\times[r]}$ の費用を $s=\sum_e\|H_e\|_2$ とし，$k>0$ とする．非負の容量 $c$ は，$H_e\ne0$ の辺で $c_e>0$ を満たすとする．Cauchy–Schwarz の不等式より，
$$
s^2=\left(\sum_{e:c_e>0}\sqrt{c_e}\,\frac{\|H_e\|_2}{\sqrt{c_e}}\right)^2
\le\left(\sum_e c_e\right)\sum_{e:c_e>0}\frac{\|H_e\|_2^2}{c_e}.
$$
従って右端の和 $\sum_{e:c_e>0}\|H_e\|_2^2/c_e$ が $1/k$ 以下なら，総容量は $k\,s^2$ 以上である．

**等号を達成する配分．** 各辺の容量を $z_e=ks\|H_e\|_2$ とすれば，
$$
\sum_{e:z_e>0}\frac{\|H_e\|_2^2}{z_e}=\frac{1}{ks}\sum_e\|H_e\|_2=\frac1k,\qquad
\sum_e z_e=k\,s^2 .
$$
この配分が上の下界を達成する．圧縮前は $k=\beta/(1-\beta)$，Alg. 2 では $k=\theta$ とする．

<!--
所与のフローに対し，エネルギーの和が 1/k 以下である全ての配分の中で総容量が最小になる．非零の辺では候補の容量は厳密に正であり，等式の分母も正になる．
-->

---
class: ac-proof ac-runtime ac-talk-readable
routeAlias: response-matrix-detail
title: 応答行列の固有値と非対角成分の符号
level: 2
---

<AlgorithmLink :to="9" class="proof-step">補題9　›　応答行列の性質</AlgorithmLink>

**固有値．** 非負の辺容量 $z$ に対し，$L=L(z)$，$M=I-(I+L)^{-1}$ とする．$Lu=\lambda u$ ならば
$$
Mu=\frac{\lambda}{1+\lambda}u,\qquad
0\le\frac{\lambda}{1+\lambda}\le\min\{1,\lambda\}.
$$
また $M\mathbf1=0$ なので，$0\preceq M\preceq P$ と $M\preceq L$ が従う．

**非対角成分．** 頂点 $v$ に対し $(I+L)x=\mathbf e_v$ を解く．頂点 $u$ で最小成分を取ると，$z_{uj}\ge0$ と $x_u\le x_j$ より，
$$
0\le(\mathbf e_v)_u=x_u+\sum_j z_{uj}(x_u-x_j)\le x_u .
$$
従って $(I+L)^{-1}$ の第 $v$ 列は成分ごとに非負である．よって $M$ の非対角成分はすべて非正であり，対称性・行和零と合わせてラプラシアンである．

<!--
ここで z_{uj} は頂点 u,j 間の容量で，辺がなければ零とする．非対角成分の評価を全ての v について適用する．
-->

---
class: ac-paper-statements
routeAlias: paper-4-16
title: 補題25　需要を満たすフローの最小エネルギー（論文4.16）
level: 2
---

接続行列を $B$ とし，非負の辺容量 $z$ に対して $L=B\operatorname{diag}(z)B^\top$ とおく．記号 $L^+$ は $L$ の Moore–Penrose 逆行列を表す．

<div class="stmt stmt-lem">

**補題25．** 需要行列 $Y\in\mathbb R^{V\times[r]}$ の各列が $L$ の像に属すると仮定し，$\Phi=L^+Y$ とおく．このとき，以下の最小値が得られる．
$$
\min_{\substack{H\in\mathbb R^{E\times[r]},\ BH=Y\\ H_e=0\ \ (z_e=0)}}
\sum_{e:z_e>0}\frac{\|H_e\|_2^2}{z_e}
=\operatorname{tr}(\Phi^\top L\Phi)
=\operatorname{tr}(Y^\top L^+Y).
$$
この最小値を達成するフローは $H^\star=\operatorname{diag}(z)B^\top L^+Y$ で与えられる．

</div>

Thomson の原理を各列に適用する．<span class="cite-cf"><a href="https://rdlyons.pages.iu.edu/prbtree/book_online.pdf" target="_blank" rel="noopener">[Lyons, Peres 2016，§2.4，p.35]</a></span>

---
class: ac-paper-statements
routeAlias: paper-4-6
title: 補題10　最小輸送費用の上界（論文4.6）
level: 2
---

頂点と辺の接続行列を $B$ とする．需要行列 $Y\in\mathbb R^{V\times[r]}$ を満たすフローと，その最小輸送費用は次で与えられる．

$$
BF=Y,\quad F\in\mathbb R^{E\times[r]},\qquad
\tau(Y)=\min_{BF=Y}\sum_{e\in E}\|F_e\|_2.
$$

<div class="stmt stmt-lem">

**補題10（再掲）．** 各列の和が零で $\|Y\|_{\mathrm F}=1$ を満たす任意の需要行列について，最小輸送費用の二乗は AAC の最適値の逆数以下である．

$$
\bigl[\tau(Y)\bigr]^2\le\frac{1}{\mathsf{OPT}_{\rm AC}},
\qquad \mathsf{OPT}_{\rm AC}=\max_{w\in\Delta_E}\lambda_2(L(w)).
$$

</div>

---
class: ac-proof ac-runtime ac-talk-readable ac-current-bound
routeAlias: transport-bound-detail
title: 最適配分の電流による輸送費用の評価
level: 2
---

<AlgorithmLink :to="10" class="proof-step">補題10　›　最小輸送費用の上界</AlgorithmLink>

**需要を満たすフロー．** AC を最大にする辺容量を $w^\star$，$L_\star=L(w^\star)$ とする．需要行列 $D$ の第 $j$ 列を $d_j$ とし，電位 $p_j$ を $L_\star p_j=d_j$，$\mathbf1^\top p_j=0$ で定める．辺 $e$ の向きを $u\to v$ とし，各辺の電流を並べた列を $h_j$ とする．
$$
(h_j)_e=w^\star_e\bigl(p_j(u)-p_j(v)\bigr),
\qquad B h_j=L_\star p_j=d_j .
$$

**輸送費用の上界．** これらを並べた $H=(h_1,\ldots,h_r)$ は $BH=D$ を満たす．$\sum_e w^\star_e=1$ と Cauchy–Schwarz の不等式より，
$$
\bigl[\tau(D)\bigr]^2\le\Bigl(\sum_e\|H_e\|_2\Bigr)^2
\le\sum_{e:\,w^\star_e>0}\frac{\|H_e\|_2^2}{w^\star_e}
=\sum_j p_j^\top L_\star p_j .
$$
各 $p_j$ は零和なので $\|d_j\|_2=\|L_\star p_j\|_2\ge\lambda_2(L_\star)\|p_j\|_2$ である．従って，
$$
\sum_j p_j^\top L_\star p_j=\sum_j p_j^\top d_j \le \frac{\sum_j\|d_j\|_2^2}{\lambda_2(L_\star)}
=\frac{\|D\|_{\rm F}^2}{\mathsf{OPT}_{\rm AC}}=\frac1{\mathsf{OPT}_{\rm AC}} .
$$

<div class="cite-cf absolute top-3 right-14 leading-tight">電気回路のフロー　<a href="https://rdlyons.pages.iu.edu/prbtree/book_online.pdf" target="_blank" rel="noopener">[Lyons, Peres 2016，第2章]</a></div>

<!--
連結グラフの一様配分では AC が正なので，最適配分でも λ₂(L★)>0 である．したがって各零和需要 d_j に対し，零和の電位 p_j が一意に存在する．辺容量を電気回路のコンダクタンスと見て，電位差に掛けた値を辺のフローとする．容量が0の辺では H_e=0 である．エネルギーの等式は H の定義と L★=B diag(w★) Bᵀ から従う．比較に使うのは需要を満たすフローの一例であり，最小輸送費用はその費用以下である．
-->

---
class: ac-paper-statements
routeAlias: paper-4-2
title: 補題11　圧縮した需要行列（論文4.2）
level: 2
---

<div class="stmt stmt-lem">

**補題11（再掲）．** 任意の定数 $\theta>0$ に対し定数 $C_\theta>0$ が存在する．混合戦略 $X\in\mathcal X$ と $0<\delta<1$ から，乱択アルゴリズムにより $r=\lceil C_\theta\log(n/\delta)\rceil$ 列の需要行列 $Y\in\mathbb R^{V\times[r]}$ を得る．確率 $1-\delta$ 以上で，以下が同時に成り立つ．

$$
\mathbf1^\top Y=0,\qquad \|Y\|_{\mathrm F}=1,
$$
$$
(1-\theta)b_{uv}^\top X b_{uv}
 \le \|Y_u-Y_v\|_2^2
 \le (1+\theta)b_{uv}^\top X b_{uv}\qquad(u,v\in V).
$$

</div>

ここで $b_{uv}=\mathbf e_u-\mathbf e_v$ とし，$Y_u$ は第 $u$ 行とする．ガウス行列による Johnson–Lindenstrauss 変換を用いる．<span class="cite-cf"><a href="https://arxiv.org/pdf/1204.2136#page=6" target="_blank" rel="noopener">[Blocki et al. 2012，定理2.4]</a></span>

---
class: ac-paper-statements
routeAlias: paper-a-1
title: 補題26　ガウス行列による次元圧縮（論文A.1・A.2）
level: 2
---

正整数 $r$ に対し，$\Omega\in\mathbb R^{V\times[r]}$ の各成分を独立に $N(0,1/r)$ から選ぶ．

<div class="stmt stmt-lem">

**補題26．** 所与の $x\in\mathbb R^V$ と $0<\gamma<1/2$ に対し，圧縮後の二乗ノルムは次の確率評価を満たす．

$$
\Pr\!\left[
 \left|\|\Omega^\top x\|_2^2-\|x\|_2^2\right|>\gamma\|x\|_2^2
\right]\le 2e^{-r\gamma^2/8}.
$$

</div>

<span class="cite-cf"><a href="https://arxiv.org/pdf/1204.2136#page=6" target="_blank" rel="noopener">[Blocki, Blum, Datta, Sheffet 2012，定理2.4]</a></span>

<div class="stmt stmt-cor">

**系27．** 所与の有限集合 $\mathcal V\subseteq\mathbb R^V$ に対し，すべての $x\in\mathcal V$ で次の不等式が同時に成り立つ確率は $1-2|\mathcal V|e^{-r\gamma^2/8}$ 以上である．

$$
(1-\gamma)\|x\|_2^2\le\|\Omega^\top x\|_2^2\le(1+\gamma)\|x\|_2^2 .
$$

</div>

---
class: ac-paper-statements
routeAlias: paper-4-8
title: 定理13　Oblivious routing の構成と適用（論文4.8）
level: 2
---

<div class="stmt stmt-lem">

**定理13（再掲）．** 連結無向グラフ $G=(V,E)$ から，競合比 $\alpha=\operatorname{polylog}n$ の線形写像 $R:\mathbb R^V\to\mathbb R^E$ を決定的に構成できる．任意の零和需要 $b$ について，次が成り立つ．

$$
BRb=b,\qquad \|Rb\|_1\le\alpha\min_{Bf=b}\|f\|_1.
$$

実数演算モデルでは，構成に $\widetilde O(m)$ 演算を使い，以下の積をそれぞれ1回 $\widetilde O(m)$ 演算で厳密に計算できる．

$$
b\longmapsto Rb,\qquad f\longmapsto R^\top f.
$$

</div>

<span class="cite-cf"><a href="https://arxiv.org/pdf/2204.05874v2#page=21" target="_blank" rel="noopener">[Rozhoň et al. 2022，定理3.16・4.1，§6，Fact B.12]</a></span>

---
class: ac-paper-statements
routeAlias: paper-4-9
title: 命題14　補正を含む輸送費用の最小化（論文4.9）
level: 2
---

各列の和が零の需要行列を $Y\in\mathbb R^{V\times[r]}$ とする．任意の $F\in\mathbb R^{E\times[r]}$ に対し，$\|F\|_{1,2}=\sum_{e\in E}\|F_e\|_2$ とおく．

<div class="stmt stmt-prop">

**命題14（再掲）．** 競合比 $\alpha$ の線形 $\ell_1$ oblivious routing を $R$ とする．候補 $F$ の費用と，残った需要 $Y-BF$ を $R$ で運ぶ費用の和を次で定める．

$$
J(F)=\|F\|_{1,2}+\|R(Y-BF)\|_{1,2}.
$$

このとき，候補全体での最小値は，需要を満たすフローの最小輸送費用に一致する．

$$
\min_{F\in\mathbb R^{E\times[r]}}J(F)
=\min_{H:\,BH=Y}\|H\|_{1,2}=\tau(Y).
$$

</div>

---
class: ac-proof ac-runtime ac-talk-readable
routeAlias: transport-objective-detail
title: ベクトル需要の費用と補正後の最小値
level: 2
---

<AlgorithmLink :to="14" class="proof-step">命題14　›　候補の評価</AlgorithmLink>

**ベクトル需要の費用．** 需要 $Y$ の各列の和は零とする．接続行列の列 $b_e$ は辺 $e$ に1単位を流せば運べる．定義12より $\|Rb_e\|_1\le\alpha$ である．最小費用フロー $F^\star$ を用いると，
$$
\begin{aligned}
\|RY\|_{1,2}
&=\Big\|\sum_e(Rb_e)F^\star_e\Big\|_{1,2}
\le\sum_e\|Rb_e\|_1\,\|F^\star_e\|_2
\le\alpha\,\tau(Y).
\end{aligned}
$$
また $BRY=Y$ なので，$\tau(Y)\le\|RY\|_{1,2}$ である．

**補正後の最小値．** 候補 $F$ を $\widehat F=F+R(Y-BF)$ に補正する．<span class="cite-cf"><a href="https://arxiv.org/pdf/2110.15944#page=25" target="_blank" rel="noopener">[Zuzic et al. 2022，§6]</a></span>
$$
\begin{aligned} B\widehat F &= BF+(Y-BF)=Y,\\
\tau(Y)&\le\|\widehat F\|_{1,2}\le\|F\|_{1,2}+\|R(Y-BF)\|_{1,2}=J(F). \end{aligned}
$$
一方，$BF^\star=Y$ より $J(F^\star)=\|F^\star\|_{1,2}=\tau(Y)$ であり，等号が達成される．

<!--
上の展開では，Rb_e は列ベクトル，F★_e は行ベクトルであり，両者の積は外積である．補正には各列の零和性と BRb=b を用いる．写像 R の定義と構成の出典は定義12・定理13にある．
-->

---
class: ac-paper-statements
routeAlias: paper-2-2
title: 補題28　Hölder の不等式（論文2.2）
level: 2
---

<div class="stmt stmt-lem">

**補題28．** 正整数 $d$ と $x,y\in\mathbb R^d$ をとる．指数 $1\le p,q\le\infty$ が $1/p+1/q=1$ を満たすとき，次の不等式が成り立つ．

$$
|\langle x,y\rangle|\le \|x\|_p\,\|y\|_q .
$$

ここで $1/\infty=0$ とする．

</div>

有限の $p$ と $p=\infty$ に対するノルムは，それぞれ次で定義する．

$$
\|x\|_p=\left(\sum_{i=1}^d|x_i|^p\right)^{1/p},
\qquad
\|x\|_\infty=\max_{1\le i\le d}|x_i|.
$$

---
class: ac-paper-statements ac-paper-norm
routeAlias: paper-4-10
title: 補題29・補題30　ノルムの比較と劣勾配（論文4.10・4.11）
level: 2
---

行列 $F\in\mathbb R^{E\times[r]}$ の辺 $e$ に対応する行を $F_e$ とし，$k\ge1$ に対して $\|F\|_{k,2}:=(\sum_{e\in E}\|F_e\|_2^k)^{1/k}$ とおく．

<div class="stmt stmt-lem">

**補題29．** 辺数 $m$ に対して $\ell=\max\{1,\log(2m)\}$，$p=1+1/\ell$，$q=1+\ell$ とおく．任意の $F$ について次が成り立つ．
$$
\|F\|_{p,2}\le\|F\|_{1,2}\le\mathrm e\,\|F\|_{p,2}.
$$

</div>

<div class="stmt stmt-lem">

**補題30．** 接続行列を $B$，競合比 $\alpha$ の線形 oblivious routing を $R$，需要を $Y$ とする．任意の $F$ について，費用 $J(F)=\|F\|_{1,2}+\|R(Y-BF)\|_{1,2}$ の劣勾配を次で与えられる．
$$
g(F)=\mathcal N(F)-B^\top R^\top\mathcal N\bigl(R(Y-BF)\bigr)\in\partial J(F),
\qquad \|g(F)\|_{q,2}\le\mathrm e(1+\alpha).
$$
ここで $\mathcal N(H)_e$ は，$H_e\ne0$ なら $H_e/\|H_e\|_2$，$H_e=0$ なら零ベクトルである．

</div>

---
class: ac-paper-statements
routeAlias: paper-4-13
title: 命題15　鏡像降下の更新式と演算数（論文4.13）
level: 2
---

辺数を $m$，需要の列数を $r$ とする．$\ell=\max\{1,\log(2m)\}$，$p=1+1/\ell$，$q=1+\ell$，$a_0=\|RY\|_{1,2}$ とし，$h(F)=\ell\|F\|_{p,2}^2/2$ を用いる．

<div class="stmt stmt-prop">

**命題15（再掲）．** 第 $j$ 回の候補を $F_j$，費用の劣勾配を $g_j$，更新係数を $\gamma>0$ とし，$D=\nabla h(F_j)-\gamma g_j$ とおく．非零の行における勾配と，$D\ne0$ の場合の次の候補は次で与えられる．
$$
(\nabla h(F_j))_e=\ell\|F_j\|_{p,2}^{\,2-p}\|(F_j)_e\|_2^{p-2}(F_j)_e.
$$
$$
F_{j+1}=\min\!\left\{a_0,\frac{\|D\|_{q,2}}{\ell}\right\}d,\qquad
d_e=\frac{\|D_e\|_2^{q-2}D_e}{\|D\|_{q,2}^{q-1}}\quad(D_e\ne0).
$$
勾配および $d$ の対応する零行はそれぞれ零とし，$D=0$ のときは $F_{j+1}=0$ とする．定理13の写像を用いると，初期化・$N$ 回の反復・最後の補正に要する演算数は $\widetilde O((N+1)mr)$ である．

</div>

---
class: ac-proof ac-runtime ac-talk-readable
routeAlias: mirror-update-detail
title: 鏡像降下の更新式の導出
level: 2
---

<AlgorithmLink :to="15" class="proof-step">命題15　›　次の候補の計算</AlgorithmLink>

**更新の目的関数．** 第 $j$ 回で $D=\nabla h(F_j)-\gamma g_j$，$q=p/(p-1)$ とおく．候補 $F$ を含む項は $h(F)-\langle D,F\rangle$ である．

**半径を決めたときの最小値．** $D\ne0$ とする．Hölder の不等式の等号を満たす $d$ を次で与える．$D_e=0$ の行では $d_e=0$ とする．
$$
d_e=\frac{\|D_e\|_2^{q-2}D_e}{\|D\|_{q,2}^{q-1}},\qquad
\|d\|_{p,2}=1,\qquad \langle D,d\rangle=\|D\|_{q,2}.
$$
半径 $a=\|F\|_{p,2}$ では $F=ad$ が最小化するので，更新は1変数の最小化に帰着する．
$$
\min_{0\le a\le a_0}\left\{\tfrac{\ell}{2}a^2-a\|D\|_{q,2}\right\}
\quad\Longrightarrow\quad
F_{j+1}=\min\!\left\{a_0,\frac{\|D\|_{q,2}}{\ell}\right\}d .
$$
一方，$D=0$ のときは $F_{j+1}=0$ が最小点である．

<!--
命題15の p=1+1/ℓ，h(F)=ℓ‖F‖²_{p,2}/2 を用いる．Hölder の上界 ‖D‖_{q,2}‖F‖_{p,2} は半径 a で F=ad において達成される．(q−1)p=q より d のノルムは1である．行ノルムと非零行の計算は O(mr) 演算で済む．
-->

---
class: ac-paper-statements
routeAlias: paper-ext-convexity
title: 定理31　混合ノルムに対する強凸性
level: 2
---

<div class="stmt stmt-thm">

**定理31．** Ball–Carlen–Lieb の不等式． $1<p\le2$ とし，$\|A\|_{S_p}$ を行列 $A$ の特異値の $\ell_p$ ノルムとする．同じ大きさの正方行列 $A,B$ に対し，次の評価が成り立つ．

$$
\frac{\|A+B\|_{S_p}^2+\|A-B\|_{S_p}^2}{2}
\ge \|A\|_{S_p}^2+(p-1)\|B\|_{S_p}^2 .
$$

<span class="cite-cf"><a href="https://doi.org/10.1007/BF01231769" target="_blank" rel="noopener">[Ball, Carlen, Lieb 1994，定理1・式(3.3)]</a></span>

</div>

補題16では，各辺の行 $F_e$ を一つの行列ブロックの第1行に置き，他の行を零とする．得られるブロック対角行列のノルムは $\|F\|_{p,2}$ に等しい．$h(F)=\|F\|_{p,2}^2/(2(p-1))$ に対し，以下を得る．

$$
h(U)-h(F)-\langle\nabla h(F),U-F\rangle\ \ge\ \tfrac12\|U-F\|_{p,2}^2 .
$$

---
class: ac-paper-statements
routeAlias: paper-ext-mirror
title: 定理32　鏡像降下法の1回の更新
level: 2
---

<div class="stmt stmt-thm">

**定理32．** Beck–Teboulle の不等式（強凸性の係数が1の場合）． 凸集合 $\mathcal C$ 上で，凸関数 $J$ の最小点を $F^\star$ とする．微分可能な1-強凸関数 $h$ に対し，$D_h(U,F)=h(U)-h(F)-\langle\nabla h(F),U-F\rangle$ とおく．

劣勾配 $g_j\in\partial J(F_j)$ と $\gamma>0$ から次のように更新する．

$$
F_{j+1}=\arg\min_{U\in\mathcal C}
\{\gamma\langle g_j,U\rangle+D_h(U,F_j)\}.
$$

このとき，元のノルムの双対ノルムを $\|\cdot\|_*$ とすると，

$$
\gamma\bigl(J(F_j)-J(F^\star)\bigr)
\le D_h(F^\star,F_j)-D_h(F^\star,F_{j+1})
+\tfrac{\gamma^2}{2}\|g_j\|_*^2 .
$$

<span class="cite-cf"><a href="https://www.tau.ac.il/~becka/3.pdf#page=6" target="_blank" rel="noopener">[Beck, Teboulle 2003，定理4.1の証明・式(4.21)]</a></span>

</div>

補題16では $\|\cdot\|_*=\|\cdot\|_{q,2}$ とし，この不等式を全反復で足す．

---
class: ac-paper-statements ac-paper-rate
routeAlias: paper-4-12
title: 補題16　鏡像降下法の反復数と輸送費用（論文4.12）
level: 2
---

需要行列 $Y$ は $\mathbf1^\top Y=0$，$\|Y\|_{\mathrm F}=1$ を満たし，写像 $R$ の競合比を $\alpha$ とする．
$$
\tau(Y)=\min_{BH=Y}\|H\|_{1,2},\qquad
J(F)=\|F\|_{1,2}+\|R(Y-BF)\|_{1,2}.
$$

<div class="stmt stmt-lem">

**補題16（再掲）．** $a_0=\|RY\|_{1,2}$，$\ell=\max\{1,\log(2m)\}$ とおく．任意の $N\ge1$ に対し，初期値 $F_1=0$，係数 $\gamma=a_0\sqrt{\ell/N}/(\mathrm e(1+\alpha))$ で $N$ 回更新すると，次が成り立つ．
$$
\bar F=\frac1N\sum_{j=1}^N F_j,\qquad
J(\bar F)-\tau(Y)\le a_0\mathrm e(1+\alpha)\sqrt{\ell/N}.
$$
$$
\widehat F=\bar F+R(Y-B\bar F),\qquad B\widehat F=Y.
$$
任意の $\theta>0$ に対し，$N\ge\alpha^2\mathrm e^2(1+\alpha)^2\ell/\theta^2$ とする．<br>このとき，補正後のフローは $\|\widehat F\|_{1,2}\le(1+\theta)\,\tau(Y)$ を満たす．

</div>

強凸性と鏡像降下の評価　<span class="cite-cf"><a href="https://doi.org/10.1007/BF01231769" target="_blank" rel="noopener">[Ball, Carlen, Lieb 1994，定理1]</a> <a href="https://www.tau.ac.il/~becka/3.pdf#page=6" target="_blank" rel="noopener">[Beck, Teboulle 2003，式(4.21)]</a></span>

---
class: ac-proof ac-runtime ac-talk-readable
routeAlias: mirror-bound-detail
title: 劣勾配の上界と鏡像降下法の誤差
level: 2
---

<AlgorithmLink :to="16" class="proof-step">補題16　›　補正後のフローの輸送費用</AlgorithmLink>

**劣勾配の上界．** $\mathcal N$ は各非零行を長さ $1$ に正規化し，零行を零に写す．$\|Rb_e\|_1\le\alpha$ より，次の劣勾配の各行の長さは $1+\alpha$ 以下である．
$$
\begin{aligned}g(F)&=\mathcal N(F)-B^\top R^\top\mathcal N(R(Y-BF)),\\
\|g(F)\|_{q,2}&\le m^{1/q}(1+\alpha)\le\mathrm e(1+\alpha).\end{aligned}
$$

**反復による誤差．** 各行を対角ブロックに埋め込むと，<span style="white-space:nowrap">$D_h(U,F)\ge\|U-F\|_{p,2}^2/2$</span> を得る．<span class="cite-cf"><a href="https://doi.org/10.1007/BF01231769" target="_blank" rel="noopener">[Ball, Carlen, Lieb 1994，定理1]</a></span> この強凸性を用いて反復の不等式を足す．<span class="cite-cf"><a href="https://www.tau.ac.il/~becka/3.pdf#page=6" target="_blank" rel="noopener">[Beck, Teboulle 2003，式(4.21)]</a></span>
$$
J(\bar F)-\tau(Y)
\le\frac{\ell a_0^2}{2\gamma N}+\frac{\gamma\,\mathrm e^2(1+\alpha)^2}{2}
=a_0\,\mathrm e(1+\alpha)\sqrt{\ell/N}.
$$
最後の等号は補題16の $\gamma$ を代入した結果である．同じ補題の $N$ と $a_0\le\alpha\,\tau(Y)$ を用いると，右辺は $\theta\,\tau(Y)$ 以下になる．

<!--
各行に対する劣勾配は，零でなければその単位ベクトルである．BᵀRᵀによる各行の長さは ‖Rb_e‖₁ 以下．q=1+ℓ から m^{1/q}≤e を得る．行 F_e を第1行とし，他の行を零にした正方行列を辺ごとに対角ブロックとして並べると，非零特異値は ‖F_e‖₂ である．この行列の Schatten p ノルムは ‖F‖_{p,2} に一致する．最適フロー F★ は ‖F★‖_{p,2}≤τ(Y)≤a₀ より探索範囲に属する．
-->

---
class: ac-paper-statements
routeAlias: paper-4-17
title: 命題18　圧縮後のフローから得られる応答（論文4.17）
level: 2
---

精度を定数 $\theta>0$，混合戦略を $X\in\mathcal X$ とする．需要 $Y$ は各列の和が零で $\|Y\|_{\mathrm F}=1$ とし，全頂点対 $u,v$ について，$b_{uv}=\mathbf e_u-\mathbf e_v$ を用いて次を満たすとする．
$$
(1-\theta)b_{uv}^\top Xb_{uv}\le\|Y_u-Y_v\|_2^2
\le(1+\theta)b_{uv}^\top Xb_{uv}.
$$

<div class="stmt stmt-prop">

**命題18（再掲）．** 最小輸送費用を $\tau(Y)=\min_{BH=Y}\sum_e\|H_e\|_2$ とする．条件 $BF=Y$ と $s=\sum_e\|F_e\|_2\le(1+\theta)\,\tau(Y)$ を満たすフローから，$z_e=\theta s\|F_e\|_2$ と $M=I-(I+L(z))^{-1}$ を定める．このとき，$(M,z)$ は $X$ に対して次の4条件を満たす．
$$
\begin{aligned}
0\preceq M&\preceq P, & M&\preceq L(z),\\
\operatorname{tr}(XM)&\ge\frac{\theta}{(1+\theta)^2},
& \sum_e z_e&\le\frac{\theta(1+\theta)^2}{\mathsf{OPT}_{\rm AC}}.
\end{aligned}
$$

</div>

---
class: ac-proof ac-runtime ac-construct
routeAlias: payoff-from-flow
title: 輸送のエネルギーから応答の期待利得を評価する
level: 2
---

<AlgorithmLink :to="18" class="proof-step">命題18　›　期待利得の下界</AlgorithmLink>

**エネルギーの評価．** $BF=Y$，$\|Y\|_{\mathrm F}=1$，$F_e=0\ (z_e=0)$ とし，$L=L(z)$ の正の固有値と正規直交固有ベクトルを $\lambda_i,u_i$ とする．需要の各列は $L$ の像に属するので，$a_i=\|u_i^\top Y\|_2^2$ とおくと $\sum_i a_i=1$ である．Thomson の原理より次を得る．<span class="cite-cf"><a href="https://rdlyons.pages.iu.edu/prbtree/book_online.pdf" target="_blank" rel="noopener">[Lyons, Peres 2016，§2.4]</a></span>
$$
\sum_i\frac{a_i}{\lambda_i}=\operatorname{tr}(Y^\top L^+Y)
\le\sum_{e:z_e>0}\frac{\|F_e\|_2^2}{z_e}.
$$

**期待利得の評価．** 関数 $x\mapsto1/(1+x)$ の凸性と補題9の固有値の式より，
$$
\operatorname{tr}(Y^\top MY)=\sum_i\frac{a_i}{1+1/\lambda_i}
\ge\frac1{1+\sum_i a_i/\lambda_i}
\ge\left(1+\sum_{e:z_e>0}\frac{\|F_e\|_2^2}{z_e}\right)^{-1}.
$$
圧縮前の $Y=X_t^{1/2}$ では，左辺は $\operatorname{tr}(X_tM)$ である．圧縮後の $Y$ にAlg. 2 の容量配分を用いると，右端は $(1+1/\theta)^{-1}=\theta/(1+\theta)$ になる．
また $M=\sum_{u<v}\mu_{uv}b_{uv}b_{uv}^\top$ の係数は非負である．補題11の距離の上界を足すと，
$$
\sum_{u<v}\mu_{uv}\|Y_u-Y_v\|_2^2=\operatorname{tr}(Y^\top MY)
\le(1+\theta)\operatorname{tr}(X_tM).
$$
両式を合わせると，期待利得は $\theta/(1+\theta)^2$ 以上である．

<!--
正の容量の辺の接続行列を B₊ とすると，Y=B₊F₊ の各列は L の像に属する．このため正の固有値だけで ‖Y‖_F²=1 を展開できる．エネルギーの和が 1/θ になることは，z_e=θs‖F_e‖₂ を代入すれば従う．
-->

---
class: ac-paper-statements
routeAlias: paper-4-3
title: 補題33　応答行列とベクトルの積（論文4.3）
level: 2
---

<div class="stmt stmt-lem">

**補題33．** 辺容量 $z\in\mathbb R_{\ge0}^E$ と $0<\nu,\delta<1$ を与え，$M=I-(I+L(z))^{-1}$ とおく．任意の入力 $x\in\mathbb R^V$ に対して，乱択アルゴリズムは次を満たすベクトル $\widehat y$ を返す．

$$
\Pr\!\left[\,\|\widehat y-Mx\|_2\le\nu\|x\|_2\,\right]\ge1-\delta.
$$

入力ベクトル1本あたりの期待計算時間は次の通りである．

$$
\widetilde O\!\left(m\log(1/\nu)\log(1/\delta)\right).
$$

</div>

対称対角優位な方程式 $(I+L(z))u=x$ の近似解 $\widehat u$ から，$\widehat y=x-\widehat u$ を求める．<span class="cite-cf"><a href="https://arxiv.org/pdf/1102.4842v4#page=11" target="_blank" rel="noopener">[Koutis, Miller, Peng 2011，定理4.6]</a></span>

---
class: ac-paper-statements
routeAlias: paper-ext-sdd
title: 定理34　対称対角優位な線形方程式の近似解
level: 2
---

<div class="stmt stmt-thm">

**定理34．** Koutis–Miller–Peng の定理（正定値の場合）． 対称対角優位な正定値行列 $Q$ を与え，その非零成分数を $s$ とする．任意の $x$ と $0<\nu<1$ に対し，$u^*=Q^{-1}x$ の近似解 $\widehat u$ を次の精度で求められる．

$$
\|\widehat u-u^*\|_Q\le\nu\|u^*\|_Q,\qquad \|v\|_Q=\sqrt{v^\top Qv}.
$$

期待計算時間は $\widetilde O(s\log n\log(1/\nu))$ である．<span class="cite-cf"><a href="https://arxiv.org/pdf/1102.4842v4#page=11" target="_blank" rel="noopener">[Koutis, Miller, Peng 2011，定理4.6]</a></span>

</div>

補題33では $Q=I+L(z)\succeq I$ を用いる．$M=I-Q^{-1}$ とすると，線形方程式の近似解から $Mx$ の誤差を評価できる．

$$
\|(x-\widehat u)-Mx\|_2\le\|\widehat u-u^*\|_Q
\le\nu\sqrt{x^\top Q^{-1}x}\le\nu\|x\|_2 .
$$

---
class: ac-paper-statements
routeAlias: paper-4-4
title: 補題35　混合戦略の平方根とベクトルの積（論文4.4）
level: 2
---

過去の辺容量 $z_s\ge0$ から $M_s=I-(I+L(z_s))^{-1}$ を定める．行列 MWU の係数を $\eta$，射影を $P=I-\mathbf1\mathbf1^\top/n$ とする．

$$
A_t=\exp\!\left(-\frac{\eta}{2}\sum_{s<t}M_s\right)P,\qquad
\kappa_t=\|A_t\|_{\mathrm F},\qquad A_t=\kappa_t X_t^{1/2}.
$$

<div class="stmt stmt-lem">

**補題35．** 反復数の上界 $T>0$ が $t-1\le T$ を満たすとする．任意の $0<\epsilon,\delta<1$ と入力 $x\in\mathbb R^V$ に対し，次を満たす $\widehat y$ を計算できる．

$$
\mathbf1^\top\widehat y=0,\qquad
\Pr\!\left[\,\|\widehat y-\kappa_t X_t^{1/2}x\|_2\le\epsilon\|x\|_2\,\right]\ge 1-\delta.
$$

さらに $T=O(\log n)$，$\epsilon^{-1},\delta^{-1}=n^{O(1)}$ のとき，入力1本あたりの期待演算数は $\widetilde O(m)$ である．

</div>

行列指数関数の Taylor 近似　<span class="cite-cf"><a href="https://doi.org/10.1145/2837020" target="_blank" rel="noopener">[Arora, Kale 2016，補題7.4]</a></span>

---
class: ac-paper-statements
routeAlias: paper-ext-taylor
title: 補題36　行列指数関数の Taylor 近似
level: 2
---

<div class="stmt stmt-lem">

**補題36．** Arora–Kale の補題（ベクトルの場合）． 実対称行列 $A$ の作用素ノルムを $\|A\|_{\rm op}\le a$ とし，$0<\xi<1$ をとる．次の次数 $k$ で，任意の $u$ に対する誤差を評価できる．

$$
k=\left\lceil\max\{\mathrm e^2 a,\ln(1/\xi)\}\right\rceil,\qquad
p_k(A)=\sum_{j=0}^k\frac{A^j}{j!},
$$
$$
\|\exp(A)u-p_k(A)u\|_2\le\xi\|\exp(A)\|_{\rm op}\|u\|_2 .
$$

<span class="cite-cf"><a href="https://doi.org/10.1145/2837020" target="_blank" rel="noopener">[Arora, Kale 2016，補題7.4]</a></span>

</div>

補題35では $A=-(\eta/2)\sum_{s<t}M_s\preceq0$，$u=Px$ を代入する．$\|\exp(A)\|_{\rm op}\le1$ より，$\xi=\epsilon/2$ で打ち切り誤差は $\epsilon\|x\|_2/2$ 以下となる．

---
class: ac-paper-statements
routeAlias: paper-4-5
title: 命題37　圧縮した需要行列の計算（論文4.5）
level: 2
---

<div class="stmt stmt-prop">

**命題37．** 定数 $\theta,c>0$ を任意にとる．$\rho=n^{-c}$，$T=\lceil C\log n\rceil$ とし，$C$ は十分大きな定数とする．各回 $t$ で，過去の辺容量 $z_1,\ldots,z_{t-1}\ge0$ から，$r=O(\log(nT/\rho))$ 列の需要行列 $Y$ を期待 $\widetilde O(mr)$ 演算で構成できる．

任意の過去の辺容量に対し，ガウス行列に関して確率 $1-O(\rho/T)$ 以上の事象が存在する．この事象が起こり，すべての線形方程式の近似計算が成功すれば，以下が同時に成り立つ．

$$
\mathbf1^\top Y=0,\qquad \|Y\|_{\mathrm F}=1,
$$
$$
(1-\theta)b_{uv}^\top X_t b_{uv}
\le\|Y_u-Y_v\|_2^2
\le(1+\theta)b_{uv}^\top X_t b_{uv}\qquad(u,v\in V).
$$

</div>

---
class: ac-proof ac-runtime ac-construct ac-sketch-implementation
routeAlias: compressed-demand-detail
title: 需要の計算と失敗確率の指定
level: 2
---

# 需要の計算と失敗確率の指定

精度 $0<\theta<1$ を定数とし，$T=O_\theta(\log n)$，$0<\rho<1$，$\log(1/\rho)=O(\log n)$ とする．全反復の失敗確率を $\rho$ 以下にする．

<AcDemandColumns />

**ガウス行列．** 各回に新しい $\Omega$ を用い，列数を $r=\lceil C_\theta\log(2nT/\rho)\rceil$ とする．十分大きな $C_\theta$ により，1回の失敗確率を $\rho/(2T)$ 以下にできる．<span class="cite-cf"><a href="https://arxiv.org/pdf/1204.2136#page=6" target="_blank" rel="noopener">[Blocki et al. 2012，定理2.4]</a></span>

**線形方程式．** 延べ本数の上界 $S$ に対し，1本あたりの独立な試行数を $h=\lceil\log_4(2\max\{1,S\}/\rho)\rceil$ とする．補題20より，次を得る．
$$
\Pr[\text{全反復のうち一度でも失敗}]
\le T\cdot\frac{\rho}{2T}+S\cdot4^{-h}\le\frac{\rho}{2}+\frac{\rho}{2}=\rho .
$$

したがって，確率 $1-\rho$ 以上で，全回の需要が補題11の条件を満たす．

<!--
行列指数に PΩ を掛けた結果は Xₜ¹ᐟ²Ω の正の定数倍である．各列を近似した後の行列をまとめて正規化する．近似行列が零のときは列和が零でフロベニウスノルムが1の所定の行列を返す．各線形方程式の精度 ν は log(2/ν)=O_θ(log n) の範囲で選べる．
各回のガウス行列について，頂点の行と全頂点対の差に対する二乗ノルムの評価を，近似計算の誤差を見込んだ精度で同時に用いる．各方程式の近似解が要求精度を満たせば，得られた需要は補題11の条件を満たす．失敗確率は，各行列・右辺が決まった直後までの計算結果を条件とした上界で評価する．同一方程式の試行では独立な乱数を使う．全反復の上界は各失敗確率の和から従う．ρ=n^(−c)（定数 c>0）のとき，列数と試行数はともに O_{θ,c}(log n) となる．
-->

---
class: ac-proof ac-runtime ac-construct ac-grounded-solve
routeAlias: sdd-cost
clicks: 2
title: 線形方程式の前処理と試行の打ち切り
level: 2
---

# 線形方程式の前処理と試行の打ち切り

<div class="grounded-columns">
  <div class="grounded-figure"><AcSolverChoice /></div>
  <div class="grounded-proof">

**連結グラフ上の方程式．** 各頂点と新しい頂点 $g$ を容量1の辺で結ぶ．拡大後のラプラシアンを $\widetilde L$，$Q=I+L(z)$ とおく．
$$
\widetilde L u=\binom{b}{-\mathbf1^\top b}
\quad\Longrightarrow\quad Q(u_V-u_g\mathbf1)=b .
$$
任意の $v$ に対し $\|v\|_{\widetilde L}^2=\|v_V-v_g\mathbf1\|_Q^2$ であり，相対誤差も保存される．

**1試行の打ち切り．** 補題4.5で $p=1/4$ とすれば，確率 $3/4$ 以上で補題4.3の条件を満たす前処理列を $\widetilde O(m)$ 演算で構成できる．このとき，補題4.3より精度 $\nu$ の解を次の演算数以内で得る．
$$
B_\nu=\widetilde O(m\log(2/\nu)).
$$
この上限で打ち切る．未完了または失敗なら $x=0$ を候補とする．

  </div>
</div>

<span class="cite-cf absolute top-3 right-14 leading-tight"><a href="https://arxiv.org/pdf/1102.4842v4#page=9" target="_blank" rel="noopener">[Koutis, Miller, Peng 2011，補題4.3・4.5]</a></span>

<AlgorithmLink :to="20" class="proof-step">補題20の証明</AlgorithmLink>

<!--
定理番号は Koutis–Miller–Peng (2011), arXiv:1102.4842v4 による．定理4.6そのものは期待時間．補題4.3は Spielman–Teng (2006) 定理5.5の再帰的 Chebyshev 法の解析を使い，良い前処理列が与えられたときの精度と演算数を与える．https://arxiv.org/pdf/cs/0607105v1#page=16
補題4.5には失敗確率1/4を渡す．証明で各段の疎化が成功する事象は確率3/4以上であり，辺数の上界が幾何減少する．定理4.4の全域木構築を含めてこの事象上の前処理は Õ(m log n)．κ₁=Õ(log²n)，κᵢ=O(1) (i≥2) を補題4.3に入れると，線形方程式を解く演算数は Õ(m log n log(2/ν))．Bν はこの事象上で構築と計算の両方に足りる演算数とする．各試行は Bν 演算で打ち切る．未完了や明示的な失敗なら0を候補とし，完了して得た有限の候補はすべて比較する．判定に使うのは φ の値であり，前処理列の良否や真の解との距離を調べる必要はない．独立な h 試行のうち，時間内に精度を満たす試行が一度もない確率は 4⁻ʰ 以下になる．b=0 なら最初に0を返す．
容量0の辺により正の容量の部分グラフが非連結でもよい．全頂点から新しい頂点 g に容量1の辺を張り，右辺を (b,−1ᵀb) とする連結ラプラシアン方程式に適用する．電位 u の差 xᵥ=uᵥ−u_g が求める解であり，拡大グラフの誤差エネルギーは (x−x★)ᵀQ(x−x★) と一致する．辺数は m+n=O(m)．
φ の値は辺のリストを1回走査して O(m) 演算で求まる．Q≽I より，精度を満たした試行では ||x−x★||₂≤||x−x★||_Q≤ν||x★||_Q≤ν||b||₂．従って実際の右辺 b に対する M b=b−Q⁻¹b の近似に必要な精度が得られる．
-->
