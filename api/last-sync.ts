export async function GET() {
  if (process.env.DEMO_MODE === "true") {
    return Response.json({ lastSync: new Date().toISOString() });
  }

  const response = await fetch(
    "https://api.github.com/repos/lucashel-design/caixabank-sync/actions/workflows/sync.yml/runs?status=success&per_page=1",
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
    },
  );

  if (!response.ok) {
    return Response.json({ lastSync: null });
  }

  const data = await response.json();

  if (Array.isArray(data.workflow_runs) && data.workflow_runs.length > 0) {
    return Response.json({ lastSync: data.workflow_runs[0].updated_at });
  }

  return Response.json({ lastSync: null });
}
