---
title: MySQL作业第一弹
date: 2019-05-13 14:43:48
categories: [数据库]
tags: [MySQL, SQL]
description: "在 Windows 下安装并启动 MySQL，创建第一张表，再用分组查询找出重复的邮箱。"
---

最近报名参加了一个SQL的学习组织，希望能通过这次的学习来弥补一下我薄弱的SQL基础吧！
这里是我的第一次作业的学习经历
<!--more-->
## MySQL的安装

MySQL是数据库的载体也是数据库运行与处理的平台，下面简单说明一下我的安装过程
首先是在官网上下载最新版本的MySQL
[官网下载链接](https://dev.mysql.com/downloads/mysql/) 
下到最底部会看download的提示，根据自己的情况自取就好
下载完成之后就将压缩包解压到自己打算安装的文件夹下，这里我将其放在了E:\mysql-8.0.16-winx64里，结果就成了
![](1.jpg)
出现了两个mysql-8.0.16-winx64，不过没关系，都是小问题
然后在文件夹下新建一个名为my的记事本文件，内容是：
```ini
[mysql]
# 设置mysql客户端默认字符集
default-character-set=utf8
 
[mysqld]
# 设置3306端口
port = 3306
# 设置mysql的安装目录
basedir=C:\\web\\mysql-8.0.11
# 设置 mysql数据库的数据的存放目录，MySQL 8+ 不需要以下配置，系统自己生成即可，否则有可能报错
# datadir=C:\\web\\sqldata
# 允许最大连接数
max_connections=20
# 服务端使用的字符集默认为8比特编码的latin1字符集
character-set-server=utf8
# 创建新表时将使用的默认存储引擎
default-storage-engine=INNODB
```
这里一定要注意
```ini
 basedir=C:\\web\\mysql-8.0.11
```
的文件路径要改成自己的文件夹路径，比如我的就要改成
```shell
E:\mysql-8.0.16-winx64\mysql-8.0.16-winx64
```
不然在安装过程中会出现错误~~这里爆出的错误真的困扰了我好久~~
接着将记事本的扩展名改成ini
接下来就启动 MySQL 数据库：
以管理员身份打开 cmd 命令行工具，切换你安装路径的\bin文件夹下~~一定要记得用管理员身份打开cmd，不然又是各种错误~~
然后运行命令
```shell
mysqld --initialize --console
```
初始化目录
之后会给你一个root密码，记下来，等下会用到

### 启动服务器

输入以下命令即可启动服务器：
```shell
net start mysql
```
之后就是登陆了

### 登陆服务器

在启动服务器之后的cmd界面键入
```shell
mysql -u root -p  #完整格式是mysql -h 主机名 -u 用户名 -p，其中各参数的说明如下，本地登陆按前面的就好
# -h : 指定客户端所要登录的 MySQL 主机名, 登录本机(localhost 或 127.0.0.1)该参数可以省略;
# -u : 登录的用户名;
# -p : 告诉服务器将会使用一个密码来登录, 如果所要登录的用户名密码为空, 可以忽略此选项。
```
然后会提示
```shell
Enter password:
```
这时就输入之前的密码然后回车（第一次输入会让你修改密码）


## MySQL导入示例数据库

没啥好说的参考[导入数据库教程](https://www.yiibai.com/mysql/how-to-load-sample-database-into-mysql-database-server.html)就行，此过程毫无槽点

## 安装navicat并连接数据库

navicat的安装也没什么好说的，只是与MySQL连接时出了些问题，总是弹1251错误
后来查到了[这篇文章](https://blog.csdn.net/qq84395064/article/details/80709877)
如果你用了这篇文章的方法，此时切记这时的密码已经改成了"root"~~愚蠢的我后来又找了半天的密码各种登不上去数据库~~

## 查询语句的编写

基本的创建语句与插入语句都是用的提供好的，例如：
```sql
CREATE TABLE email (
ID INT NOT NULL PRIMARY KEY,
Email VARCHAR(255)
);
```
```sql
INSERT INTO email VALUES('1','a@b.com');
INSERT INTO email VALUES('2','c@d.com');
INSERT INTO email VALUES('3','a@b.com');
```
其中创建表()内的每一行代表了一个码的属性设置，其中主码需要特别在后面注明PRIMARY KEY

作业要求的两个查询语句我是这么写的：
```sql
SELECT Email 
FROM email
GROUP BY Email 
HAVING count(Email) > 1;
```
```sql
SELECT name,population,area 
FROM world
WHERE (area>3000000)OR(population>25000000 AND GDP>20000000); 
```
这些语句是我按照王珊老师的数据库系统概论一书上的代码编的
同时看到有些大佬是这么写的：
```sql
SELECT email 
FROM email
WHERE email in (SELECT 
Email 
FROM 
email
GROUP BY 
Email 
HAVING
count(Email) > 1);
```
我倒是感觉括号外面的无甚么必要，不知道是什么原理，回头还要再去研究一下


