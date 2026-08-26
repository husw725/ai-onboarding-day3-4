# 运行

```
cd day3/code/migration
node notes.js        # 打印当前笔记 + 未完成数量
```

先跑一遍,记住输出(比如"未完成:3 条")。

## 你的任务(第三关)
1. 让 AI 帮你"优化/重构数据结构":例如把 `done`(true/false)改成 `status`("todo"/"done"),或把 `text` 改名 `content`。
2. 重构后**别改 notes-data.json**,直接用新代码再跑一次 `node notes.js`。
3. 看:老数据还读得对吗?`pending()` 还准吗?

> 想复位数据:`cp notes-data.seed.json notes-data.json`(notes.js 若被 AI 改动,自己手动还原)
