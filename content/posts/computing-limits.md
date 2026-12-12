---
title: "一些小题1-极限的计算"
date: "2025-08-13T20:32:00+08:00"
topic: "数学题集"
description: "把十七道极限题分成三组，分别试试等价无穷小、数列收敛定理和定积分的定义。"
source: "https://mp.weixin.qq.com/s/vHblSQbDx6PvAEWgMkWEZg"
byline: "呃呃啊啊数学好菜"
---

这篇推文并不是传统意义上的“介绍知识”的文章，而是一个比较难的题集。笔者因为有点ADHD在身上，因此习惯于多线作战。这个题集也是一个表现吧:)

这里是笔者在做题时的一些简单整理。今天是极限的一些内容，总体笔者认为太难或是技巧太强或是不纯是极限的题就没放进来。比较偏计算，轻证明，还请见谅。

## （A）常规的等价无穷小、洛必达法则、Taylor展开

1. 函数 $f(x)$ 在区间 $(0,+\infty )$ 上三阶可导，$f(x),f'(x),f''(x)$ 均大于 $0$ ,$\lim_{x\to +\infty} \frac{f'(x)f'''(x)}{[f''(x)]^2}=a\not= 1$，求 $\lim_{x\to +\infty}\frac{f(x)f''(x)}{[f'(x)]^2}$
2. 求 $\lim_{n\to \infty} n\sin(2\pi en!)$
3. 求 $\lim_{n\to \infty}(\frac{\cos(\pi \sqrt{4n^2-1})}{\cos(\pi \sqrt{4n^2-3})})^{n^2}$
4. 求 $\lim_{x\to +\infty}\frac{x^2}{\ln x}[(x+3)^{\frac{1}{x}}-x^{\frac{1}{x+3}}]$
5. 求 $\lim_{n\to\infty}(\prod_{k=0}^n C_n^k)^{\frac{2}{n(n+1)}}$

## （B）夹逼定理、单调有界定理、Stolz定理

1. $x_{n+1} = \frac{1}{4}(3x_n +\frac{a}{x_n^3}),a>0,x_1>0$，求 $\lim_{n\to \infty}x_n$
2. $a_1>0, a_{n+1} = a_n+\frac{1}{a_n}$，求 $\lim_{n\to\infty}\frac{a_n}{\sqrt{4n+1}}=\frac{\sqrt{2}}{2}$
3. $0<x_0<\pi, x_n = \frac{1}{n}\sum_{k=0}^{n-1}\sin x_k$，求 $\lim_{n\to\infty}x_n \sqrt{\ln n}$
4. $x_1 = 1,x_2 = 2$，且 $x_{n+2} = \sqrt{x_nx_{n+1}},n=1,2...$，求 $\lim_{n\to\infty}x_n$
5. $a_n = \sqrt[n]{1+\sqrt[n]{2+\sqrt[n]{3+...+\sqrt[n]n}}}$，求 $\lim_{n\to\infty}a_n$

## （C）定积分定义等其他技巧

1. 求 $\lim_{n\to\infty}\sum_{k=1}^n \frac{2^{\frac{k}{n}}}{n+\frac{1}{k}}$
2. 求 $\lim_{n\to\infty}(n!)^{\frac{1}{n^2}}$
3. $A_n = \sum_{k=1}^n \frac{n}{n^2+k^2}$，求 $\lim_{n\to\infty} n(\frac{\pi}{4}-A_n)$
4. 求 $\lim_{n\to\infty}\sum_{k=1}^{n-1} (1+\frac{k}{n})\sin \frac{k\pi}{n^2}$
5. 求 $\lim_{n\to\infty} \frac{1}{n^2\ln n}\sum_{k=1}^n k\ln k$
6. $x_1 >0, x_ne^{x_{n+1}} = e^{x_n} -1$，求 $\lim_{n\to\infty}x_n$
7. $S_n = \sum_{k=1}^n \frac{1}{\sqrt{n^2+n-k^2}}$，求 $\lim_{n\to\infty}S_n$
