export function chunkArray<T>(items: readonly T[], chunkSize: number): T[][] {
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new RangeError("Размер блока должен быть положительным целым числом.");
  }

  const chunks: T[][] = [];
  for (let start = 0; start < items.length; start += chunkSize) {
    chunks.push(items.slice(start, start + chunkSize));
  }

  return chunks;
}

const numbers = [1, 2, 3, 4, 5];

console.log("Числа:", JSON.stringify(chunkArray(numbers, 2)));
console.log("Строки:", JSON.stringify(chunkArray(["a", "b", "c"], 2)));
console.log("Пустой массив:", JSON.stringify(chunkArray([], 2)));
console.log("Исходные числа:", JSON.stringify(numbers));

for (const size of [0, -2, 1.5, NaN, Infinity, -Infinity]) {
  try {
    console.log(chunkArray(numbers, size));
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    console.log("Ошибка размера:", size, error.name, error.message);
  }
}
