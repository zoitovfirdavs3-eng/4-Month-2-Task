// Faqat narxni yangilaydi
let fs = require("node:fs");
todos = fs.readFileSync("db/todos.json", "utf-8");
todos = JSON.parse(todos);
let [, , updateTodoId, newPrice] = process.argv;

if (updateTodoId) {
  let checkTodo = todos.some(todo => todo.id == updateTodoId);

  if (checkTodo) {
    if (!newPrice) throw new Error("O'zgartirish uchun title kiriting❗");

    let findTodoIndex = todos.findIndex(todo => todo.id == updateTodoId);

    todos[findTodoIndex] = {
      id: +updateTodoId,
      title: todos[findTodoIndex].title,
      price: newPrice + "-so'm",
      createdAt: todos[findTodoIndex].createdAt,
    };

    fs.writeFileSync("db/todos.json", JSON.stringify(todos, null, 4));

    console.log("Todo narxi muvaffaqiyatli o'zgartirildi✅");
  } else throw new Error("Bunday todo mavjud emas❗");
} else throw new Error("O'zgartirish uchun todo id sini kiriting❗");
