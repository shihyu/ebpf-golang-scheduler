# Day 1: 

- 原文：<https://ithelp.ithome.com.tw/articles/10374851>
- 發布日期：2025-09-11

<div class="markdown__style">

> 2025/10/28 UPDATE:  
> Gthulhu 已加入 CNCF landscape，請參考：[landscape.cncf.io](https://landscape.cncf.io/?item=provisioning--automation-configuration--gthulhu)

> 如果覺得文章對你有所啟發，可以考慮用 🌟 支持 [Gthulhu](https://gthulhu.github.io/docs/) 專案，短期目標是集齊 300 個 🌟 藉此被 CNCF Landscape 採納 [\[ref\]](https://github.com/cncf/landscape/pull/4466)。

## 系列規劃概述

大家好，我是 Ian。我在今年年初受到大神 Andrea Righi 的演講「[Crafting a Linux kernel scheduler in Rust](https://www.youtube.com/watch?v=L-39aeUQdS8)」啟發，將 scx_rustland 移植到 golang 平台上運作，並且考慮 Cloud-Native 的應用場景打造了一款適用於雲原生的通用排程器「[Gthulhu](https://gthulhu.github.io/docs/)」。  
該系列文會以系統性的方式帶你學習如何開發 eBPF 應用，從零開始逐步掌握 eBPF 技術，並最終實現一個完整的 Linux 排程器。整個系列分為六個階段，每個階段都建立在前一階段的基礎之上。

### 寫在開始之前

在 ChatGPT 問世以後，我在技術寫作上變得比以往要消極，因為我認為人們不在需要透過閱讀網路文章來學習「簡單的」基礎知識（看 StackOverflow 慘淡的流量就知道），語法怎麼用、特殊指令怎麼下已經不在需要逐篇文章翻閱才能得到答案了。所以過去一年多來我公開在個人 Medium 的文章基本上只會寫一些 ChatGPT、Perplexity 無法準確回答我的知識，經過了這些累積，我想也是時候來寫寫廢文了。  
今年的系列文我會讓 **GitHub Copilot Plus 基於我提供的 context 負責全部的編撰工作**，並且由我本人驗證文章的正確性、適時的補充必要知識。  
這麼做的原因如下：

> 我認為在 AI 工具爆炸式發展的年代，很大程度的顛覆了我們接受新知的方式，所以我們可以在社群媒體上看到很多非工程背景的人利用 Claude Code、Cursor、Copilot 等工具 Vibe 出非常厲害的系統。那麼，軟體工程師又要如何在最嚴峻的世代量化自己的價值呢？筆者個人的想法是：比起外行人只能 vibe coding，我們可以用更精確的 prompt（或是 context engineering）的方式高效的產出「就像是親手寫出來的程式碼」。

除了發表對 AI 工具發展的感想外，今年的挑戰對我來說也與以往十分不同。雖然我在開源社群混了些年，也貢獻過不少知名專案，但是從 0 到 60 認真打造一個開源軟體專案倒是頭一回。希望能藉由鐵人賽這個活動讓更多人認識 Gthulhu。

> 2025/09/21  
> 我認為 Coding Agent 在產生部分文章的表現有待加強，所以在探討 scheduler 的部分會以我自己撰寫的內容為主。

## 目錄

### eBPF 基礎

1.  [eBPF 的誕生與演進史](day02.md)
2.  [eBPF 架構深度解析](day03.md)
3.  [開發環境搭建與工具鏈介紹](day04.md)
4.  [第一個 eBPF 程式：Hello World](day05.md)
5.  [eBPF Maps 詳解與使用](day06.md)

### eBPF 網路程式基礎

6.  [eBPF 網路程式設計入門](day07.md)
7.  [案例分享：使用 XDP 打造 Tiny Load Balancer](day08.md)

### eBPF 進階功能

8.  [eBPF CO-RE](day09.md)
9.  [內核追蹤與監控](day10.md)
10. [eBPF Skeleton](day11.md)
11. [struct_ops 與 sched_ext 簡介](day12.md)

### scheduler extenstion 介紹

12. [scheduling cycles](day13.md)
13. [scx_simple 實作解說](day14.md)
14. [scx_rustland 解說](day15.md)

### scx_goland 移植

15. [scx_goland_core 移植與挑戰（一）：page fault](day16.md)
16. [scx_goland_core 移植與挑戰（二）：watchdog failed to check in for default timeout](day17.md)
17. [scx_goland_core 移植與挑戰（三）：data unsync](day18.md)

### Gthulhu 開發與整合

18. [Gthulhu 系統設計](day19.md)
19. [Gthulhu API server 系統設計](day20.md)
20. [使用 Kubernetes 部署 Gthulhu](day21.md)
21. [搶佔式任務處理](day22.md)
22. [整合 free5GC 實作低延遲資料層處理（上）](day23.md)
23. [整合 free5GC 實作低延遲資料層處理（下）](day24.md)
24. [實作自動化測試流水線](day25.md)
25. [AI 賦能的智慧排程器](day26.md)
26. [可插拔式排程器](day27.md)
27. 使用 plugin 模式實作簡易排程器
28. 使用 perfetto 觀察排程器行為
29. 結語

## 預期成果

完成這個系列後，讀者將能夠：

- 理解 eBPF 技術
- 使用 Golang 開發客製化的系統排程器
- 具備解決實際生產問題的能力
- 為開源社群做出有意義的貢獻

## 關於筆者

目前任職於禾薪科技，對核心網路與雲原生開發有一定的經驗與理解，目前也是 [free5GC](https://free5gc.org/)（a Linux Foundation project）的 TSC Member、[現任微軟 MVP](https://mvp.microsoft.com/zh-TW/mvp/profile/f6ebc818-673d-4561-b09b-5454b7e5aaef)、[書籍作家](https://medium.com/@ianchen0119)、[大學兼任講師](https://nycu-cndi.github.io/CNDI2025/index.html)，同時跟女友一起經營寵物客製化用品的生意。

  

</div>
