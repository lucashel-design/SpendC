import type { Transaction, TransactionGroup } from "../src/types/transaction";

type DemoTemplate = {
  day: number;
  amount: number;
  description: string;
  category: string;
  group: TransactionGroup;
};

const demoTemplates: DemoTemplate[] = [
  {
    day: 1,
    amount: 1850,
    description: "Nómina Empresa Demo",
    category: "Salários",
    group: "receita",
  },
  {
    day: 2,
    amount: -750,
    description: "Alquiler piso",
    category: "Contas da casa",
    group: "despesa_fixa",
  },
  {
    day: 5,
    amount: -45,
    description: "Electricidad",
    category: "Contas da casa",
    group: "despesa_fixa",
  },
  {
    day: 8,
    amount: -12.99,
    description: "Netflix",
    category: "Assinaturas e tech",
    group: "despesa_fixa",
  },
  {
    day: 3,
    amount: -62,
    description: "Mercadona",
    category: "Supermercado",
    group: "despesa_variavel",
  },
  {
    day: 12,
    amount: -48,
    description: "Carrefour",
    category: "Supermercado",
    group: "despesa_variavel",
  },
  {
    day: 9,
    amount: -28,
    description: "Glovo",
    category: "Restaurantes e cafés",
    group: "despesa_variavel",
  },
  {
    day: 15,
    amount: -40,
    description: "VivaGym",
    category: "Lazer e atividades",
    group: "despesa_variavel",
  },
  {
    day: 18,
    amount: -20,
    description: "Metro",
    category: "Transporte",
    group: "despesa_variavel",
  },
  {
    day: 22,
    amount: -300,
    description: "Hucha",
    category: "Interno (não conta)",
    group: "movimento",
  },
];

// 5 -> "05", 12 -> "12"
function twoDigits(number: number) {
  if (number < 10) {
    return "0" + number;
  }
  return String(number);
}

function createDemoTransactions() {
  const today = new Date();
  const todayText =
    today.getFullYear() +
    "-" +
    twoDigits(today.getMonth() + 1) +
    "-" +
    twoDigits(today.getDate());

  let year = today.getFullYear();
  let month = today.getMonth() + 1; // getMonth() starts at 0, so January = 1
  const transactions: Transaction[] = [];

  // current month + the 12 months before it
  for (let monthsAgo = 0; monthsAgo <= 12; monthsAgo++) {
    for (let i = 0; i < demoTemplates.length; i++) {
      const template = demoTemplates[i];
      const dateText =
        year + "-" + twoDigits(month) + "-" + twoDigits(template.day);

      // older months spend a bit more, so the bars are not always equal to the average
      let amount = template.amount;
      if (template.group === "despesa_variavel") {
        amount = amount - monthsAgo;
      }

      // only days that already happened
      if (dateText <= todayText) {
        transactions.push({
          id: "demo-" + monthsAgo + "-" + i,
          date: dateText,
          amount: amount,
          currency: "EUR",
          description: template.description,
          category: template.category,
          group: template.group,
        });
      }
    }

    // go back one month
    month = month - 1;
    if (month === 0) {
      month = 12;
      year = year - 1;
    }
  }

  return transactions;
}

export async function GET() {
  if (process.env.DEMO_MODE === "true") {
    return Response.json(createDemoTransactions());
  }

  if (!process.env.GITHUB_TOKEN) {
    return Response.json({ error: "GITHUB_TOKEN em falta" }, { status: 500 });
  }

  const response = await fetch(
    "https://api.github.com/repos/lucashel-design/caixabank-sync/contents/data/transactions.json",
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github.raw+json",
      },
    },
  );

  if (!response.ok) {
    return Response.json({ error: "GitHub respondeu " + response.status }, { status: 502 });
  }

  const transactions = await response.json();

  if (!Array.isArray(transactions)) {
    return Response.json({ error: "Formato inválido" }, { status: 502 });
  }
  
  return Response.json(transactions);
}
