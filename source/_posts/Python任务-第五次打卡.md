---
title: 'Python任务-第五次打卡 '
date: 2019-07-02 08:21:27
categories: [Python]
tags: [面向对象, 正则表达式]
description: "用类和继承组织代码，再用 match、search 和 sub 对比正则匹配、查找与替换。"
---
## [类与对象](https://www.runoob.com/python3/python3-class.html)
<!-- more -->
### 类的定义
Python中的类与对象的思想与C++、Java十分相似，区别主要在语法方面。
类的申明：
```python
class ClassName:
    <statement-1>
    .
    .
    .
    <statement-N>
```
类有一个名为 __init__() 的特殊方法（构造方法），该方法在类实例化时会自动调用，像下面这样：
```python
def __init__(self):
    self.data = []
```
当然， __init__() 方法可以有参数，参数通过 __init__() 传递到类的实例化操作上。例如:
![](1.jpg)
注意其中的self参数，self代表类的实例，而非类，类的方法与普通的函数只有一个特别的区别——它们必须有一个额外的第一个参数名称, 按照惯例它的名称是 self。
self 代表的是类的实例，代表当前对象的地址，而 self.class 则指向类。self 不是 python 关键字
举个例子：
![](2.jpg)
### 类的继承
Python 同样支持类的继承，派生类的定义如下所示:
```python
class DerivedClassName(BaseClassName1):
    <statement-1>
    .
    .
    .
    <statement-N>
```
### 类属性与方法
类的私有属性
__private_attrs：两个下划线开头，声明该属性为私有，不能在类的外部被使用或直接访问。在类内部的方法中使用时 self.__private_attrs。
类的方法
在类的内部，使用 def 关键字来定义一个方法，与一般函数定义不同，类方法必须包含参数 self，且为第一个参数，self 代表的是类的实例。
self 的名字并不是规定死的，也可以使用 this，但是最好还是按照约定是用 self。
类的私有方法
__private_method：两个下划线开头，声明该方法为私有方法，只能在类的内部调用 ，不能在类的外部调用。self.__private_methods。 
### 类的专有方法：
* __init__ : 构造函数，在生成对象时调用
* __del__ : 析构函数，释放对象时使用
* __repr__ : 打印，转换
* __setitem__ : 按照索引赋值
* __getitem__: 按照索引获取值
* __len__: 获得长度
* __cmp__: 比较运算
* __call__: 函数调用
* __add__: 加运算
* __sub__: 减运算
* __mul__: 乘运算
* __truediv__: 除运算
* __mod__: 求余运算
* __pow__: 乘方
## [正则表达式](https://www.runoob.com/python3/python3-reg-expressions.html)
正则表达式是一个特殊的字符序列，它能帮助你方便的检查一个字符串是否与某种模式匹配。re 模块使 Python 语言拥有全部的正则表达式功能。 
compile 函数根据一个模式字符串和可选的标志参数生成一个正则表达式对象。该对象拥有一系列方法用于正则表达式匹配和替换。 
re 模块也提供了与这些方法功能完全一致的函数，这些函数使用一个模式字符串做为它们的第一个参数。
[正则表达式教程](https://www.runoob.com/regexp/regexp-tutorial.html)
典型的搜索和替换操作要求您提供与预期的搜索结果匹配的确切文本。虽然这种技术对于对静态文本执行简单搜索和替换任务可能已经足够了，但它缺乏灵活性，若采用这种方法搜索动态文本，即使不是不可能，至少也会变得很困难。
通过使用正则表达式，可以：
* 测试字符串内的模式。
例如，可以测试输入字符串，以查看字符串内是否出现电话号码模式或信用卡号码模式。这称为数据验证。
* 替换文本。
可以使用正则表达式来识别文档中的特定文本，完全删除该文本或者用其他文本替换它。
* 基于模式匹配从字符串中提取子字符串。
可以查找文档内或输入域内特定的文本。
### [语法](https://www.runoob.com/regexp/regexp-syntax.html)
正则表达式(regular expression)描述了一种字符串匹配的模式（pattern），可以用来检查一个串是否含有某种子串、将匹配的子串替换或者从某个串中取出符合某个条件的子串等。
例如：
* runoo+b，可以匹配 runoob、runooob、runoooooob 等，+ 号代表前面的字符必须至少出现一次（1次或多次）。 
* runoo*b，可以匹配 runob、runoob、runoooooob 等，* 号代表字符可以不出现，也可以出现一次或者多次（0次、或1次、或多次）。 
* colou?r 可以匹配 color 或者 colour，? 问号代表前面的字符最多只可以出现一次（0次、或1次）。 
构造正则表达式的方法和创建数学表达式的方法一样。也就是用多种元字符与运算符可以将小的表达式结合在一起来创建更大的表达式。正则表达式的组件可以是单个的字符、字符集合、字符范围、字符间的选择或者所有这些组件的任意组合。
正则表达式是由普通字符（例如字符 a 到 z）以及特殊字符（称为"元字符"）组成的文字模式。模式描述在搜索文本时要匹配的一个或多个字符串。正则表达式作为一个模板，将某个字符模式与所搜索的字符串进行匹配。
## [re模块](https://www.runoob.com/python3/python3-reg-expressions.html)
### re.match函数
re.match 尝试从字符串的起始位置匹配一个模式，如果不是起始位置匹配成功的话，match()就返回none。
函数语法：
```python
re.match(pattern, string, flags=0)
```
函数参数说明：

|参数|描述|
|:-:|:-|
|pattern|匹配的正则表达式|
|string|要匹配的字符串。|
|flags|标志位，用于控制正则表达式的匹配方式，如：是否区分大小写，多行匹配等等。|
### re.search方法
re.search 扫描整个字符串并返回第一个成功的匹配。
函数语法：
```python
re.search(pattern, string, flags=0)
```
函数参数说明：

|参数|描述|
|:-:|:-|
|pattern|匹配的正则表达式|
|string|要匹配的字符串。|
|flags|标志位，用于控制正则表达式的匹配方式，如：是否区分大小写，多行匹配等等。|
### re.match与re.search的区别
re.match只匹配字符串的开始，如果字符串开始不符合正则表达式，则匹配失败，函数返回None；而re.search匹配整个字符串，直到找到一个匹配。
### 检索和替换
Python 的re模块提供了re.sub用于替换字符串中的匹配项。
语法：
```python
re.sub(pattern, repl, string, count=0, flags=0)
```
参数：
* pattern : 正则中的模式字符串。
* repl : 替换的字符串，也可为一个函数。
* string : 要被查找替换的原始字符串。
* count : 模式匹配后替换的最大次数，默认 0 表示替换所有的匹配。
* flags : 编译时用的匹配模式，数字形式。
前三个为必选参数，后两个为可选参数。
## [http请求](https://www.runoob.com/python3/python3-socket.html)
Python 提供了两个级别访问的网络服务。：
* 低级别的网络服务支持基本的 Socket，它提供了标准的 BSD Sockets API，可以访问底层操作系统Socket接口的全部方法。
* 高级别的网络服务模块 SocketServer， 它提供了服务器中心类，可以简化网络服务器的开发。
[http模块是Python Internet 重要模块之一](https://docs.python.org/zh-cn/3.7/library/http.html#module-http)