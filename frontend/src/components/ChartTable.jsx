// Light table for the long flange charts: styled by class (.chart-table in index.css), not by inline styles per cell.
// It scrolls sideways inside its own box on a phone, with the size column and the caption staying in view.
export default function ChartTable({ table: { caption, head, rows } }) {
  return (
    <div className="table-responsive chart-table" tabIndex="0" role="region" aria-label={caption}>
      <table className="tech-table">
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
