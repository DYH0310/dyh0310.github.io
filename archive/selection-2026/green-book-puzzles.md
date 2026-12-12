---
title: "一些绿皮书小题目的分享"
date: "2026-02-12T14:59:00+08:00"
topic: "概率"
description: "纸牌、装箱、帽子和被占的飞机座位。八道绿皮书里的小题，答案放在题后。"
source: "https://mp.weixin.qq.com/s/qwHBuAIvZKw-k8EQCFuXMw"
byline: "还在等春节的"
---

分享一些在《量化绿皮书》中看到的有意思的题目，《绿皮书》的很多题目都有一种小学奥数的感觉，也让我这个老登短暂的回到了小学的时候。有一些题目比小学奥数难，而有一些则并非如此（我测什么废话），找了一些有趣的题目摘出来与大家分享。（感觉真正难的是Chapter 5-6，但是我是数学低手，就不班门弄斧了）

---

## Card Game

假设我们玩一个游戏：使用一副公平的52张的扑克牌，每一次庄翻出两张牌，假如两张牌都是红牌，那么都归你，假如都是黑牌，那么都归庄，假如一红一黑，那么被放入弃牌堆，最后若你的牌严格比庄多，那么你获得1000美元，否则没有钱。那么，你会对这个游戏付多少钱？

## Box Packing

你能把 $53$ 个 $1\times 1\times 4$ 的长方体，塞入一个 $6\times 6\times 6$ 的盒子吗？

## Ball Game

假如一个袋子里有 $20$ 个蓝球和 $14$ 个红球。每一次我们从袋子里抽两个球，假如两个球的颜色相同，那么放一个蓝球回去，假如两个球颜色不同，那么放一个红球回去。那么袋子里最后一个球的颜色能被确定吗？

## Glass Game

一个老师和 $50$ 个学生玩一个游戏：在把 $50$ 个学生分开后，老师每分钟会把随机一个学生叫到教室里；教室里只有一个底朝上的玻璃杯，学生可以翻转玻璃杯，或者不进行任何操作；假如一个人进来的时候，正确的告诉老师所有的学生都进过教室至少一次，那么学生获胜，否则老师获胜。

假设学生可以在游戏开始随意交谈，那么他们是否存在必胜策略？

## Coin Games

(a) 我们有 $10$ 包硬币，每包里有 $100$ 个重量为 $10$ 克的硬币，但是其中一包里的硬币是 $11$ 克，你能否只通过一台电子秤（可以看到读数）来判断哪一包硬币有问题？

(b) 上一问的基础上，假设有问题的硬币重量是 $9$ 克或者 $11$ 克呢？

(c) 在上一问的基础上，假如每一包的硬币的重量都是 $9$ 克，$10$ 克或者 $11$ 克，那么能否只称重一次就判断每一包硬币分别是哪个重量？

## Hat Problems

(a) 一个老师和 $100$ 个学生玩一个游戏：在前一天学生之间充分交流后，第二天他们会被随机分到红色帽子和蓝色帽子（每个人都能看到其余所有人的帽子，但是看不到自己的）；然后学生随机的被老师抽到讲台上，告诉老师自己的帽子颜色，假如答对了则能获得 $10$ 元钱，假如答错了则一分不得。那么，$100$ 个学生中，至少有多少个学生能拿到钱？

(b) 一个老师和 $7$ 个学生玩一个游戏：在前一天学生之间充分交流后，第二天他们会被随机分到 $7$ 个颜色中的某一颜色的帽子（可以重复），每个人都能看到别人的帽子但是看不到自己的；他们互相不能交流，只能独立的给出自己的判断，假如有一个人猜对了自己头上的帽子，那么所有人都获胜。那么，存在一种学生的必胜策略吗？

## Coin Game II

A 有 $n+1$ 个硬币，B 有 $n$ 个硬币，两人同时抛硬币，那么 A 比 B 投出更多正面的概率是多少？

## Seat Problem

在一架飞机上有 $100$ 个座位，每个人都按序分配到了对应的座位 （$1$ 号到 $100$ 号）。假设分配到座位 $1$ 的顾客醉酒了，他随意的坐到了任何一个位置上，后续的乘客遵循如下规则入座：

- 假如自己的座位没有被占，那么就坐到自己的位子上
- 假如自己的座位被占了，那么随机坐到一个位子上

那么，假如你是 $100$ 号，那么你坐到自己位子上的概率是？

---

图片下面是答案哦:o

{{< wx-image "https://mmbiz.qpic.cn/mmbiz_jpg/dUtvxcibjGMJgTH10wick8ZX20Rx8b3daGu5e9ECr18FIypSZGaUn5H3Y0mGY1ju03SZsJJvyPxvnibaOHKQ85RkpDfOEM6hyV7Quxlr554IM0/640?wx_fmt=webp&from=appmsg&watermark=1#imgIndex=0" "1" >}}

{{< wx-image "https://mmbiz.qpic.cn/mmbiz_jpg/dUtvxcibjGMIZUEibmqcpQadIt2bIC7vMaiaoCgXg6ZEkbOibw44ibeF99CNxshvl3WRY9QhY81vS4tiaRYbNcbmc56cL7f04PiaJUHrOXj2RFJoCU/640?wx_fmt=webp&from=appmsg&watermark=1#imgIndex=1" "2" >}}

---

原解答是英文，看懂自然不难，但是贴一堆英文图片不太美观，中文解答懒得码，因此让哈基米写了答案:)

### Card Game (纸牌游戏)

结论：你一分钱也拿不到（0美元）。

解析：这看起来是一个概率问题，其实是一个奇偶性/抵消问题。假设红牌为 $+1$，黑牌为 $-1$。

你拿到的牌组：

- (红, 红) $\rightarrow$ 消耗掉 2 张红牌。
- 庄家拿到的牌组：(黑, 黑) $\rightarrow$ 消耗掉 2 张黑牌。
- 弃牌堆：(红, 黑) $\rightarrow$ 消耗掉 1 红 1 黑。

关键点：无论怎么翻，消耗掉的红牌和黑牌数量差始终保持不变。因为一副牌里红黑各 26 张，且“弃牌堆”每次扣除红黑各一张，所以剩下的红牌数量永远等于剩下的黑牌数量。

这意味着：你最后拿到的红牌总数，一定等于庄家最后拿到的黑牌总数。既然牌数相等，你就不可能“严格比庄家多”，所以胜率为 0。

### Box Packing (盒子装填)

结论：不能。解析：这是一个经典的**涂色法（Coloring Argument）**证明。

我们将 $6 \times 6 \times 6$ 的大盒子划分为 $2 \times 2 \times 2$ 的小立方块，总共可以划分出 $3 \times 3 \times 3 = 27$ 个。像国际象棋棋盘一样，给这 27 个小立方块涂上黑白两种颜色。其中 14 个黑色，13 个白色。

这意味着大盒子里的 216 个单位格中，黑色格有 $14 \times 8 = 112$ 个，白色格有 $13 \times 8 = 104$ 个。

现在看 $1 \times 1 \times 4$ 的长方体：无论你怎么放，它在每个方向上都会正好跨越 2 个单位的黑色区域和 2 个单位的白色区域（因为它每 2 个单位长度就会切换一次小立方块的颜色）。

因此，53 个长方体必须占据 $53 \times 2 = 106$ 个黑色格和 106 个白色格。由于我们只有 104 个白色格，所以放不下。

### Ball Game (抽球游戏)

结论：可以确定，最后一个球一定是蓝色。

解析：我们关注红球数量的奇偶性：

- 抽到 (蓝, 蓝) $\rightarrow$ 放回蓝：红球数量不变。
- 抽到 (红, 红) $\rightarrow$ 放回蓝：红球数量减少 2 个。
- 抽到 (蓝, 红) $\rightarrow$ 放回红：红球数量减少 1 个，又增加 1 个，即不变。

你会发现，红球的数量要么不变，要么一次减少 2 个。初始红球有 14 个（偶数）。无论怎么抽，红球的数量将始终保持为偶数。最后只剩一个球时，红球的数量必须是偶数，那只能是 0 个。所以最后一个球必为蓝色。

### Glass Game (玻璃杯/囚徒困境变体)

结论：存在必胜策略。

解析：学生们需要选出一个**“计数员”（Leader），其余 49 人为“普通员”**。

- 普通员策略： 如果你进入教室，看到杯子底朝上，且你以前从未翻转过杯子，就把它翻转过来（开口朝上）。否则，什么都不做。
- 计数员策略： 如果你进入教室，看到杯子开口朝上，就把它翻回底朝上，并在心里记一个数（+1）。如果看到底朝上，什么都不做。

当计数员数到 49 时，他就可以确定所有人都进去过了。

### Coin Games (硬币称重)

(a) 11克问题：从第 1 包拿 1 个，第 2 包拿 2 个……第 10 包拿 10 个。总共 55 个硬币。如果都是 10 克，应重 550 克。多出来的重量（克数）就是有问题的那一包的编号。

(b) 9克或11克：方法同上。计算 重量差 = 实际重量 - 550。如果差是 7，说明第 7 包重 11 克；如果差是 -7，说明第 7 包重 9 克。

(c) 混合重量：使用 3 进制 思想。从第 1 包拿 $3^0$ 个，第 2 包拿 $3^1$ 个……第 10 包拿 $3^9$ 个。

称重后，将总重量减去“假设全是10克”的重量，得到的差值写成平衡三进制。每一位上的系数（-1, 0, 1）直接对应了每一包的重量偏差（9g, 10g, 11g）。

### Hat Problems (帽子问题)

(a) 100个学生：

结论：至少 99 人能拿到钱。

第一个上台的学生看所有人的帽子，如果红帽数量是偶数就喊“红”，奇数就喊“蓝”。他可能会错，但他把全场红帽的奇偶性告诉了后面 99 个人。剩下的每一个人根据第一个人的信息以及自己看到的其他人的帽子，都能准确推算出自己的颜色。

(b) 7个学生7种颜色：

结论：存在必胜策略。

将颜色编号为 $0-6$。第 $i$ 个学生假设所有人的帽子颜色编号之和 $\sum \equiv i \pmod 7$。每个学生根据这个假设和看到的其他人颜色，算出自己应该是哪个颜色并说出来。因为总和对 7 取模的结果必然是 $0, 1, ..., 6$ 中的一个，所以必然有一个人的假设是正确的。

### Coin Game II (抛硬币概率)

结论：$1/2$。

解析：让 A 先抛 $n$ 个，B 也抛 $n$ 个。

此时 A 比 B 多的概率为 $P(A_n > B_n)$，A 比 B 少的概率为 $P(A_n < B_n)$。根据对称性，这两者相等。还有一种情况是平局 $P(A_n = B_n)$。

现在 A 抛出第 $n+1$ 个硬币：

- 如果之前 A 已经领先，A 必胜（概率为 $P(A_n > B_n)$）。
- 如果之前 A 落后，即使这一发是正面，A 最多也就追平，不算“更多”，A 必败。
- 如果之前平局，A 只有在这一发是正面时才赢（概率为 $P(A_n = B_n) \times 1/2$）。

总概率：$P(A_n > B_n) + \frac{1}{2} P(A_n = B_n)$。由对称性可知，这正好等于所有可能情况的一半，即 $0.5$。

### Seat Problem (飞机座位)

结论：$1/2$。

When the first passenger (the drunk one) enters, they have 100 choices.

Their choice sets off a chain reaction for everyone else:

- If they pick Seat 1: They are in their own seat. Everyone else, including you, will find their seat empty and sit in it. You win.
- If they pick Seat 100: You have lost your seat immediately. You lose.

If they pick any seat between 2 and 99 (let's say Seat $k$):

Passengers 2 through $k-1$ will all find their seats empty and sit in them. When passenger $k$ arrives, they find their seat taken.

Now, passenger $k$ is effectively the "new" drunk passenger. They must pick a random seat from the remaining pool.

The seats available to them include Seat 1, Seat 100, and some others.

- If they pick Seat 1, the "cycle" closes. Everyone from $k+1$ to 100 will get their correct seats. You win.
- If they pick Seat 100, the cycle also closes, but you lose.

If they pick yet another seat between $k+1$ and 99, the problem simply repeats itself with a smaller number of people.

Crucially, at every point where a random choice is made, the choice to sit in Seat 1 and the choice to sit in Seat 100 carry the same weight.

- Seat 1 is the "safe" harbor that fixes the line.
- Seat 100 is the "doom" seat that displaces you.

Eventually, someone must pick either Seat 1 or Seat 100. Because the process treats these two seats identically at every step of the random selection, the odds that Seat 1 is picked before Seat 100 is a perfect 50/50 toss-up.

（这道题确实挺巧妙的）

---

尽管个人的喜好不在量化，但是有些题目作为大脑体操还是很好的，也让我能够在无聊的时候保持一些想法吧。

{{< wx-image "https://mmbiz.qpic.cn/mmbiz_jpg/dUtvxcibjGMLERkFvIbY6fhGpDW5CArcQgpdxZIA2lDkiamDKIuTWXTwDe2rfqhIfNPVNt4poicXicciaCZuZzbibNMTrTIBR3dQ9RBpZQtxN0NV8/640?wx_fmt=webp&from=appmsg&watermark=1#imgIndex=2" "3" >}}

猪可爱，摸摸:)
