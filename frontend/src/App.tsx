import { useEffect, useState } from "react";

type HealthResponse = {
  status: string;
};

type HealthState =
  | { kind: "loading" }
  | { kind: "ok"; status: string }
  | { kind: "error"; message: string };

export function App() {
  const [health, setHealth] = useState<HealthState>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    fetch("/health", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Health check returned ${response.status}`);
        }
        const body = (await response.json()) as HealthResponse;
        setHealth({ kind: "ok", status: body.status });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        const message = error instanceof Error ? error.message : "Request failed";
        setHealth({ kind: "error", message });
      });

    return () => controller.abort();
  }, []);

  return (
    <main>
      <p className="chapter">Chapter 1 · walking skeleton</p>
      <h1>ProgramPilot</h1>
      <p className="lede">
        The shell asks the API for <code>/health</code>. Program data starts in Chapter 2.
      </p>
      <HealthCard health={health} />
    </main>
  );
}

function HealthCard({ health }: { health: HealthState }) {
  if (health.kind === "loading") {
    return <p className="status">Checking the API…</p>;
  }
  if (health.kind === "error") {
    return (
      <p className="status status-error" role="status">
        API unreachable. {health.message}
      </p>
    );
  }
  return (
    <p className="status status-ok" role="status">
      API health: {health.status}
    </p>
  );
}
