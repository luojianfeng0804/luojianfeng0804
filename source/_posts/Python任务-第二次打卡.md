---
title: 'Python任务 第二次打卡 '
date: 2019-06-23 23:18:16
categories: [Python]
tags: [列表, 字符串]
description: "比较列表和元组的用法，结合示例练习索引、切片和字符串处理。"
---
## 列表（list）
<!-- more -->
### 1.[列表简介](https://www.runoob.com/python/python-variable-types.html)
List（列表） 是 Python 中使用最频繁的数据类型。
列表可以完成大多数集合类的数据结构实现。它支持字符，数字，字符串甚至可以包含列表（即嵌套）。
列表用 [ ] 标识，是 python 最通用的复合数据类型。
列表中值的切割也可以用到变量 [头下标:尾下标] ，就可以截取相应的列表，从左到右索引默认 0 开始，从右到左索引默认 -1 开始，下标可以为空表示取到头或尾。
![分割示意图](1.png)
简单实例如下：
```python
>>> list = [ 'runoob', 786 , 2.23, 'john', 70.2 ]
>>> tinylist = [123, 'john']
... print (list)               # 输出完整列表
['runoob', 786, 2.23, 'john', 70.2]
>>> print (list[0])            # 输出列表的第一个元素
runoob
>>> print (list[1:3])          # 输出第二个至第三个元素
[786, 2.23]
>>> print (list[2:])           # 输出从第三个开始至列表末尾的所有元素
[2.23, 'john', 70.2]
>>> print (tinylist * 2)       # 输出列表两次
[123, 'john', 123, 'john']
>>> print (list + tinylist)    # 打印组合的列表
['runoob', 786, 2.23, 'john', 70.2, 123, 'john']
```
### 2.基本操作
[参考链接](https://docs.python.org/zh-cn/3.7/tutorial/datastructures.html?highlight=pop)
list.append(x)
在列表的末尾添加一个元素。相当于 a[len(a):] = [x] 。
list.pop([i])
删除列表中给定位置的元素并返回它。如果没有给定位置，a.pop() 将会删除并返回列表中的最后一个元素。（ 方法签名中 i 两边的方括号表示这个参数是可选的，而不是要你输入方括号。你会在 Python 参考库中经常看到这种表示方法)。
del 语句
有一种方式可以从列表按照给定的索引而不是值来移除一个元素: 那就是 del 语句。 它不同于会返回一个值的 pop() 方法。 del 语句也可以用来从列表中移除切片或者清空整个列表（我们之前用过的方式是将一个空列表赋值给指定的切片）。del 也可以被用来删除整个变量
list.copy()
返回列表的一个浅拷贝。相当于 a[:] 。
示例如下：
```python
>>> list = [ 'runoob', 786 , 2.23, 'john', 70.2 ]
>>> list.append(4)    #list末尾加上4这个新元素
>>> list
['runoob', 786, 2.23, 'john', 70.2, 4]
>>>
>>> a = list.pop(3)    #获取liat第3号位置的元素
>>> a
'john'
>>>
>>> del list[1] #删除list第1号位置的元素
>>> list
['runoob', 2.23, 70.2, 4]
>>>
>>> list1 = list.copy()
>>> list
['runoob', 2.23, 70.2, 4]
```
## 元组
### 1.[元组简介](https://www.runoob.com/python/python-variable-types.html)
元组是另一个数据类型，类似于 List（列表）。
元组用 () 标识。内部元素用逗号隔开。但是元组不能二次赋值，相当于只读列表。
简单实例如下：
```python
>>> tuple = ( 'runoob', 786 , 2.23, 'john', 70.2 )
>>> tinytuple = (123, 'john')
>>>
... print (tuple)               # 输出完整元组
('runoob', 786, 2.23, 'john', 70.2)
>>> print (tuple[0])            # 输出元组的第一个元素
runoob
>>> print (tuple[1:3])          # 输出第二个至第四个（不包含）的元素
(786, 2.23)
>>> print (tuple[2:])           # 输出从第三个开始至列表末尾的所有元素
(2.23, 'john', 70.2)
>>> print (tinytuple * 2)       # 输出元组两次
(123, 'john', 123, 'john')
>>> print (tuple + tinytuple)   # 打印组合的元组
('runoob', 786, 2.23, 'john', 70.2, 123, 'john')
```
## 字符串
### 1.[字符串简介](https://www.runoob.com/python/python-variable-types.html)
字符串或串(String)是由数字、字母、下划线组成的一串字符。
一般记为 :
s="a1a2···an"(n>=0)
它是编程语言中表示文本的数据类型。 
python的字串列表有2种取值顺序:
从左到右索引默认0开始的，最大范围是字符串长度少1
从右到左索引默认-1开始的，最大范围是字符串开头
加号（+）是字符串连接运算符，星号（*）是重复操作。
如果你要实现从字符串中获取一段子字符串的话，可以使用 [头下标:尾下标] 来截取相应的字符串，其中下标是从 0 开始算起，可以是正数或负数，下标可以为空表示取到头或尾。
[头下标:尾下标] 获取的子字符串包含头下标的字符，但不包含尾下标的字符。