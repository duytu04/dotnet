import dayjs from 'dayjs';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { comicBookApi, rentalApi } from '../services/apiClient';
import { ComicBook, Rental, RentalDetailPayload, RentalPayload } from '../types';

const defaultRentalPayload = (): RentalPayload => ({
  customerId: 0,
  rentalDate: dayjs().format('YYYY-MM-DD'),
  returnDate: dayjs().add(7, 'day').format('YYYY-MM-DD'),
  status: 'Đang thuê',
  details: []
});

const defaultDetail = (): RentalDetailPayload => ({
  comicBookId: 0,
  quantity: 1,
  pricePerDay: 0
});

export function RentalPage() {
  const [books, setBooks] = useState<ComicBook[]>([]);
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [form, setForm] = useState<RentalPayload>(defaultRentalPayload);
  const [detailDraft, setDetailDraft] = useState<RentalDetailPayload>(defaultDetail);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const selectedBook = useMemo(() => books.find((book) => book.comicBookId === detailDraft.comicBookId), [books, detailDraft.comicBookId]);

  useEffect(() => {
    void Promise.all([loadBooks(), loadRentals()]);
  }, []);

  useEffect(() => {
    if (selectedBook && detailDraft.pricePerDay === 0) {
      setDetailDraft((prev) => ({ ...prev, pricePerDay: selectedBook.pricePerDay }));
    }
  }, [selectedBook, detailDraft.pricePerDay]);

  const loadBooks = async () => {
    const data = await comicBookApi.getAll();
    setBooks(data);
  };

  const loadRentals = async () => {
    const data = await rentalApi.getAll();
    setRentals(data);
  };

  const handleAddDetail = () => {
    if (!detailDraft.comicBookId) {
      setError('Please select a comic book before adding.');
      return;
    }
    setForm((prev) => ({ ...prev, details: [...prev.details, detailDraft] }));
    setDetailDraft(defaultDetail());
    setError(null);
  };

  const handleRemoveDetail = (index: number) => {
    setForm((prev) => ({
      ...prev,
      details: prev.details.filter((_, idx) => idx !== index)
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.details.length === 0) {
      setError('Add at least one book to the rental.');
      return;
    }

    try {
      setLoading(true);
      await rentalApi.create({
        ...form,
        returnDate: form.returnDate || null
      });
      setMessage('Rental created successfully.');
      setForm(defaultRentalPayload());
      await loadRentals();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cannot create rental.');
    } finally {
      setLoading(false);
    }
  };

  const markReturned = async (rentalId: number) => {
    try {
      await rentalApi.updateReturn(rentalId, {
        returnDate: dayjs().format('YYYY-MM-DD'),
        status: 'Đã trả'
      });
      await loadRentals();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể cập nhật.');
    }
  };

  return (
    <div className="grid">
      <section className="card">
        <h2>Create Rental</h2>
        {error && <div className="error">{error}</div>}
        {message && <div className="success">{message}</div>}
        <form onSubmit={handleSubmit}>
          <label>
            Customer ID
            <input
              type="number"
              min="1"
              value={form.customerId || ''}
              onChange={(e) => setForm((prev) => ({ ...prev, customerId: Number(e.target.value) }))}
              required
            />
          </label>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <label>
              Rental date
              <input
                type="date"
                value={form.rentalDate}
                onChange={(e) => setForm((prev) => ({ ...prev, rentalDate: e.target.value }))}
                required
              />
            </label>
            <label>
              Return date
              <input
                type="date"
                value={form.returnDate ?? ''}
                onChange={(e) => setForm((prev) => ({ ...prev, returnDate: e.target.value }))}
              />
            </label>
            <label>
              Status
              <input
                value={form.status}
                onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                required
              />
            </label>
          </div>

          <div className="card" style={{ boxShadow: 'none', padding: 0 }}>
            <h3>Add books</h3>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', alignItems: 'end' }}>
              <label>
                Comic book
                <select
                  value={detailDraft.comicBookId || ''}
                  onChange={(e) => setDetailDraft((prev) => ({ ...prev, comicBookId: Number(e.target.value) }))}
                >
                  <option value="">Select book</option>
                  {books.map((book) => (
                    <option key={book.comicBookId} value={book.comicBookId}>
                      {book.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Quantity
                <input
                  type="number"
                  min="1"
                  value={detailDraft.quantity}
                  onChange={(e) => setDetailDraft((prev) => ({ ...prev, quantity: Number(e.target.value) }))}
                />
              </label>
              <label>
                Price / day
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={detailDraft.pricePerDay}
                  onChange={(e) => setDetailDraft((prev) => ({ ...prev, pricePerDay: Number(e.target.value) }))}
                />
              </label>
              <button type="button" onClick={handleAddDetail}>
                Add detail
              </button>
            </div>

            {form.details.length > 0 && (
              <table className="table" style={{ marginTop: '1rem' }}>
                <thead>
                  <tr>
                    <th>Book</th>
                    <th>Quantity</th>
                    <th>Price/Day</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {form.details.map((detail, idx) => (
                    <tr key={`${detail.comicBookId}-${idx}`}>
                      <td>{books.find((b) => b.comicBookId === detail.comicBookId)?.title ?? detail.comicBookId}</td>
                      <td>{detail.quantity}</td>
                      <td>{detail.pricePerDay}</td>
                      <td>
                        <button type="button" className="secondary" onClick={() => handleRemoveDetail(idx)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Create rental'}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Current Rentals</h2>
        <div className="grid">
          {rentals.map((rental) => (
            <article key={rental.rentalId} className="card">
              <h3>Rental #{rental.rentalId}</h3>
              <p>Customer ID: {rental.customerId}</p>
              <p>
                {dayjs(rental.rentalDate).format('DD/MM/YYYY')} -{' '}
                {rental.returnDate ? dayjs(rental.returnDate).format('DD/MM/YYYY') : 'Not returned'}
              </p>
              <p>Status: {rental.status}</p>
              <table className="table">
                <thead>
                  <tr>
                    <th>Book</th>
                    <th>Qty</th>
                    <th>Price/Day</th>
                  </tr>
                </thead>
                <tbody>
                  {rental.details.map((detail) => (
                    <tr key={detail.rentalDetailId}>
                      <td>{detail.comicBookTitle}</td>
                      <td>{detail.quantity}</td>
                      <td>{detail.pricePerDay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {rental.status !== 'Đã trả' && (
                <button type="button" onClick={() => markReturned(rental.rentalId)}>
                  Mark as returned
                </button>
              )}
            </article>
          ))}
          {rentals.length === 0 && <p>No rentals yet.</p>}
        </div>
      </section>
    </div>
  );
}
