import dayjs from 'dayjs';
import { FormEvent, useEffect, useState } from 'react';
import { customerApi } from '../services/apiClient';
import { Customer, CustomerPayload } from '../types';

const initialForm = (): CustomerPayload => ({
  fullName: '',
  phoneNumber: '',
  registrationDate: dayjs().format('YYYY-MM-DD')
});

export function CustomerRegisterPage() {
  const [form, setForm] = useState<CustomerPayload>(initialForm);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [listLoading, setListLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<Customer | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setListLoading(true);
      const data = await customerApi.getAll();
      setCustomers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải danh sách khách hàng');
    } finally {
      setListLoading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      const customer = await customerApi.register(form);
      setSuccess(customer);
      setError(null);
      setForm(initialForm());
      await loadCustomers();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể đăng ký khách hàng');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid">
      <section className="card">
        <h2>Customer Registration</h2>
        {error && <div className="error">{error}</div>}
        {success && (
          <div className="success">
            Customer {success.fullName} registered with ID {success.customerId}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              value={form.fullName}
              onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
              required
            />
          </label>
          <label>
            Phone number
            <input
              value={form.phoneNumber}
              onChange={(e) => setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))}
              required
            />
          </label>
          <label>
            Registration date
            <input
              type="date"
              value={form.registrationDate}
              onChange={(e) => setForm((prev) => ({ ...prev, registrationDate: e.target.value }))}
              required
            />
          </label>
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </section>

      <section className="card">
        <h2>Registered Customers</h2>
        {listLoading ? (
          <p>Loading customers...</p>
        ) : customers.length === 0 ? (
          <p>No customers registered yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Registered</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.customerId}>
                  <td>{customer.customerId}</td>
                  <td>{customer.fullName}</td>
                  <td>{customer.phoneNumber}</td>
                  <td>{dayjs(customer.registrationDate).format('DD/MM/YYYY')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
