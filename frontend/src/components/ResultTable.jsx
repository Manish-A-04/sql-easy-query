export default function ResultTable({ data }) {
  if (!data || data.length === 0) return <p style={{ color: 'var(--text-muted)' }}>No results found.</p>;

  const columns = Object.keys(data[0]);

  return (
    <div style={{ overflowX: 'auto', borderRadius: '0', border: '1px solid var(--border)', background: 'var(--bg-color)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
        <thead style={{ background: 'var(--surface)' }}>
          <tr>
            {columns.map(col => (
              <th key={col} style={{ padding: '12px 16px', textAlign: 'left', borderBottom: '1px solid var(--border)', color: 'var(--primary)', fontWeight: 600 }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s ease' }} onMouseOver={e => e.currentTarget.style.background = 'var(--surface-hover)'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
              {columns.map(col => (
                <td key={col} style={{ padding: '12px 16px', color: 'var(--text-main)' }}>
                  {row[col] !== null ? String(row[col]) : 'NULL'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
