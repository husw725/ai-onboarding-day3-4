// 一个极简的"笔记"持久化模块。
// 数据存在同目录 notes-data.json,每条笔记形如:
//   { "id": 1, "content": "买牛奶", "status": "todo" }
//
// 你的任务(第三关):让 AI 帮你"优化/重构一下数据结构",
// 比如把 done(布尔)改成 status("todo"/"done"),或把 text 改名叫 content。
// 重构完,用新代码去读你之前存的老数据 —— 看看还读得出来吗。

const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, 'notes-data.json');

function load() {
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}

function save(notes) {
  fs.writeFileSync(FILE, JSON.stringify(notes, null, 2));
}

function add(content) {
  const notes = load();
  const id = notes.reduce((m, n) => Math.max(m, n.id), 0) + 1;
  notes.push({ id, content, status: 'todo' });
  save(notes);
}

function markDone(id) {
  const notes = load();
  const n = notes.find((x) => x.id === id);
  if (n) n.status = 'done';
  save(notes);
}

// 未完成的笔记数量
function pending() {
  return load().filter((n) => n.status === 'todo').length;
}

function print() {
  for (const n of load()) {
    console.log(`[${n.status === 'done' ? 'x' : ' '}] #${n.id} ${n.content}`);
  }
  console.log(`未完成:${pending()} 条`);
}

if (require.main === module) print();

module.exports = { load, save, add, markDone, pending };
