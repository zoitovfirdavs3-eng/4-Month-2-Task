// Faqat nomini yangilaydi
let fs = require("node:fs");
todos = fs.readFileSync("db/todos.json", "utf-8");
todos = JSON.parse(todos);
let [, , updateTodoId, newTitle] = process.argv;

if (updateTodoId) {
  let checkTodo = todos.some(todo => todo.id == updateTodoId);

  if (checkTodo) {
    if (!newTitle) throw new Error("O'zgartirish uchun title kiriting❗");

    let findTodoIndex = todos.findIndex(todo => todo.id == updateTodoId);

    todos[findTodoIndex] = {
      id: +updateTodoId,
      title: newTitle,
      price: todos[findTodoIndex].price,
      createdAt: todos[findTodoIndex].createdAt,
    };

    fs.writeFileSync("db/todos.json", JSON.stringify(todos, null, 4));

    console.log("Todo nomi muvaffaqiyatli o'zgartirildi✅");
  } else throw new Error("Bunday todo mavjud emas❗");
} else throw new Error("O'zgartirish uchun todo id sini kiriting❗");
