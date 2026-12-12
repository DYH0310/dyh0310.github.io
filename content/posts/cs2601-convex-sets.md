---
title: "CS2601旁听记录-1 数学基础与凸集"
date: "2025-10-01T23:01:00+08:00"
topic: "最优化"
description: "从二次型的梯度与 Hessian 出发，讨论局部极值的判定条件，最后证明仿射映射保持凸性。"
source: "https://mp.weixin.qq.com/s/Y2h-Izr304as8g1BdbU9mg"
byline: "怎么国庆还要学习"
diagrams: true
---

这学期旁听了两门比较硬的数学课（其实也没有硬到不可接受的地步，一门是I3E朋友推荐的线性优化和凸优化，另一门是John班同学推荐并且自己也需要听的概率论）

“旁听”是因为这学期课排的太散了，因此只能用canvas回放+Course Notes+作业的形式学习。因为不用考试，自然会担心学习效果，于是本学期（希望）能够以公众号Notes的方式督促自己完成这两门课的学习。

今天是线性优化与凸优化的数学基础与凸集的一些相关内容。

---

“优化”，什么是“优化”？我想一个比较直观的模式是：在 $\mathbb{x}$ 的某个空间 $\Omega$ 内，寻找某一函数 $f(\mathbb{x})$ 的最大值或是最小值。自然我们发现，寻找 $f$ 的最大值就是寻找 $-f$ 的最小值，因此后面的讨论中我们就默认是最小值了。

寻找最小值，我们的直接动机是什么？很简单，求导。但是问题来了，我们如何对一个多元函数简洁的求导呢？这里对I3E的同学可能是Review部分了（PPT上是这么写的），但是还是值得我们仔细看看的。

（由于笔者的数学水平有限，因此接下来部分写的不是很严谨，还请谅解）

我们考虑 $f:R^n\to R^m$ 在 $\mathbb{x}=\mathbb{x_0}$ 处可微，当且仅当存在矩阵 $\mathbb{A}\in R^{m\times n}$ 使得：

$$
\lim_{\Delta x\to 0}\frac{f(\mathbb{x_0}+\Delta x)-f(\mathbb{x_0})-\mathbb{A}\Delta x}{||\Delta x||}=0
$$

那么，这个矩阵如何求出呢？我们考虑其 Jacobi 矩阵：

设 $f:\mathbb{R}^n\to\mathbb{R}^m$，写作$f(x)=\begin{bmatrix}f_1(x)... f_m(x)\end{bmatrix}.$

函数 $f$ 的 Jacobian 矩阵在点 $x$ 定义为分量偏导数构成的矩阵：

$$
J_f(x)=\left[\frac{\partial f_i}{\partial x_j}(x)\right]_{i=1,\dots,m;;j=1,\dots,n}.
$$

接下来我们来看两个常见的例子。

1. （线性函数）设 $f(x)=Ax+b$，其中 $A\in\mathbb{R}^{m\times n}$，$b\in\mathbb{R}^m$。

则对任意 $x$，$J_f(x)=A.$

设 $A=(A_{ij})$， $f_i(x)=\sum_{j=1}^n A_{ij} x_j + b_i$。对任意 $i\in\{1,\dots,m\}$、$j\in\{1,\dots,n\}$，

$$
\frac{\partial f_i}{\partial x_j}(x)=A_{ij}.
$$

因此 Jacobian 的 $(i,j)$ 元是 $A_{ij}$，故 $J_f(x)=A$。

2. （二次型）设 $A\in\mathbb{R}^{n\times n}$（不必假定对称），定义

$f(x)=x^T A x$，则 其梯度为 $\nabla f(x) = (A + A^T)x.$

当 $A$ 对称时，$\nabla f(x)=2Ax$。

证明： 先把二次型写成分量和：

$$
f(x)=\sum_{i=1}^n\sum_{j=1}^n x_i A_{ij} x_j.
$$

对第 $k$ 个分量求偏导（$k\in\{1,\dots,n\}$）：

$$
\frac{\partial f}{\partial x_k}
=\sum_{i=1}^n\sum_{j=1}^n A_{ij}\frac{\partial (x_i x_j)}{\partial x_k}.
$$

$$
\frac{\partial f}{\partial x_k}
=\sum_{j=1}^n A_{kj} x_j + \sum_{i=1}^n A_{i k} x_i.
$$

把上述两项按矩阵形式写出，则第 $k$ 个分量恰为 $((A + A^T)x)_k$.

因此$\nabla f(x) = (A + A^T)x.$当 $A=A^T$ 时，$A+A^T=2A$，得到 $\nabla f(x)=2Ax$。

---

那么，我们怎么计算最大值or最小值呢？高中的同学可能会一拍脑袋，想到一阶导等于0，那么在这里我们的条件即为：

若 $f$ 在点 $x^\ast$ 可微，且 $x^\ast$ 为 $f$ 的局部极小点（存在 $r>0$ 使得对所有 $|x-x^{\ast}|<r$ 有 $f(x)\ge f(x^\ast)$ ），则$\nabla f(x^\ast)=0.$

（证明略，读者自证不难）

当然，凡是高中数学比较好的同学，都能指出一阶条件仅仅是一个必要条件，而非充分条件，如下所示：

---

接下来，我们引入二阶条件：

设 $f\in C^2$，若在点 $x^\ast$ 满足$\nabla f(x^\ast)=0$

且 Hessian 在 $x^\ast$ 正定（即存在 $\lambda_{\min}>0$ 使得对任意非零 $v$ 有 $v^\top H_f(x^\ast) v \ge \lambda_{\min}\|v\|^2$），

则 $x^\ast$ 为严格局部极小点：存在 $\delta>0$ 使对 $0<\|h\|<\delta$ 有 $f(x^\ast+h)>f(x^\ast)$。

我们使用 ChatGPT 给出一个证明

由 $f\in C^2$，在 $x^\ast$ 处做二阶 Taylor 展开（带余项）：

$$
f(x^\ast+h)=f(x^\ast)+\nabla f(x^\ast)^\top h + \tfrac{1}{2}h^\top H_f(x^\ast) h + o(|h|^2).
$$

由假设 $\nabla f(x^\ast)=0$，因此$f(x^\ast+h)-f(x^\ast)=\tfrac{1}{2}h^\top H_f(x^\ast) h + o(|h|^2).$

由于 $H_f(x^\ast)$ 正定，设其最小特征值为 $\lambda_{\min}>0$，则有对任意 $h$，$h^\top H_f(x^\ast) h \ge \lambda_{\min}|h|^2.$

而 $o(\|h\|^2)$ 的定义保证存在 $\delta>0$，当 $\|h\|<\delta$ 时，$|o(|h|^2)| \le \tfrac{\lambda_{\min}}{4}|h|^2.$

因此当 $0<\|h\|<\delta$ 时，

$$
f(x^\ast+h)-f(x^\ast)
\ge \tfrac{1}{2}\lambda_{\min}\|h\|^2 - \tfrac{\lambda_{\min}}{4}\|h\|^2
= \tfrac{\lambda_{\min}}{4}\|h\|^2 >0.
$$

这说明 $x^\ast$ 为严格局部极小点，证毕。

---

接下来，我们来看看，什么是凸集？

设 $C\subseteq\mathbb{R}^n$。如果对任意 $x,y\in C$ 与任意 $\lambda\in[0,1]$，都有$\lambda x + (1-\lambda) y \in C$， 则称 $C$ 为凸集。

直观的来看，就是凸集中的任意两点间的连线都在这个区域里面。

{{< diagram "convex" >}}

老师上课的时候举了很多例子并证明他们是凸集，包括但不限于：仿射空间、椭球体、多面体等。此处不再一一赘述。

最后我们证明仿射变换不改变凸性。

设 $T:\mathbb{R}^n\to\mathbb{R}^m$ 为仿射变换，形式为

$$
T(x) = A x + b,
$$

其中 $A\in\mathbb{R}^{m\times n},\; b\in\mathbb{R}^m$。

我们将证明两条常用结论：

(1) 若 $C\subseteq\mathbb{R}^n$ 为凸集，则像 $T(C)=\{T(x):x\in C\}$ 也是凸集。

(2) 若 $D\subseteq\mathbb{R}^m$ 为凸集，则逆像 $T^{-1}(D)=\{x\in\mathbb{R}^n: T(x)\in D\}$ 也是凸集。

先证 (1)。取任意 $y_1,y_2\in T(C)$，则存在 $x_1,x_2\in C$ 使得 $y_1=T(x_1)$ 且 $y_2=T(x_2)$。对任意 $\lambda\in[0,1]$，$\lambda y_1 + (1-\lambda)y_2 = \lambda (A x_1 + b) + (1-\lambda)(A x_2 + b).$

整理得$\lambda y_1 + (1-\lambda)y_2 = A(\lambda x_1 + (1-\lambda)x_2) + b = T(\lambda x_1 + (1-\lambda)x_2).$

由于 $C$ 是凸集，$\lambda x_1 + (1-\lambda)x_2 \in C$，因此其像 $T(\lambda x_1 + (1-\lambda)x_2)$ 属于 $T(C)$。于是 $T(C)$ 对任意凸组合封闭，故 $T(C)$ 为凸集。

再证 (2)。取任意 $x_1,x_2\in T^{-1}(D)$，即 $T(x_1),T(x_2)\in D$。由 $D$ 的凸性，对任意 $\lambda\in[0,1]$，

$$
\lambda T(x_1) + (1-\lambda) T(x_2) \in D.
$$

但同样有$\lambda T(x_1) + (1-\lambda) T(x_2) = T(\lambda x_1 + (1-\lambda)x_2).$

因此 $T(\lambda x_1 + (1-\lambda)x_2)\in D$，即 $\lambda x_1 + (1-\lambda)x_2\in T^{-1}(D)$。由此可知 $T^{-1}(D)$ 为凸集。

---

时间也不早了，或许就先写到这里吧，争取国庆结束前再写些概率论，听了这些课，感觉John班和I3E的数学水平确实是高，佩服且微距了orz

适合自己的才是最重要的（确认）
