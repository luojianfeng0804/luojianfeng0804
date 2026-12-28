---
title: Java基础题7-10题
date: 2019-05-24 21:01:00
categories: [Java]
tags: [字符串, 循环]
description: "把字符串拆成字符数组，统计各类字符，再用循环处理求和、完数与自由落体问题。"
---

## 处理字符串
![](1.jpg)
这里问题主要出现在字符串的处理上
<!-- more -->
Java中的字符串和数组的存储方式有区别，在接受完字符串之后最好将其转化为数组方便进行对内部的字符进行检索
Java中的数组是一个成熟的类，集成了很多功能，在这里直接调用即可
```java
import java.util.Scanner;

public class Work07 {
    public static void main(String[] args) {
        String s;
        Scanner in=new Scanner(System.in); //使用Scanner类定义对象
        s=in.nextLine(); //接收字符串
        int EngNum = 0;
        int _Num = 0;
        int Num = 0;
        int OtherNum = 0;
        int i = 0;
        char[] array_Char = s.toCharArray();//将字符串转化为字符数组
        while (i <array_Char.length){
            if (array_Char[i] >= 'A' && array_Char[i] <= 'z'){
                EngNum ++;
            }
            else if (array_Char[i] == ' '){
                _Num ++;
            }
            else if (array_Char[i] >= '0' && array_Char[i] <= '9'){
                Num ++;
            }
            else {
                OtherNum ++;
            }
            i++;
        }
        System.out.println("英文字母有"+EngNum+"个");
        System.out.println("空格有"+_Num+"个");
        System.out.println("数字有"+Num+"个");
        System.out.println("其他字符有"+OtherNum+"个");
    }
}

```

## 输入数字求和
![](2.jpg)
这题没什么好说的循环就行了
```java
import java.util.Scanner;

public class Work08 {
    public static void main(String[] args) {
        int a,n;
        Scanner in=new Scanner(System.in); //使用Scanner类定义对象
        System.out.println("输入a");
        a = in.nextInt(); //接收整形数据
        System.out.println("输入n");
        n = in.nextInt(); //接收整形数据
        int value,sum;
        System.out.print("s=");
        value = 0;
        sum = 0;
        for (int i = 0;i < n;i++){
            value = value*10+a;
            System.out.print(value);
            sum = sum + value;
            if (i != n-1) System.out.print("+");
        }
        System.out.print("="+sum);
    }
}
```
## 求完数
![](3.jpg)
同样是简单的遍历
```java
public class Work09 {
    public static void main(String[] args) {
        System.out.println("1000内的完数有");
        for (int i = 1;i < 1000;i++){
            int sum = 0;
            for (int k = 1;k < i;k++){
                if (i%k == 0) sum = sum+k;
            }
            if (i == sum) System.out.println(i);
        }
    }
}
```
## 自由落体
![](4.jpg)
这题主要是循环次数的确定问题，我是用的2次来实验结果是否正确，最后我是把这里的2改成10 就可以了
```java
public class Work10 {
    public static void main(String[] args) {
        double value = 100;
        double sum = 100;
        for (int i = 1;i < 10;i++){
            sum = sum +value;
            value = value/2;
        }
        System.out.println(sum);
        System.out.println(value);
    }
}
```