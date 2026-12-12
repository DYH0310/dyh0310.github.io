---
title: "从零开始的数据库随笔"
date: "2026-01-18T15:53:00+08:00"
topic: "数据库"
description: "从 CMU 15-445 开始，沿着一张选课表，梳理关系代数、SQL 聚合、窗口函数与嵌套查询。"
source: "https://mp.weixin.qq.com/s/rRBUxtE71_8GH-c81CpepA"
byline: "终于放寒假的"
---

虽然期末周考的一大坨，但是应该学的内容还是得去学一学，so here we are

因为周中还有别的事情，因此争取寒假的六周，每周日能够更新一次:)，现在看的内容是CMU 15-445 Database system，随手记一些内容

希望你们喜欢~

---

我们先来看一个最基本的应用层面的东西——SQL和Modern SQL，拜某门两个字与六个字的课程所赐，已经对基础的内容有理解了，我们简单的深入一下。

在早期的数据库管理系统中，逻辑层（我们想要什么数据）和物理层（数据的存储方式）耦合的很紧，一但我们希望更改存储方式，应用的代码也必须发生很大变化。

于是，在1960年后期，当时在IBM的Ted Codd提出，使用关系模型来避免这个问题。关系模型包括三个概念：

- 结构（Structure），即用关系来定义数据的逻辑结构，独立于物理存储规则
- 完整性（Integrity），即用各种约束保证数据满足一定规则
- 操作（Manipulation），即用一套接口来访问和修改数据。

这个想法的一个好处是为我们提供了数据独立性，即用户只关心”表长什么样、要查什么“，而不用关心底层的数据结构是什么，很好的是我们也可以用在硬件和负载变化的时候，自主调整物理布局，而不影响应用逻辑。

关系模型还有以下的术语：

- tuple：表中的一行，是一组属性值。属性可以是NULL，表示不存在
- 主键（Primary key）：唯一标识一行tuple的属性组合
- 外键（Foreign key）：一个表中的某个属性，指向另一个表中的主键
- 约束：用户定义必须满足的条件

---

我们在操作数据的时候，有两种类型：其一是过程式，即我们告诉数据库怎么做，比如用一个for循环之类的；其二是非过程式：即我们只告诉数据库要什么，数据库会自己选择做法。SQL就是后者，这也是数据库研究的一个重点方向——我们如何优化数据的查询。

怎么，我们如何进行理论的研究呢？我们引入关系代数。关系代数是什么？是一组对关系进行操作的基本关系的基本算子，每个算子输入一个或多个的关系，然后输出一个新的关系。通过把这些算子串起来，我们就可以表示出复杂的查询。

基本算子有哪些？

- 选择：$\sigma_{P}(Q)$，表示从 $Q$ 中寻找符合条件 $P$ 的tuple.

比如：$\sigma_{a\_id='a2'}(R)$。在 SQL 中即可表示为 SELECT * FROM R WHERE a_id='a2';

- 投影：$\pi_{A1,A2,...,A_n}(R)$ ，从关系中“只保留某些属性列”，可以重排顺序。

比如：$\pi_{b\_id-100}(\sigma_{a\_id='a2'}(R))$。在 SQL 中即可表示为 SELECT b_id-100 FROM R WHERE a_id='a2';

- 并：合并两个关系中“至少出现在一个关系中的tuple”。

例如：$R\cup S$，即在 SQL 为：(SELECT * FROM R) UNION ALL (SELECT * FROM S);

- 交：取“同时出现在两个关系中的tuple”。

例如：$R\cap S$，即在 SQL 为：(SELECT * FROM R) INTERSECT (SELECT * FROM S);

- 差：取“在第一个关系中出现但不在第二个关系中出现的tuple”。

例如：$R - S$，即在 SQL 为：(SELECT * FROM R) EXCEPT (SELECT * FROM S);

- 笛卡尔积：输出“两个关系所有tuple的所有组合”。

例如：$R\times S$，即在 SQL 为：SELECT * FROM R, S;

- 连接：把两个关系中“在共享属性上值相等的tuple”组合起来。

例如：$R\Join S$，即在 SQL 为：SELECT * FROM R JOIN S USING (ATTRIBUTE1, ATTRIBUTE2, ...);

那么，关系代数是何意味呢？我们来看下面两个表达式：

1. $\sigma_{a\_id=102}(R\Join S)$
2. $R\Join (\sigma_{a\_id=102}(S))$

一个是先连接两个表，然后再做选择，另一个则是先做选择，再将结果连接，这两者是相同的

但是，假如 S 有 $10^{10}$ 行，但是只有一行满足 $a\_id=102$，那么第二种方式会快非常多。我们可以借助交换代数，在很多的等价方式之间做优化选择。

---

接下来是简简单单的SQL，托某位老师的福，这一块确实掌握的比较仔细（在ctpp上抄了半页结果一点没用到），不过我们还是来看看。

SQL 包含多个子语言：

- DML：SELECT / INSERT / UPDATE / DELETE
- DDL：表、索引、视图等结构定义
- DCL：权限与安全控制

还包括视图、约束、事务等内容

首先是聚合函数：聚合函数输入一组元组，输出单一标量值：包括 AVG、MIN、MAX、SUM、COUNT

特点：

- 只能用于 SELECT 输出列表

例如：我们希望输出所有在 'login' 字段带有 "@cs" 字段的学生：

~~~sql
SELECT COUNT(*) FROM student WHERE login LIKE '%@cs';
~~~

- COUNT / SUM / AVG 支持 DISTINCT

例如：我们希望输出所有在 'login' 字段带有 "@cs" 字段的学生，在去重后输出：

~~~sql
SELECT COUNT(DISTINCT login) FROM student WHERE login LIKE '%@cs';
~~~

- 多个聚合可同时出现

例如：我们希望输出满足上述条件的学生以及他们的平均GPA（害怕）

~~~sql
SELECT AVG(gpa), COUNT(sid) FROM student WHERE login LIKE '%@cs';
~~~

- 非聚合列若出现在 SELECT 中，必须出现在 GROUP BY 中

例如：输出每个学生在不同课程的平均绩点：

~~~sql
SELECT AVG(s.gpa), e.cid FROM enrolled AS e JOIN student AS s WHERE e.sid=s.sid GROUP BY e.cid
~~~

- HAVING 用于对聚合结果过滤（类似 GROUP BY 的 WHERE）

例如：输出所有学生平均绩点高于3.9的所有课程：

~~~sql
SELECT AVG(s.gpa) AS avg_gpa, e.cid FROM enrolled AS e, student AS s WHERE e.sid = s.sid GROUP BY e.cid HAVING avg_gpa > 3.9;
~~~

---

字符串操作：用 LIKE 进行匹配，用 "%" 表示匹配任意子串，”_" 表示匹配任意单个字符，用 "||" 表示字符串的拼接

那么在输出的时候，我们可以怎么处理呢？

- 把结果导入一个新的表中：

~~~sql
SELECT DISTINCT cid INTO CourseIDs FROM enrolled;
~~~

- 把结果导入已经存在的表中：

~~~sql
INSERT INTO CourseIDs (SELECT DISTINCT cid FROM enrolled);
~~~

- 输出流按照 grade 字段升序（默认）

~~~sql
SELECT sid, grade FROM enrolled WHERE cid='1234' ORDER BY grade;
~~~

- 按照 grade 字段按照降序输出：

~~~sql
SELECT sid, grade FROM enrolled WHERE cid='1234' ORDER BY grad DESC;
~~~

- 按照 grade 字段降序输出，相同的则用 sid 升序排列：

~~~sql
SELECT sid, grade FROM enrolled WHERE cid='1234' ORDER BY grad DESC, sid ASC;
~~~

- 限制输出10个：

~~~sql
SELECT sid, grade FROM enrolled WHERE cid='1234' ORDER BY grad DESC, sid ASC LIMIT 10;
~~~

---

窗口函数：在不折叠行的前提下，对一组相关行做“局部聚合/排序/编号”等计算。

假如我们想要找每一门课成绩第二好的学生：

~~~sql
SELECT * FROM (SELECT * , RANK() OVER (PARTITION BY cid ORDER BY grade DESC) AS rank FROM enrolled) AS ranking WHERE ranking.rank=2;
~~~

- PARTITION BY：把整张结果表按某些列“分区”（类似 GROUP BY 的分组）。
- ORDER BY：在每个分区内部排序。

我们上面的思路即：

1. 先把每门课的学生按照成绩排名：SELECT * ,RANK() OVER (PARTITION BY cid ORDER BY grade DESC) AS rank FROM enrolled

- 从 enrolled 中取出所有选课记录
- 按照课程编号 cid 分组
- 在每一个课程的内部，按照 grade 由高到低排序
- 给排序后的每一行加上一个排名 rank

1. 只保留 rank = 2 的学生：SELECT * FROM ( ... ) AS ranking WHERE ranking.rank = 2;

嵌套查询：在一个 SELECT 里面再塞一个 SELECT。作用域的规则的是：内层查询可以用外层查询的列，但是外层不能用内层

例如：在 student 表中找到所有选了 "CS0501" 课程的学生的 sid 对应的 name

~~~sql
SELECT name FROM student WHERE sid IN ( SELECT sid FROM enrolled WHERE cid='CS0501');
~~~

又如：找到所有至少在一门课程中取得第一的学生的名称和 sid

~~~sql
SELECT student.sid, name FROM student JOIN (SELECT MAX(sid) AS sid FROM enrolled) AS max_e ON student.sid=max_e.sid;
~~~

---

以上就是SQL的一些基本内容，以后我们则会有更加深入的理解。由于公众号呈现问题（比较懒），SQL语句不甚美观，还请见谅。

后续应该会有更加深入的内容 :)
