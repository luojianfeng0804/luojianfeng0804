---
title: Python任务 第一次打卡
date: 2019-06-21 17:34:16
categories: [Python]
tags: [Anaconda, Python 基础]
description: "搭建 Anaconda 环境，认识解释器，试写第一个带输入、输出和条件判断的程序。"
---
## 一、环境搭建：anaconda环境配置、解释器
### 1.环境搭建
<!--more-->
安装是参考了[win10 安装Anaconda3 及系统环境变量配置](https://blog.csdn.net/lihuaqinqwe/article/details/80554799)
我安装的的是Anaconda3-2019.03-Windows-x86_64.exe这个版本
现在anaconda的PATH路径配置可以自动配置，我采用的就是这种默认设置
### 2.解释器
首先看百度的解释[解释器](https://baike.baidu.com/item/解释器/10418965?fr=aladdin)
解释器（英语：Interpreter），又译为直译器，是一种电脑程序，能够把高级编程语言一行一行直接转译运行。解释器不会一次把整个程序转译出来，只像一位“中间人”，每次运行程序时都要先转成另一种语言再作运行，因此解释器的程序运行速度比较缓慢。它每转译一行程序叙述就立刻运行，然后再转译下一行，再运行，如此不停地进行下去。
## 二、python初体验：print and input
print与input函数在[内置函数](https://docs.python.org/zh-cn/3.7/library/functions.html#input)
具体功能可以点击连接查询，其中需要注意其中的input函数默认输入的是string类型
![](1.jpg)
![几个简单的实现](2.jpg)
## 三、python基础讲解：python变量特性+命名规则、注释方法、python中“：”作用、学会使用dir( )及和help( )、import使用、pep8介绍

### 1.Python变量特性和命名规则
参考[Python变量类型](https://www.runoob.com/python/python-variable-types.html)可知
Python变量使用前可以不指定数据类型，但使用前必须赋值
标准数据类型共有五种：
    Numbers（数字）
    String（字符串）
    List（列表）
    Tuple（元组）
    Dictionary（字典）
根据[Python命名规则](https://www.cnblogs.com/ly01/p/4592596.html)
(1)变量名的长度不受限制，但其中的字符必须是字母、数字、或者下划线（_），而不能使用空格、连字符、标点符号、引号或其他字符。
(2)变量名的第一个字符不能是数字，而必须是字母或下划线。
(3)Python区分大小写。
(4)不能将Python关键字用作变量名。

### 2.注释方法
单行注释符号（#）
多行注释用三个单引号 ‘’’ 或者三个双引号 “”” 将注释括起来
### 3.“：”作用
:作用为标识if语句的分支，如：
```python
>>> x = int(input("Please enter an integer: "))
Please enter an integer: 42
>>> if x < 0:
...     x = 0
...     print('Negative changed to zero')
... elif x == 0:
...     print('Zero')
... elif x == 1:
...     print('Single')
... else:
...     print('More')
...
More
```
### 3.使用dir( )及和help( )
[内置函数](https://docs.python.org/zh-cn/3.7/library/functions.html#input)中有这两个函数的说明
 dir([object])如果没有实参，则返回当前本地作用域中的名称列表。如果有实参，它会尝试返回该对象的有效属性列表。
 help([object])启动内置的帮助系统（此函数主要在交互式中使用）。如果没有实参，解释器控制台里会启动交互式帮助系统。如果实参是一个字符串，则在模块、函数、类、方法、关键字或文档主题中搜索该字符串，并在控制台上打印帮助信息。如果实参是其他任意对象，则会生成该对象的帮助页。

### 4. import语句
[Python简单语句](https://docs.python.org/zh-cn/3.7/reference/simple_stmts.html#import)中有import的介绍：
基本的 import 语句（不带 from 子句）会分两步执行:
    查找一个模块，如果有必要还会加载并初始化模块。
    在局部命名空间中为 import 语句发生位置所处的作用域定义一个或多个名称。
### 5.pep8
[PEP8](https://legacy.python.org/dev/peps/pep-0008/)是Python的编码规范

## python数值基本知识
[Python 变量类型](https://www.runoob.com/python/python-variable-types.html)
[Python运算符](https://www.runoob.com/python/python-operators.html#ysf1)

