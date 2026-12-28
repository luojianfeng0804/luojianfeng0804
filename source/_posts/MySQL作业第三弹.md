---
title: MySQL作业第三弹
date: 2019-05-18 20:25:53
categories: [数据库]
tags: [MySQL, SQL]
description: "每个部门工资最高的人怎么查？用员工表、座位表和成绩表练习关联查询与排名。"
---
## 文件转换

这里尝试了使用Navicat图形化界面来将SQL文件转换成CSV文件但是惊奇的发现导出文件里竟然没有CSV类型
<!--more-->
![](1.jpg)
后来尝试了SQL语句来进行导出，语句下次在这里补上

## 求每个部门薪资最高的人
我本来想像上次用类似的输出ID最小的Email那题一样，把MIN改成MAX就行了，结果这里还要输出最大的那个人的名字等其他信息，所以我在之前的代码的基础上做了一定的改变
```sql
CREATE TABLE Employee (
ID INT,
Name VARCHAR(25),
Salary INT,
DepartmentId INT
);
INSERT INTO Employee VALUES('1','Joe','7000','1');
INSERT INTO Employee VALUES('2','Henry','8000','2');
INSERT INTO Employee VALUES('3','Sam','6000','2');
INSERT INTO Employee VALUES('4','Max','9000','1');

CREATE TABLE Department(
Id INT PRIMARY KEY,
Name varchar(10) NOT NULL
);
INSERT INTO Department VALUES(1,'IT');
INSERT INTO Department VALUES(2,'Sales');

SELECT D.Name as Department, E1.Name as Employee, E1.Salary as Salary
FROM Employee E1 join Department D
WHERE E1.DepartmentId = D.Id and E1.Salary = (
	SELECT MAX(Salary) 
	from Employee E2 
	WHERE E1.DepartmentId = E2.DepartmentId);
```

## 座位改变
我本来以为这里需要用UPDATE语句来进行表的修改，但众所周知，两个数据的交换要引入新的变量，而在SQL里，我还没了解到这方面的内容，所以就仿照网上的大神的写法，写了一个SELECT语言的
```sql
CREATE TABLE seat (
ID INT,
Name VARCHAR(25)
);
INSERT INTO seat VALUES('1','Abbot');
INSERT INTO seat VALUES('2','Doris');
INSERT INTO seat VALUES('3','Emrson');
INSERT INTO seat VALUES('4','Green');
INSERT INTO seat VALUES('5','Jeames');

SELECT id-1 as id,Name
FROM seat
WHERE id % 2=0

UNION

SELECT id+1 as id,Name
FROM seat
WHERE id % 2=1 AND id < (SELECT COUNT(*) from seat)

UNION

SELECT *
FROM seat
WHERE id % 2=1 AND id =(SELECT COUNT(*) from seat)
```
## 成绩排序
此题代码如下
```sql

INSERT INTO Scores VALUES(1,3.50);
INSERT INTO Scores VALUES(2,3.65);
INSERT INTO Scores VALUES(3,4.00);
INSERT INTO Scores VALUES(4,3.85);
INSERT INTO Scores VALUES(5,4.00);
INSERT INTO Scores VALUES(6,3.65);

SELECT s.Score,COUNT(s.score) AS rank
	FROM scores a JOIN scores s ON a.score<=s.score
	GROUP BY a.id 
	ORDER BY a.score DESC;
```