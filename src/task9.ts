export type DeepReadonly<T> = T extends object
  ? { readonly [Key in keyof T]: DeepReadonly<T[Key]> }
  : T;

export function deepFreeze<T>(obj: T): DeepReadonly<T> {
  if (obj !== null && typeof obj === "object") {
    for (const key of Object.getOwnPropertyNames(obj)) {
      const value: unknown = Reflect.get(obj, key);
      deepFreeze(value);
    }

    Object.freeze(obj);
  }

  // Каждый объект и массив в поддерживаемом дереве уже заморожен.
  return obj as DeepReadonly<T>;
}

const plan = deepFreeze({
  owner: { contact: { city: "Казань" } },
  tasks: [{ title: "Собрать проект", done: true }, { title: "Показать пример", done: false }],
  note: null,
});

console.log("Объект:", JSON.stringify(plan));
console.log("Заморозка корня:", Object.isFrozen(plan));
console.log("Заморозка вложенного объекта:", Object.isFrozen(plan.owner));
console.log("Заморозка контакта:", Object.isFrozen(plan.owner.contact));
console.log("Заморозка массива:", Object.isFrozen(plan.tasks));
console.log("Заморозка элементов массива:", plan.tasks.every(task => Object.isFrozen(task)));

// plan.owner.contact.city = "Уфа"; // Вложенное поле доступно только для чтения.
// plan.tasks[0] = { title: "Другая задача", done: false }; // Индекс массива только для чтения.
// plan.tasks[0].done = false; // Поле объекта внутри массива тоже только для чтения.
// plan.tasks.push({ title: "Новая задача", done: false }); // У readonly-массива нет метода push.
