import dayjs from 'dayjs';
import { FormEvent, useState } from 'react';
import { reportsApi } from '../services/apiClient';
import { RentalReportFilter, RentalReportRow } from '../types';

const defaultFilter = (): RentalReportFilter => ({
  startDate: dayjs().startOf('month').format('YYYY-MM-DD'),
  endDate: dayjs().endOf('month').format('YYYY-MM-DD')
});

export function ReportPage() {
  const [filter, setFilter] = useState<RentalReportFilter>(defaultFilter);
  const [rows, setRows] = useState<RentalReportRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await reportsApi.rentals(filter);
      setRows(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lấy báo cáo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <h2>Rental Report</h2>
      <form onSubmit={handleSubmit}
        style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <label>
          Start date
          <input
            type="date"
            value={filter.startDate}
            onChange={(e) => setFilter((prev) => ({ ...prev, startDate: e.target.value }))}
            required
          />
        </label>
        <label>
          End date
          <input
            type="date"
            value={filter.endDate}
            onChange={(e) => setFilter((prev) => ({ ...prev, endDate: e.target.value }))}
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Generate'}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      <table className="table" style={{ marginTop: '1.5rem' }}>
        <thead>
          <tr>
            <th>No</th>
            <th>Book name</th>
            <th>Rental date</th>
            <th>Return date</th>
            <th>Customer name</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${row.bookName}-${index}`}>
              <td>{index + 1}</td>
              <td>{row.bookName}</td>
              <td>{dayjs(row.rentalDate).format('DD/MM/YYYY')}</td>
              <td>{row.returnDate ? dayjs(row.returnDate).format('DD/MM/YYYY') : '-'}</td>
              <td>{row.customerName}</td>
              <td>{row.quantity}</td>
            </tr>
          ))}
          {rows.length === 0 && !loading && (
            <tr>
              <td colSpan={6}>No data in this range.</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}
