export default function ImportTable({ logs }: any) {
  return (
    <table border={1} width="100%">
      <thead>
        <tr>
          <th>File</th>
          <th>Total</th>
          <th>New</th>
          <th>Updated</th>
          <th>Failed</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((l: any) => (
          <tr key={l._id}>
            <td>{l.fileName}</td>
            <td>{l.totalFetched}</td>
            <td>{l.newJobs}</td>
            <td>{l.updatedJobs}</td>
            <td>{l.failedJobs.length}</td>
            <td>{new Date(l.timestamp).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
