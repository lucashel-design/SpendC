const demoGoals = {
  "Supermercado": 100,
  "Restaurantes e cafés": 25,
  "Lazer e atividades": 50,
  "Transporte": 15,
  "Contas da casa": 800,
};

export async function GET() {
  if (process.env.DEMO_MODE === "true") {
    return Response.json(demoGoals);
  }

  if (!process.env.GITHUB_TOKEN) {
    return Response.json({});
  }

  const response = await fetch(
    "https://api.github.com/repos/lucashel-design/caixabank-sync/contents/data/goals.json",
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github.raw+json",
      },
    },
  );

  // Without goals the app still works: it just shows no blue line
  if (!response.ok) { 
    return Response.json({});
  }

  const goals = await response.json();
  return Response.json(goals);
}