---
title: SQL作业第四弹
date: 2019-05-21 21:28:59
categories: [数据库]
tags: [MySQL, SQL]
description: "根据行程表和用户表计算每日取消率，再查询部门薪资前三名并处理并列排名。"
---
## 项目十 

Trips 表中存所有出租车的行程信息，Users 表存所有用户。
<!--more-->
写一段 SQL 语句查出2013年10月1日至2013年10月3日期间非禁止用户的取消率。
```sql
CREATE TABLE Trips (
Id INT,
Client_Id INT,
Driver_Id INT,
City_Id INT,
Status VARCHAR(10),
Request_at DATE,
foreign key(Client_Id) references Users(Users_Id),
foreign key(Driver_Id) references Users(Users_Id)
);

INSERT INTO Trips  VALUES('1','1','10','1','completed','2013-10-01');
INSERT INTO Trips  VALUES('2','2','11','1','cancelled_by_driver','2013-10-01' );
INSERT INTO Trips  VALUES('3','3','12','6','completed','2013-10-01' );
INSERT INTO Trips  VALUES('4','4','13','6','cancelled_by_client','2013-10-01' );
INSERT INTO Trips  VALUES('5','1','10','1','completed','2013-10-02');
INSERT INTO Trips  VALUES('6','2','11','6','completed','2013-10-02' );
INSERT INTO Trips  VALUES('7','3','12','6','completed','2013-10-02' );
INSERT INTO Trips  VALUES('8','2','12','12','completed','2013-10-03' );
INSERT INTO Trips  VALUES('9','3','10','12','completed','2013-10-03' );
INSERT INTO Trips  VALUES('10','4','13','12','cancelled_by_driver','2013-10-03' );


CREATE TABLE Users (
Users_Id INT,
Banned CARCHAR(3),
Role VARCHAR(10)
);

INSERT INTO Users  VALUES('1','No','client');
INSERT INTO Users  VALUES('2','Yes','client');
INSERT INTO Users  VALUES('3','No','client');
INSERT INTO Users  VALUES('4','No','client');
INSERT INTO Users  VALUES('10','No','driver');
INSERT INTO Users  VALUES('10','No','driver');
INSERT INTO Users  VALUES('11','No','driver');
INSERT INTO Users  VALUES('12','No','driver');
INSERT INTO Users  VALUES('13','No','driver');

SELECT Request_at as Day,ROUND(count(Status != 'completed' OR NULL)/count(*),2) as "Cancellation Rate"
FROM Users,Trips
WHERE Trips.Client_Id = users.Users_Id
AND Banned="no" AND Request_at BETWEEN "2013-10-1" AND "2013-10-3"
GROUP BY Request_at;
```
## 项目十一

输出找出每个部门工资前三高的员工， 将项目7中的employee表清空，重新插入数据
```sql
CREATE TABLE Employee (
ID INT,
Name VARCHAR(25),
Salary INT,
DepartmentId INT
);

DELETE 
FROM Employee;

INSERT INTO Employee VALUES(1,"Joe",70000,1);
INSERT INTO Employee VALUES(2,"Henry",80000,2);
INSERT INTO Employee VALUES(3,"Sam",60000,2);
INSERT INTO Employee VALUES(4,"Max",90000,1);
INSERT INTO Employee VALUES(5,"Janet",69000,1);
INSERT INTO Employee VALUES(6,"Randy",85000,1);

SELECT d.Name Department, e.Name Employee2, e.Salary Salary 
FROM Employee2 e inner join Department d 
ON e.DepartmentId = d.Id
WHERE (
	SELECT COUNT(c.Salary) 
	from Employee2 c
	WHERE e.Salary < c.Salary and e.DepartmentId = c.DepartmentId
) < 3
ORDER BY e.DepartmentId, e.Salary DESC;
```

## 项目十二
```sql
SELECT t.score,
(SELECT COUNT(s.score)+1 
FROM scores s 
WHERE s.score>t.score) rank 
FROM scores t 
ORDER BY t.score DESC;

```