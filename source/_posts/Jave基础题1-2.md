---
title: Jave基础题1-2
date: 2019-05-09 23:05:21
categories: [Java]
tags: [递归, 素数]
description: "用递归和循环分别求斐波那契数列，再试着筛选素数。顺手记下 Java 读取输入的方法。"
---
## 不死的兔子
首先看题目描述
![](1.jpg)
本题其实就是求斐波那契数列，此题有两种思路就是用递归法和循环法，算法本质是相似的，两种做法我都实现了一下
<!-- more -->
```java
package cn.day01.LeetCode;
import java.util.*;
public class WorkCode01 {
    public static void main(String[] args) {
        int value;
        Scanner in=new Scanner(System.in); //使用Scanner类定义对象
        value=in.nextInt(); //接收整形数据
        int sum = calculator(value);
        System.out.println(sum);
    }
    public static  int calculator(int a) {
        if (a <=2) {
            return 1;
        }
        else {
            int sum;
            sum = calculator(a-1)+calculator(a-2);
            return sum;
        }
    }
}
```
```java
package cn.day01.LeetCode;
import java.util.Scanner;
public class WorkCode01_1 {
    public static void main(String[] args) {
        int value;
        Scanner in=new Scanner(System.in); //使用Scanner类定义对象
        value=in.nextInt();//接收整形数据
        if(value <= 2){
            System.out.println(1);
        }
        else{
            value = value - 2;
            int sum_1 = 1;
            int sum_2 = 1;
            int sum = 0;
            for(int i=0;i<value;i++){
                sum = sum_1+sum_2;
                sum_1 = sum_2;
                sum_2 = sum;
            }
            System.out.println(sum);
        }
    }
} 
```
其实算法的解决思路十分简单，但是这题我遇到的最大的问题竟然是数据的输入问题。
我们都知道，C++与C里都集成有十分方便的输入输出工具，但是接触了Java之后发现他竟然不直接支持数据的输出操作。在一番百度后，我采用了现在使用的方法。

```java
Scanner in=new Scanner(System.in); //使用Scanner类定义对象
value=in.nextInt(); //接收整形数据
```
这里使用的是一个Scanner工具，我把他理解成了类似于C++中输入输出流的工具，使用方法也很类似，只是没有流操作那么智能

## 输出素数
![](2.jpg)
这题开始我看到题目描述的做法感觉很无脑，而且需要n^2的时间复杂度。所以我打算用筛法尝试一下，然后发现筛法在求1到特定数之间有多少个素数这种问题时比较好用，但是这种问题不太适合，因为这里不用求100以下的素数，更重要的是使用筛法会产生一个数组，相应的会浪费一定的内存空间，关于两种方法的优劣，以后有空再比较一下（鸽了鸽了，哈哈哈哈）
此题解决的代码如下：
```java
package cn.day01.LeetCode;

public class WorkCode02_1 {
    public static void main(String[] args) {
        int num = 0;
        int i = 101;
        while (i <= 200){
            int sqrt = 2;
            while (sqrt <= i){
                if (i % sqrt == 0){
                    break;
                }
                else sqrt ++;
            }
            if (i == sqrt){
                System.out.println(i);
                num ++;
            }
            i ++;
        }
        System.out.println(num);
    }
}

```