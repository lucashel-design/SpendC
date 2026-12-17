import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { HealthBars } from "./components/HealthBars";
import { Totals } from "./components/Totals";
import { getTotalsByMonth } from "./utils/getTotalsByMonth";
import type { Transaction } from "./types/transaction";
import type { Goals } from "./types/goals";
import styles from "./App.module.scss";
import { Loader } from "./components/Loader";

function App() {
  const currentMonth = new Date().toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [goals, setGoals] = useState<Goals>({});
  const now = new Date();
  let monthNumber = String(now.getMonth() + 1);
  
  if (monthNumber.length === 1) {
    monthNumber = "0" + monthNumber;
  }

  const monthKey = now.getFullYear() + "-" + monthNumber;
  const totals = getTotalsByMonth(transactions, monthKey);


  useEffect(() => {
    async function loadTransactions() {
      try {
        const resTrans = await fetch("/api/transactions");
        if (!resTrans.ok) {
          throw new Error("Carregamento de transações sem sucesso.");
        }
        const transactionsList = await resTrans.json();

        try {
          const resLast = await fetch("/api/last-sync");
          if (!resLast.ok) {
            setLastSync("Falha ao buscar dados.");
          } else {
            const last = await resLast.json();

            if (last.lastSync) {
              setLastSync(
                new Date(last.lastSync).toLocaleString("pt-BR", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              );
            }
          }
        } catch (error) {
          console.error("Falha ao buscar dados:", error);
        }

        try {
          const resGoals = await fetch("/api/goals");
          if (resGoals.ok) {
            const goalsList = await resGoals.json();
            setGoals(goalsList);
          }
        } catch (error) {
          console.error("Falha ao buscar metas:", error);
        }

        setTransactions(transactionsList);
      } catch {
        setError("Erro. Tente novamente.");
      } finally {
        setLoading(false);
      }
    }

    loadTransactions();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  return (
    <div className={styles.app}>
      <Header
        selectedMonth={currentMonth}
        updatedOn={lastSync ?? "Falha ao buscar dados."}
      />

      <main>
        <Totals totals={totals} />

        <HealthBars
          transactions={transactions}
          month={monthKey}
          goals={goals}
        />
      </main>
    </div>
  );
}

export default App;
