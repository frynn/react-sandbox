``console.log("A");

const promise = new Promise((resolve) => {
  console.log("B");
  resolve("C");
});

setTimeout(() => console.log("D"), 0);

promise.then((res) => console.log(res));

console.log("E");
```

• A, B, E, C, D
• Почему так:
	1. console.log("A") — синхронный код → A.
	2. new Promise((resolve) => ...) — функция-исполнитель (executor) внутри new Promise всегда выполняется синхронно прямо в момент создания промиса → B. Вызов resolve("C") переводит промис в статус fulfilled, но сам коллбэк .then ещё не запускался.
	3. setTimeout → отправляется в очередь макрозадач.
	4. promise.then → отправляется в очередь микрозадач.
	5. console.log("E") — последний синхронный код → E.
	6. Call Stack пуст → браузер забирает все микрозадачи → C.
	7. Микрозадачи пусты → браузер забирает макрозадачу → D.


const user = {
  name: "Алексей",
  greet() {
    console.log(`Привет, ${this.name}!`);
  },
};

const greetFn = user.greet;
greetFn(); // Что выведет (в обычном режиме или в Strict Mode)?

• В Strict Mode (и внутри ES-модулей / React / TypeScript): При вызове greetFn() без точки слева от имени функции this равен undefined, поэтому обращение this.name выбросит ошибку TypeError: Cannot read properties of undefined (reading 'name').
• В обычном (нестрогом) режиме в браузере: this укажет на глобальный объект window. Так как у window по умолчанию window.name равно пустой строке "" (или undefined у кастомных полей), в консоль выведется Привет, ! (или Привет, undefined!), а не «Алексей», потому что объект user при вызове greetFn() уже потерян.
• Как починить: Привязать контекст через const greetFn = user.greet.bind(user) или вызвать внутри стрелки () => user.greet().