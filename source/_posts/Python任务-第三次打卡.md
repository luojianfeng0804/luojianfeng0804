---
title: 'Python任务 第三次打卡 '
date: 2019-06-26 21:43:51
categories: [Python]
tags: [字典, 集合]
description: "从按键取值到集合运算，整理字典、集合、条件表达式与循环语句。"
---
## [字典](https://www.runoob.com/python/python-dictionary.html)
<!-- more -->
字典(dictionary)是除列表以外python之中最灵活的内置数据结构类型。列表是有序的对象集合，字典是无序的对象集合。 
两者之间的区别在于：字典当中的元素是通过键来存取的，而不是通过偏移存取。 
字典用"{ }"标识。字典由索引(key)和它对应的值value组成。
简单的操作如下：
```python
>>> dict = {}
>>> dict['one'] = "This is one"
>>> dict[2] = "This is two"
... print (dict['one'])          # 输出键为'one' 的值
This is one
>>> print (dict[2])              # 输出键为 2 的值
This is two
```
```python
>>> tinydict = {'name': 'john','code':6734, 'dept': 'sales'}
>>> print (tinydict)             # 输出完整的字典
{'name': 'john', 'code': 6734, 'dept': 'sales'}
>>> print (tinydict.keys())      # 输出所有键
dict_keys(['name', 'code', 'dept'])
>>> print (tinydict.values())    # 输出所有值
dict_values(['john', 6734, 'sales'])
```
字典的每个键值 key=>value 对用冒号 : 分割，每个键值对之间用逗号 , 分割，整个字典包括在花括号 {} 中 ,键一般是唯一的，如果重复最后的一个键值对会替换前面的，值不需要唯一。
格式如下所示： 
```python
>>> d = {'a': 1, 'b': 2, 'b': '3'}
>>> d['b']
'3'
>>> d
{'a': 1, 'b': '3'}
```
向字典添加新内容的方法是增加新的键/值对，修改或删除已有键/值对如下实例:
```python
>>> d = {'a': 1, 'b': 2}
>>> d['a'] = 4            #修改字典的数据
>>> d['c'] = 5            #添加字典里的数据
>>> print (d)             # 输出完整的字典
{'a': 4, 'b': 2, 'c': 5}
>>> del d['b']            # 删除键是'Name'的条目
>>> print (d)             # 输出完整的字典
{'a': 4, 'c': 5}
>>> d.clear()             # 清空字典所有条目
>>> print (d)             # 输出完整的字典
{}
```
键必须不可变，所以可以用数字，字符串或元组充当，所以用列表就不行，如下实例：
```python
>>> dict = {['Name']: 'Zara', 'Age': 7}
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: unhashable type: 'list'
```
Python字典包含了以下内置函数：

|序号 |函数及描述|
|:---:| :-:|
|  1  | cmp(dict1, dict2) 比较两个字典元素。                             |
|  2  | len(dict) 计算字典元素个数，即键的总数。                         |
|  3  | str(dict) 输出字典可打印的字符串表示。                           |
|  4  | type(variable) 返回输入的变量类型，如果变量是字典就返回字典类型。|

Python字典包含了以下内置方法：

|序号|函数及描述|
|:-:| :-: |
|1|dict.clear()删除字典内所有元素| 
|2|dict.copy()返回一个字典的浅复制|
|3|dict.fromkeys(seq[, val])创建一个新字典，以序列 seq 中元素做字典的键，val 为字典所有键对应的初始值|
|4|dict.get(key, default=None)返回指定键的值，如果值不在字典中返回default值|
|5|dict.has_key(key)如果键在字典dict里返回true，否则返回false|
|6|dict.items()以列表返回可遍历的(键, 值) 元组数组|
|7|dict.keys()以列表返回一个字典所有的键|
|8|dict.setdefault(key, default=None)和get()类似, 但如果键不存在于字典中，将会添加键并将值设为default|
|9|dict.update(dict2)把字典dict2的键/值对更新到dict里|
|10|dict.values()以列表返回字典中的所有值|
|11|pop(key[,default])删除字典给定键 key 所对应的值，返回值为被删除的值。key值必须给出。 否则，返回default值。|
|12|popitem()随机返回并删除字典中的一对键和值。|
## [集合](https://www.runoob.com/python3/python3-set.html) 
集合（set）是一个无序的不重复元素序列。
可以使用大括号 { } 或者 set() 函数创建集合，注意：创建一个空集合必须用 set() 而不是 { }，因为 { } 是用来创建一个空字典。 
创建格式：
```python
parame = {value01,value02,...}
或者
set(value)
```
### 集合的基本操作

|序号 |函数及描述|
|:-:| :-: |
|1、添加元素|s.add( x )将元素 x 添加到集合 s 中，如果元素已存在，则不进行任何操作。或s.update( x )x 可以有多个，用逗号分开。|
|2、移除元素|s.remove( x )将元素 x 从集合 s 中移除，如果元素不存在，则会发生错误或s.discard( x )如果元素不存在，也不会发生错误。s.pop()在脚本模式下可以随机删除一个元素，交互模式则是删除最后一个|
|3、计算集合元素个数|len(s)计算集合 s 元素个数。|
|4、清空集合|s.clear()清空集合 s。|
|5、判断元素是否在集合中存在|x in s判断元素 x 是否在集合 s 中，存在返回 True，不存在返回 False。|
[完整方法列表看这里](https://www.runoob.com/python3/python3-set.html)
## [判断语句](https://www.runoob.com/python3/python3-conditional-statements.html)
Python中if语句的一般形式如下所示：
```python
if condition_1:
    statement_block_1
elif condition_2:
    statement_block_2
else:
    statement_block_3
```
举个例子：
```python
>>> a = 4
>>> if a ==3:
...  print('true')
... elif a==4:
...  print("true")
... else:
...  print('false')
...
true
```
## 三目运算符
Python中三目运算符其实就是选择语句的变体
```python
a if b else c
```
即b是真的则输出a，否则输出c。
## [循环语句](https://www.runoob.com/python3/python3-loop.html)
Python中的循环语句有 for 和 while。
```python
while 循环条件:
 循环体
```
是否为循环体主要看缩进是否相同
```python
for <variable> in <sequence>:
    <statements>
else:
    <statements>
```
举个for循环的例子：
```python
>>>languages = ["C", "C++", "Perl", "Python"] 
>>> for x in languages:
...     print (x)
... 
C
C++
Perl
Python
```