import { FormEvent, useEffect, useState } from 'react';
import { comicBookApi } from '../services/apiClient';
import { ComicBook, ComicBookPayload } from '../types';

type FormMode = 'create' | 'edit';

const emptyForm: ComicBookPayload = {
  title: '',
  author: '',
  pricePerDay: 0
};

export function ComicBooksPage() {
  const [books, setBooks] = useState<ComicBook[]>([]);
  const [form, setForm] = useState<ComicBookPayload>(emptyForm);
  const [mode, setMode] = useState<FormMode>('create');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await comicBookApi.getAll();
      setBooks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải danh sách sách.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      if (mode === 'create') {
        await comicBookApi.create(form);
      } else if (selectedId !== null) {
        await comicBookApi.update(selectedId, form);
      }
      await fetchBooks();
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi thao tác sách.');
    }
  };

  const handleEdit = (book: ComicBook) => {
    setSelectedId(book.comicBookId);
    setForm({ title: book.title, author: book.author, pricePerDay: book.pricePerDay });
    setMode('edit');
  };

  const handleDelete = async (book: ComicBook) => {
    if (!confirm(`Delete ${book.title}?`)) {
      return;
    }
    try {
      await comicBookApi.remove(book.comicBookId);
      await fetchBooks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xóa.');
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setSelectedId(null);
    setMode('create');
    setError(null);
  };

  return (
    <div className="grid">
      <section className="card">
        <h2>{mode === 'create' ? 'Add Comic Book' : 'Update Comic Book'}</h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              required
            />
          </label>
          <label>
            Author
            <input
              value={form.author}
              onChange={(e) => setForm((prev) => ({ ...prev, author: e.target.value }))}
            />
          </label>
          <label>
            Price per day
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.pricePerDay}
              onChange={(e) => setForm((prev) => ({ ...prev, pricePerDay: Number(e.target.value) }))}
              required
            />
          </label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit">{mode === 'create' ? 'Create' : 'Save changes'}</button>
            {mode === 'edit' && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Comic Book Catalog</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Price/Day</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.comicBookId}>
                  <td>{book.comicBookId}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.pricePerDay.toFixed(2)}</td>
                  <td style={{ display: 'flex', gap: '0.5rem' }}>
                    <button type="button" onClick={() => handleEdit(book)}>
                      Edit
                    </button>
                    <button type="button" className="secondary" onClick={() => handleDelete(book)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {books.length === 0 && (
                <tr>
                  <td colSpan={5}>No books yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
