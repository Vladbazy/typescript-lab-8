export type Invoice = { id: string; amount: number; status: "paid" | "free" };

export function sumByStatus(invoices: readonly Invoice[]): { paid: number; free: number } {
  return invoices.reduce((totals, invoice) => {
    totals[invoice.status] += invoice.amount;
    return totals;
  }, { paid: 0, free: 0 });
}

const invoices: readonly Invoice[] = [
  { id: "inv-1", amount: 120, status: "paid" },
  { id: "inv-2", amount: 30, status: "free" },
  { id: "inv-3", amount: 50, status: "paid" },
  { id: "inv-4", amount: 20, status: "free" },
];

console.log("Суммы:", JSON.stringify(sumByStatus(invoices)));
console.log("Пустой массив:", JSON.stringify(sumByStatus([])));
