let fs = require("node:fs");
todos = fs.readFileSync("db/todos.json", "utf-8");
todos = JSON.parse(todos);

console.table(todos);
console.log("Muvaffaqiyatli ko'rsatildi✅");
