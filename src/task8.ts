export interface Repository<T extends { id: string }> {
  create(item: T): T;
  findById(id: string): T | undefined;
  update(id: string, changes: Partial<Omit<T, "id">>): T | undefined;
  delete(id: string): boolean;
}

export class MemoryRepository<T extends { id: string }> implements Repository<T> {
  private readonly items = new Map<string, T>();

  create(item: T): T {
    if (this.items.has(item.id)) {
      throw new Error(`Запись с id "${item.id}" уже существует.`);
    }

    this.items.set(item.id, item);
    return item;
  }

  findById(id: string): T | undefined {
    return this.items.get(id);
  }

  update(id: string, changes: Partial<Omit<T, "id">>): T | undefined {
    const item = this.items.get(id);
    if (!item) return undefined;

    const updated = { ...item, ...changes, id };
    this.items.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.items.delete(id);
  }
}

export interface Book {
  id: string;
  title: string;
  year: number;
}

const books: Repository<Book> = new MemoryRepository<Book>();
const book: Book = { id: "book-1", title: "Основы TypeScript", year: 2025 };

console.log("Создание:", JSON.stringify(books.create(book)));
try {
  books.create({ ...book, title: "Дубликат" });
} catch (error) {
  if (!(error instanceof Error)) throw error;
  console.log("Ошибка создания:", error.message);
}

console.log("Поиск:", JSON.stringify(books.findById(book.id)));
console.log("Обновление:", JSON.stringify(books.update(book.id, { year: 2026 })));
console.log("Удаление:", books.delete(book.id));
console.log("Поиск отсутствующей записи:", books.findById(book.id));
console.log("Обновление отсутствующей записи:", books.update(book.id, { year: 2027 }));
console.log("Удаление отсутствующей записи:", books.delete(book.id));
