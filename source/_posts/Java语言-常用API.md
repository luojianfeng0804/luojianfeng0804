---
title: Java语言 常用API
date: 2019-06-14 21:43:11
categories: [Java]
tags: [API, ArrayList]
description: "从导包和创建对象开始，整理 Scanner、Random、数组与 ArrayList 的常用写法。"
---
API(Applicatiaon Programming Interface),应用程序接口。Java API是JDK中提供给我们实用类的说明文档。
<!--more-->
引用类型的一般使用步骤：
### 1.导包
```java
import 包路径.类名称;
```
如果需要使用的目标类和当前类在同一个包下，可以省略导包语句
### 2.创建
```java
类名称 对象名 = new 类名称();
```
### 3.使用
```java
对象名 成员方法名();
```

## Scanner类
Scanner类的功能：可以实现键盘输入数据
位于 java.util 包中
### 1.导包
```java
import java.util.Scanner;
```
### 2.创建
```java
Scanner sc = new Scanner(System.in);//System.in代表从键盘输入
```
### 3.获取键盘输入的int数据
```java
int num = sc.nextInt();//()里写进制，缺省代表十进制
```
### 3.获取键盘输入的字符串
```java
String str = sc.next();//键盘输入的其实都是字符串，next表示对这个字符串不做处理
```

## 匿名对象
匿名对象就是只有右边的对象，没有左边的名字和赋值运算符。
```java
new 类名称();
```
常用于参数传递以及返回值等只使用一次的类对象

## Random类
Random类的功能：可以生成随机数
位于 java.util 包中
### 1.导包
```java
import java.util.Random;
```
### 2.创建
```java
Random r = new Random();
```
### 3.获取int型随机数
```java
int num = r.nextInt();//()里缺省代表所有int型数值都可以
//参数代表范围，一个左闭右开区间，如()里是3，可能的取值范围是0~2
```

## 对象数组与ArrayList集合
比如定义了一个Person类，可以用：
```java
Person [] array = new Person[3] //用array来放置3个Person的对象
```
但是对象数组有个严重的问题，一旦创建，程序运行期间长度不变
而ArrayList的长度可以改变，这个类也在java.util包中
对于ArrayList来说，有一个<E>代表泛型（代表装在集合中的所有元素，全都是统一的什么类型）。
### 1.导包
```java
import java.util.ArrayList;
```
### 2.创建
```java
ArrayList<string> list = new ArrayList<string>();
//对于ArrayList来说，直接打印得到的不是地址值，而是内容。内容是空，得到的是空的[]
```
### 3.常用方法
```java
public boolean add(E e);//括号里必须写声明的类型
public E get(int index);//从集合中读取数据,参数是索引编号
public E remove(int index);//从集合中删除数据,参数是索引编号，返回值是删除的数据
public int size();//获取集合的长度，元素的个数
```
注意：泛型中E只能是引用类型，不能是基本类型
如果希望向集合Array List当中存储基本类型数据，必须使用基本类型对应的“包装类”
 | 基本类型 | 包装类          | 
 |:-:| :-: | 
 | byte    |Byte              |
 | short   | Short            |
 | int     | Integer【特殊】  | 
 | long    | Long             | 
 | float   | Float            | 
 | double  | Double           | 
 | char    | Character【特殊】| 
 | boolean | Boolean          | 

