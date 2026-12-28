---
title: MySQL作业第二弹
date: 2019-05-16 19:37:09
categories: [数据库]
tags: [MySQL, SQL]
description: "从一张选课表出发，练习分组计数、条件更新、表连接和重复记录的处理。"
---
## 项目三 

创建如下所示的courses 表 ，有: student (学生) 和 class (课程)。
查找超过5名学生的课
<!--more-->

 | student | class      | 
 |:-:| :-: | 
 | A       | Math       |
 | B       | English    |
 | C       | Math       | 
 | D       | Biology    | 
 | E       | Math       | 
 | F       | Computer   | 
 | G       | Math       | 
 | H       | Math       | 
 | I       | Math       | 
 | A       | Math       | 

```sql
CREATE TABLE student (
ID VARCHAR(9),
class VARCHAR(25)
);
INSERT INTO student VALUES('A','Math');
INSERT INTO student VALUES('B','English');
INSERT INTO student VALUES('C','Math'); 
INSERT INTO student VALUES('D','Biology');
INSERT INTO student VALUES('E','Math ');
INSERT INTO student VALUES('F','Computer ');
INSERT INTO student VALUES('G','Math ');
INSERT INTO student VALUES('H','Math ');
INSERT INTO student VALUES('I','Math');
INSERT INTO student VALUES('A','Math');

SELECT class 
FROM student
GROUP BY class
HAVING COUNT(*)  >5;
```
这里特意提到了学生和课程有重复对应的情况
但我在查阅了数据库的书之后
发现了这么一句话：
```sql
COUNT([DISTINCT|ALL]*)
```
所以说这里是已经对重复的情况进行了规避

## 项目四 

创建一个 salary表，如下所示，有m=男性 和 f=女性的值 。
|id|name|sex|salary|
|:-:|:-:|:-:|:-:|
|1|A|m|2500|
|2|B|f|1500| 
|3|C|m|5500| 
|4|D|f|500|
交换所有的 f 和 m 值(例如，将所有 f 值更改为 m，反之亦然)。要求使用一个更新查询，并且没有中间临时表。
```sql
CREATE TABLE salary (
ID INT,
name CHAR,
sex CHAR,
salary INT
);

INSERT INTO salary VALUES('1','A', 'm', '2500');
INSERT INTO salary VALUES('2','B','f','1500');
INSERT INTO salary VALUES('3','C','m','5500'); 
INSERT INTO salary VALUES('4','D','f','500');

UPDATE salary
SET sex = IF (sex = 'f','m','f');
```
这里用到了一个if语句，SQL这里的if语句可以类比与C++或者Java的?三元运算符的用法

## 项目五

组合两张表
```sql
CREATE TABLE Person (
PersonId INT PRIMARY KEY,
FirstName VARCHAR(11),
LastName VARCHAR(11)
);  

INSERT INTO Person VALUES('1',"朱","帅松");
INSERT INTO Person VALUES('2',"刘","昌盛");
INSERT INTO Person VALUES('3',"胡","茂青"); 


CREATE TABLE Address (
AddressId INT PRIMARY KEY,
PersonId INT,
City VARCHAR(9),
State VARCHAR(9)
);  

INSERT INTO Address VALUES('34','1',"周口","荷兰");
INSERT INTO Address VALUES('24','2',"桃江","法国");
INSERT INTO Address VALUES('26','5',"江门","美国");

SELECT FirstName, LastName, City, State
FROM Person LEFT OUTER JOIN Address ON (Person.PersonId = Address.PersonId);
```
这里是一个对两张表的左连接操作,关于其他的连接操作过一会会在后面补充说明

## 项目六
编写一个 SQL 查询，来删除 email 表中所有重复的电子邮箱，重复的邮箱里只保留 **Id ***最小 *的那个。
email表见上一篇文章
```sql
SELECT Email,MIN(ID)
FROM email
GROUP BY Email;
```
这里是对分组进行了进一步的查询，但是我还想做到基于这个对表格内容的删改，但是还没有找到好办法，等找到了再来更新