export function addTag(tags: readonly string[], tag: string): string[] {
  return tags.includes(tag) ? [...tags] : [...tags, tag];
}

export function removeTag(tags: readonly string[], tag: string): string[] {
  return tags.filter(currentTag => currentTag !== tag);
}

export function mergeTags(first: readonly string[], second: readonly string[]): string[] {
  return [...new Set([...first, ...second])];
}

const firstTags = ["typescript", "node", "typescript"];
const secondTags = ["node", "git", "TypeScript"];

console.log("Добавление:", JSON.stringify(addTag(firstTags, "lint")));
console.log("Повторное добавление:", JSON.stringify(addTag(firstTags, "node")));
console.log("Удаление:", JSON.stringify(removeTag(firstTags, "typescript")));
console.log("Объединение:", JSON.stringify(mergeTags(firstTags, secondTags)));
console.log("Исходные массивы:", JSON.stringify(firstTags), JSON.stringify(secondTags));
