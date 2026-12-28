---
title: 爬虫实战 Beatisulsoup和Xpath方法分别获取评论信息
date: 2019-08-08 19:29:08
categories: [网络爬虫]
tags: [Python, BeautifulSoup, XPath]
description: "对同一段网页分别使用 BeautifulSoup 和 XPath，比较两种定位元素、读取评论的写法。"
---
## 一、[BeautifulSoup](https://blog.csdn.net/qq_37597345/article/details/83781420)
<!-- more -->

### 1.简要介绍

BeautifulSoup是一个可以从HTML或XML文件中提取数据的Python库，它能够通过你喜欢的转换器实现惯用的文档导航，查找，修改文档的方式。

### 2.Beautiful Soup的使用
#### 2.1.bs4库的导入
from bs4 import BeautifulSoup
#### 2.2.创建BeautifulSoup对象
以下'lxml'是手动指定的解析器。如果省略，BeautifulSoup一般会选择最合适的解析器来解析这段文档，如果手动指定，那么BeautifulSoup会选择指定的解析器来解析文档。
方式1. 直接通过字符串创建
```python
soup = BeautifulSoup(html_str, 'lxml', from_encoding = 'utf-8')

    Example:
    from bs4 import BeautifulSoup
    import requests
    import chardet

    url = 'http://www.baidu.com'
    response = requests.get(url)
    response.encoding = chardet.detect(response.content)['encoding']
    text = response.text

    soup = BeautifulSoup(text, 'lxml')
    print(soup.prettify())
```
方式2. 通过html文件来创建
```python
    from bs4 import BeautifulSoup
    import requests
    import chardet


    url = 'http://www.baidu.com'
    response = requests.get(url)
    response.encoding = chardet.detect(response.content)['encoding']
    text = response.text

    with open('hell', 'w') as fout:
        fout.write(text)

    soup = BeautifulSoup(open('hell'), 'lxml')
    print(soup.prettify())
```
### 3.对象种类
BeautifulSoup将复杂HTML文档转换成一个复杂的树形结构，每个节点都是Python对象，所有对象可以归纳为4种：
a. Tag
b. NavigableString
c. BeautifulSoup
d. Comment
(具体性质和使用方法请查看标题链接)

### 4.代码实现[参考链接](https://blog.csdn.net/bear_n/article/details/52067523?utm_source=app)
```python
from bs4 import BeautifulSoup
import requests
import re

def getData(html):
    for data in html.find_all("tbody"):
        try:
            userid = data.find("div", class_="auth")
            print(userid.text+":")
            content = data.find("td", class_="postbody")
            print(re.sub(r'\s+','',content.text))
        except:
            pass

def main():
    url = 'http://www.dxy.cn/bbs/thread/626626#626626'
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)"
                   " Chrome/70.0.3538.102 Safari/537.36 Edge/18.18362"
    }
    r = requests.get(url,headers = headers )
    html = BeautifulSoup(r.text,'lxml')
    getData(html)
    
if __name__ == '__main__':
    main()
```
结果如下：
```text
楼医生:
我遇到一个“怪”病人，向大家请教。她，42岁。反复惊吓后晕厥30余年。每次受响声惊吓后发生跌倒，短暂意识丧失。无逆行性遗忘，无抽搐，无口吐白沫，无大小便失禁。多次跌倒致外伤。婴儿时有惊厥史。入院查体无殊。ECG、24小时动态心电图无殊；头颅MRI示小软化灶；脑电图无殊。入院后有数次类似发作。请问该患者该做何诊断，还需做什么检查，治疗方案怎样？
lion000:
从发作的症状上比较符合血管迷走神经性晕厥，直立倾斜试验能协助诊断。在行直立倾斜实验前应该做常规的体格检查、ECG、UCG、holter和X-ray胸片除外器质性心脏病。贴一篇“口服氨酰心安和依那普利治疗血管迷走性晕厥的疗效观察”作者：林文华任自文丁燕生http://www.ccheart.com.cn/ccheart_site/Templates/jieru/200011/1-1.htm
xghrh:
同意lion000版主的观点：如果此患者随着年龄的增长，其发作频率逐渐减少且更加支持，不知此患者有无这一特点。入院后的HOLTER及血压监测对此患者只能是一种安慰性的检查，因在这些检查过程中患者发病的机会不是太大，当然不排除正好发作的情况。对此患者应常规作直立倾斜试验，如果没有诱发出，再考虑有无可能是其他原因所致的意识障碍，如室性心动过速等，但这需要电生理尤其是心腔内电生理的检查，毕竟是有一种创伤性方法。因在外地，下面一篇文章可能对您有助，请您自己查找一下。心理应激事件诱发血管迷走性晕厥1例，杨峻青、吴沃栋、张瑞云，中国神经精神疾病杂志，2002Vol.28No.2
keys:
该例不排除精神因素导致的，因为每次均在受惊吓后出现。当然，在作出此诊断前，应完善相关检查，如头颅MIR(MRA),直立倾斜试验等。
```
## 二、[Xpath](https://blog.csdn.net/weixin_42336606/article/details/80698715?utm_source=app)
### 1.xpath简介
跟re, bs4, pyquery一样，都是页面数据提取方法。根据元素的路径来查找页面元素。
XPath路径描述符号。你可以通过诸如这样的方式检索具有特定属性的节点：

### 2.xpath用法
```python
# element tree: 文档树对象
from lxml.html import etree
from fake_useragent import UserAgent

obj = etree.fromstring(html)
# 将一个Html文件解析成为对象。
# xpath()返回的是一个列表
one_li = obj.xpath('//ul/li[@class="one"]')[0]
# 获取one_li的文本内容
print(one_li.xpath('text()')[0])
# 上述写法的合写方式
print(obj.xpath('//ul/li[@class="one"]/text()')[0])
# 获取所有li的文本内容：all_li = obj.xpath('//ul/li/text()')
# 获取所有li的文本内容以及class属性的值
all_li = obj.xpath('//ul/li')
for li in all_li:
    class_value = li.xpath('@class')[0]
    text_value = li.xpath('text()')[0]
    print(class_value, text_value)
# 获取div标签内部的所有文本
# //text()：获取所有后代元素的文本内容
# /text()：获取直接子元素的文本，不包含后代元素
print(obj.xpath('//div[@id="inner"]//text()'))
# 获取ul中第一个li  [1]: 位置
print(obj.xpath('//ul/li[1]/text()'))
# 查找类名中包含four的li的文本内容
print(obj.xpath('//ul/li[contains(@class, "four")]/text()'))
```
符号说明:
.   表示从当前节点路径开始搜索
..  表示从根节点路径开始搜索
/   表示只搜索孩子节点
//  表示搜索子孙节点

### 3.代码实现
```python
import requests
import re
from lxml.html import etree

def getData(tree):
    user = tree.xpath('//div[@class="auth"]/a/text()')
    content = tree.xpath('//td[@class="postbody"]') 
    for i in range(0,len(user)):
        print(user[i]+":")
        print(re.sub(r'\s+','',content[i].xpath('string()')))

def main():
    url = 'http://www.dxy.cn/bbs/thread/626626#626626'
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)"
                   " Chrome/70.0.3538.102 Safari/537.36 Edge/18.18362"
    }
    r = requests.get(url,headers = headers )
    tree = etree.HTML(r.text)
    getData(tree)
    
if __name__ == '__main__':
    main()
```
结果与上一个代码完全相同：
```text
楼医生:
我遇到一个“怪”病人，向大家请教。她，42岁。反复惊吓后晕厥30余年。每次受响声惊吓后发生跌倒，短暂意识丧失。无逆行性遗忘，无抽搐，无口吐白沫，无大小便失禁。多次跌倒致外伤。婴儿时有惊厥史。入院查体无殊。ECG、24小时动态心电图无殊；头颅MRI示小软化灶；脑电图无殊。入院后有数次类似发作。请问该患者该做何诊断，还需做什么检查，治疗方案怎样？
lion000:
从发作的症状上比较符合血管迷走神经性晕厥，直立倾斜试验能协助诊断。在行直立倾斜实验前应该做常规的体格检查、ECG、UCG、holter和X-ray胸片除外器质性心脏病。贴一篇“口服氨酰心安和依那普利治疗血管迷走性晕厥的疗效观察”作者：林文华任自文丁燕生http://www.ccheart.com.cn/ccheart_site/Templates/jieru/200011/1-1.htm
xghrh:
同意lion000版主的观点：如果此患者随着年龄的增长，其发作频率逐渐减少且更加支持，不知此患者有无这一特点。入院后的HOLTER及血压监测对此患者只能是一种安慰性的检查，因在这些检查过程中患者发病的机会不是太大，当然不排除正好发作的情况。对此患者应常规作直立倾斜试验，如果没有诱发出，再考虑有无可能是其他原因所致的意识障碍，如室性心动过速等，但这需要电生理尤其是心腔内电生理的检查，毕竟是有一种创伤性方法。因在外地，下面一篇文章可能对您有助，请您自己查找一下。心理应激事件诱发血管迷走性晕厥1例，杨峻青、吴沃栋、张瑞云，中国神经精神疾病杂志，2002Vol.28No.2
keys:
该例不排除精神因素导致的，因为每次均在受惊吓后出现。当然，在作出此诊断前，应完善相关检查，如头颅MIR(MRA),直立倾斜试验等。
```