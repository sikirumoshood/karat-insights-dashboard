"use client";

import { useEffect, useState } from "react";

type HealthResponse = {
  status: string;
  timestamp: string;
  uptime: number;
};

type State =
  | { phase: "loading" }
  | { phase: "ok"; data: HealthResponse }
  | { phase: "error" };

export default function Home() {
  const [state, setState] = useState<State>({ phase: "loading" });

  useEffect(() => {
    fetch("/api/health")
      .then((res) => {
        if (!res.ok) throw new Error("non-ok response");
        return res.json() as Promise<HealthResponse>;
      })
      .then((data) => setState({ phase: "ok", data }))
      .catch(() => setState({ phase: "error" }));
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-900 p-8">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-6">
          Karat Insights Dashboard
        </h1>

        <section>
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
            Backend Health
          </h2>

          {state.phase === "loading" && (
            <div className="flex items-center gap-2 text-sm text-zinc-500">
              <span className="inline-block h-2 w-2 rounded-full bg-zinc-300 animate-pulse" />
              Checking…
            </div>
          )}

          {state.phase === "ok" && (
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
                <span className="font-medium text-green-600 dark:text-green-400">
                  {state.data.status}
                </span>
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                <span className="font-medium">Uptime:</span>{" "}
                {state.data.uptime.toFixed(2)}s
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                <span className="font-medium">Timestamp:</span>{" "}
                {new Date(state.data.timestamp).toLocaleString()}
              </div>
            </div>
          )}

          {state.phase === "error" && (
            <div className="flex items-center gap-2 text-sm">
              <span className="inline-block h-2 w-2 rounded-full bg-red-500" />
              <span className="text-red-600 dark:text-red-400">
                Backend unreachable — start the backend on port 4000
              </span>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
