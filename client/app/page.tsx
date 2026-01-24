"use client";
import { useEffect, useState } from "react";
import { getLogs } from "./component/services/api";
import ImportTable from "./component/ImportTable";

export default function Home() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    getLogs().then(setLogs);
  }, []);

  return (
    <main>
      <h1>Import History</h1>
      <ImportTable logs={logs} />
    </main>
  );
}
