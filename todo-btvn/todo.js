// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) fail(`Ngày không đúng định dạng YYYY-MM-DD: "${text}".`);
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    fail(`Ngày không có thật trên lịch: "${text}".`);
  }
  return text;
}

function add(args) {
  let due = null;
  let titleParts = args;
  if (args.length >= 1 && args[args.length - 1] === '--han') {
    fail('Thiếu giá trị ngày sau --han.');
  }
  if (args.length >= 2 && args[args.length - 2] === '--han') {
    due = parseDate(args[args.length - 1]);
    titleParts = args.slice(0, -2);
  }
  const title = titleParts.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due !== null) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(due ? `Đã thêm #${task.id}: ${task.title} (hạn ${due})` : `Đã thêm #${task.id}: ${task.title}`);
}

function formatTask(t) {
  const base = `#${t.id} [${t.done ? 'x' : ' '}] ${t.title}`;
  return t.due ? `${base} (hạn ${t.due})` : base;
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    console.log(formatTask(t));
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function todayLocal() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function due(args) {
  const targetDate = args[0] === undefined ? todayLocal() : parseDate(args[0]);
  const data = load();
  const matches = data.tasks
    .filter(t => !t.done && typeof t.due === 'string' && t.due <= targetDate)
    .sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : a.id - b.id));
  if (matches.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }
  for (const t of matches) {
    const suffix = t.due < targetDate ? ', quá hạn' : '';
    console.log(`#${t.id} [ ] ${t.title} (hạn ${t.due}${suffix})`);
  }
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" [--han <YYYY-MM-DD>] | list | done <số> | due [<YYYY-MM-DD>]');
}
commands[command](args);
