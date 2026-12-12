---
title: "一个隐函数积分问题"
date: "2025-08-25T22:47:00+08:00"
topic: "数学题集"
description: "隐函数没有解出来，积分还能继续吗？从一次变量代换谈起，附十道积分练习。"
source: "https://mp.weixin.qq.com/s/mADU71s5RMP5nH-QzT6Sxg"
byline: "欢迎来到上海交大"
---

今天分享的是笔者在做题过程中看到的一道积分题，思路还是比较难想到的:)

题目如下：

$y=y(x)$ 是方程 $y^2(x-y)=x^2$ 确定的隐函数，求 $\int\frac{1}{y^2} dx$

笔者的数学不太好，因此没有什么思路。这道题的做法还是很巧妙的，摘录以供读者参考。

令 $u=\frac{x}{y}\quad (y\neq 0).$

由方程得

$$
\frac{x}{y}-1=\frac{x^2}{y^3}
$$

$$
u-1=\frac{u^2}{y}
$$

即 $y=\frac{u^2}{u-1},\quad x=uy=\frac{u^3}{u-1}.$

于是$\frac{dx}{du}=\frac{u^2(2u-3)}{(u-1)^2},
y^2=\frac{u^4}{(u-1)^2}.$

因此

$$
\begin{aligned}
\int \frac{1}{y^2}\,dx \\
=\int \frac{(u-1)^2}{u^4}\cdot \frac{u^2(2u-3)}{(u-1)^2}\,du \\
=\int\left(\frac{2}{u}-\frac{3}{u^2}\right)\,du \\
=2\ln|u|+\frac{3}{u}+C.
\end{aligned}
$$

代回 $u=\dfrac{x}{y}$，得到$\boxed{\ \int \frac{1}{y^2}\,dx \;=\; 2\ln\left|\frac{x}{y}\right|+\frac{3y}{x}+C\ }$

为什么能这么做？这么做的意义是什么？欢迎读者探讨:)

---

接下来，我们来看点别的题目（没有积分不等式）：

1. 计算 $I=\int x\arctan x\cdot \ln(1+x^2)\,dx$
2. 计算 $I=\int \frac{1}{\sin^3 x+\cos^3 x} dx$
3. 计算 $I_3 = \int \frac{dx}{\sqrt[3]{1+x^3}}$ 与 $I_4 = \int \frac{dx}{\sqrt[4]{1+x^4}}$
4. 计算 $I = \int x^3 (\ln x)^4 dx$
5. 设 $f(x)$ 单调可导，$f^{-1}(x)$ 是 $f(x)$ 反函数，若：$\int f(x)dx = F(x)+C$ ，求 $\int f^{-1}(x) dx$
6. 计算 $I = \int_0^{\pi}\frac{x \sin^6 x}{\sin^6 x+\cos^6 x}dx$
7. 计算 $I = \int \frac{x\arcsin x}{\sqrt{1-x^2}}dx$
8. 计算 $I = \int (1-x^2)e^{-0.5 x^2}dx$
9. 计算 $I = \int_0^1 \frac{\ln(1+x)}{1+x^2}dx$
10. 计算 $I = \int_1^{+\infty} \frac{dx}{e^{x+1}+e^{3-x}}$
