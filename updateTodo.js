// Ikkalasini ham yangilayveradi
let fs = require("node:fs");
todos = fs.readFileSync("db/todos.json", "utf-8");
todos = JSON.parse(todos);
let [, , updateTodoId, type, newTitle] = process.argv;

if (updateTodoId) {
  let checkTodo = todos.some(todo => todo.id == updateTodoId);

  if (type == "price") {
    if (checkTodo) {
      if (!newTitle) throw new Error("O'zgartirish uchun title kiriting❗");

      let findTodoIndex = todos.findIndex(todo => todo.id == updateTodoId);

      todos[findTodoIndex] = {
        id: +updateTodoId,
        title: todos[findTodoIndex].title,
        price: newTitle + "-so'm",
        createdAt: todos[findTodoIndex].createdAt,
      };

      fs.writeFileSync("db/todos.json", JSON.stringify(todos, null, 4));

      console.log("Todo nomi muvaffaqiyatli o'zgartirildi✅");
    } else throw new Error("Bunday todo mavjud emas❗");
  } else if (type == "title") {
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
  } else throw new Error("Bunday qiymat mavjud emas❗");
} else throw new Error("O'zgartirish uchun todo id sini kiriting❗");
