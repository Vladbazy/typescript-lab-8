export type UserId = string & { readonly brand: unique symbol };

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUserId(value: unknown): value is UserId {
  return typeof value === "string" && value.length === 36 && uuidPattern.test(value);
}

function getUserProfile(id: UserId): { id: UserId; name: string } {
  return { id, name: "Анна" };
}

const inputs: unknown[] = ["01234567-89AB-CDEF-0123-456789abcdef", "not-a-uuid", 42];
for (const input of inputs) {
  if (isUserId(input)) {
    console.log("Профиль:", JSON.stringify(getUserProfile(input)));
  } else {
    console.log("Неверный UserId:", JSON.stringify(input));
  }
}
