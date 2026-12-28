---
title: Java基础题3-6
date: 2019-05-10 23:38:37
categories: [Java]
tags: [循环, 条件判断]
description: "水仙花数有两种遍历思路。接着练习分解质因数、判断分数等级和计算最大公约数。"
---
## 水仙花数
![](3.jpg)
此题一开始我陷入了一个误区，总是想着如何每次遍历到一个数时，将其三个数位分离出来。其实完全可以进行三个循环，对三个数位进行遍历，时间复杂度是一样的，而且省去了提取数位的繁琐操作。
<!-- more -->
代码主体是：
```java
public class WorkCode03 {
    public static void main(String[] args) {
        for (int i = 1;i < 10;i++){
            for (int j = 0;j < 10;j++){
                for(int k = 0;k <10;k++){
                    int sum = 100*i + 10*j + k;
                    int sum_1 = i*i*i+j*j*j+k*k*k;
                    if (sum == sum_1){
                        System.out.println(sum);
                    }
                }
            }
        }
    }
}
```
## 分离质因数
![](4.jpg)
这题困扰了我许久，主要问题在于我一直在考虑如何判断分离出来的因数是一个质数，忽略了一点那就是每计算出来一个因数，如果这个数不是质数，他的因数一定比他小，而比他小的数都已经在之前遍历验证提取过了过了，这与说明这个数一定是一个质数。剩下就没什么难点了。
代码如下：
```java
import java.util.Scanner;
public class WorkCode04 {
    public static void main(String[] args) {
        int value;
        Scanner in=new Scanner(System.in); //使用Scanner类定义对象
        value=in.nextInt(); //接收整形数据
        int n = value;
        int flag = 0;
        int [] str = new int [50];
        for (int i = 2;i < value;i++){
            if (value % i == 0){
                str[flag] = i;
                value = value/i;
                i--;
                flag++;
            }
        }
        System.out.print(n);
        System.out.print("=");
        for (int i = 0;i < flag;i++){
            System.out.print(str[i]);
            System.out.print("*");
        }
        System.out.println(value);
    }
}
```
## 判断分数等级
![](5.jpg)
此题暴露了我一个知识上的盲区：三元运算符的用法。
a?b:c其实是相当于if语句，但是是有返回值的，我直接把其当成了if语句使用。
```java
value >= 90?_char = 'A':value >= 60?_char = 'B':_char = 'C';
```
结果是编译器认为这不是一句完整的语句
其实正确的代码应当是这样的：
```java
_char = value >= 90?'A':value >= 60?'B':'C';
```
而此题的关键代码其实也就是只有这一句，这点搞懂了就可以了

## 求最大公约数和最小公倍数

这题用到的就是辗除法，知道的就很简单，我用的while语句进行了实现
```java
import java.util.Scanner;

public class WorkCode06 {
    public static void main(String[] args) {
        int value_1,value_2;
        Scanner in=new Scanner(System.in); //使用Scanner类定义对象
        value_1=in.nextInt(); //接收整形数据
        value_2=in.nextInt(); //接收整形数据
        int v1,v2,r;
        v1 = value_1;
        v2 = value_2;
        if (value_1 < value_2){
            r = value_1;
            value_1 = value_2;
            value_2 = r;
        }
        r = value_1 % value_2;
        while (r !=0 ){
            value_1 = value_2;
            value_2 = r;
            r = value_1 % value_2;
        }
        int _max = value_2;
        int _min = (v1/_max)*(v2/_max)*_max;
        System.out.print("最大公约数是");
        System.out.println(_max);
        System.out.print("最小公倍数是");
        System.out.println(_min);
    }
}
```