import { describe, it, expect } from "vitest";
import { getCategories, getMonthlyAverage, getSpentInMonth } from "./expenses";
import { getCategoryTransactions } from "./getCategoryTransactions";
import type { Transaction } from "../types/transaction";

// Dados de teste: poucos, inventados e fáceis de somar de cabeça
const transactions: Transaction[] = [
  { id: "1", date: "2026-12-03", amount: -50, currency: "EUR", description: "Mercadona", category: "Supermercado", group: "despesa_variavel" },
  { id: "2", date: "2026-12-10", amount: -30, currency: "EUR", description: "Lidl", category: "Supermercado", group: "despesa_variavel" },
  { id: "3", date: "2026-12-05", amount: -100, currency: "EUR", description: "DKV", category: "Seguros", group: "despesa_fixa" },
  { id: "4", date: "2026-11-20", amount: -40, currency: "EUR", description: "Mercadona", category: "Supermercado", group: "despesa_variavel" },
];

describe("getSpentInMonth", () => {
  it("soma as despesas de um grupo num mês", () => {
    const result = getSpentInMonth(transactions, "2026-12", "despesa_variavel");
    expect(result).toBe(80);
  });

  it("soma as despesas de uma categoria num mês", () => {
    const result = getSpentInMonth(transactions, "2026-12", "despesa_variavel", "Supermercado");
    expect(result).toBe(80);
  });

  it("devolve 0 num mês sem dados", () => {
    const result = getSpentInMonth(transactions, "2027-01", "despesa_variavel");
    expect(result).toBe(0);
  });
});

describe("getMonthlyAverage", () => {
  it("faz a média dos meses anteriores, sem contar o mês atual", () => {
    // antes de dezembro só existe novembro, com 40 € → média 40
    const result = getMonthlyAverage(transactions, "2026-12", "despesa_variavel");
    expect(result).toBe(40);
  });

  it("ignora os meses com mais de 3 meses", () => {
    // agosto fica fora do período (setembro a novembro): só conta novembro → média 60
    const list: Transaction[] = [
      { id: "a", date: "2026-08-15", amount: -300, currency: "EUR", description: "Antigo", category: "Supermercado", group: "despesa_variavel" },
      { id: "b", date: "2026-11-15", amount: -60, currency: "EUR", description: "Recente", category: "Supermercado", group: "despesa_variavel" },
    ];
    const result = getMonthlyAverage(list, "2026-12", "despesa_variavel");
    expect(result).toBe(60);
  });
});

describe("getCategories", () => {
  it("devolve as categorias de um grupo, sem repetir", () => {
    const result = getCategories(transactions, "2026-12", "despesa_variavel");
    expect(result).toEqual(["Supermercado"]);
  });
});

describe("getCategoryTransactions", () => {
  it("devolve as transações da categoria no mês, a mais recente primeiro", () => {
    const result = getCategoryTransactions(transactions, "2026-12", "Supermercado");
    const ids = result.map((t) => t.id);

    // dia 10 (id "2") antes do dia 3 (id "1"); novembro (id "4") fica de fora
    expect(ids).toEqual(["2", "1"]);
  });
});