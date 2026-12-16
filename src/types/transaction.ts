export type TransactionGroup =
  | "receita" | "despesa_fixa" | "despesa_variavel" | "movimento" | "outros";

export interface Transaction {
  id: string;
  date: string; // "2026-11-01"
  amount: number;
  currency: string;
  description: string;
  category: string;
  group: TransactionGroup;
}

export interface MonthTotals {
  income: number;
  expense: number;
  net: number;
}