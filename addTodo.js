const fs = require("fs");
let [, , title, price] = process.argv;
let todos = fs.readFileSync("db/todos.json", "utf-8");
todos = JSON.parse(todos);

if (title) {
  if (price) {
    let newTodo = {
      id: todos.length ? todos.at(-1).id + 1 : 1,
      title,
      price: price + "-so'm",
      createdAt: new Date().toLocaleString(),
    };

    todos.push(newTodo);

    fs.writeFileSync("db/todos.json", JSON.stringify(todos, null, 4));

    console.log("Muvaffaqiyatli qo'shildi✅");
  } else throw new Error("Price yozish majburiy ❗");
} else throw new Error("Title yozish majburiy ❗");
