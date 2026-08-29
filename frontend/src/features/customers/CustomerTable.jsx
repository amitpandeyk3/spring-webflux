import { Loader2, Trash2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteCustomer } from './customersSlice';

export default function CustomerTable() {
  const dispatch = useDispatch();
  const { items: customers, loading } = useSelector((state) => state.customers);

  return (
    <section className="customer-list" aria-live="polite">
      <div className="list-header">
        <h2>Customers</h2>
        <span>{customers.length} total</span>
      </div>

      {loading ? (
        <div className="empty-state">
          <Loader2 className="spin" size={22} />
          <span>Loading customers</span>
        </div>
      ) : customers.length === 0 ? (
        <div className="empty-state">No customers match this view.</div>
      ) : (
        <CustomerRows customers={customers} onDelete={(id) => dispatch(deleteCustomer(id))} />
      )}
    </section>
  );
}

function CustomerRows({ customers, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Created</th>
            <th aria-label="Actions"></th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>
                <span className={`status ${customer.status?.toLowerCase() || 'unknown'}`}>
                  {customer.status || 'UNKNOWN'}
                </span>
              </td>
              <td>{formatDate(customer.createdAt)}</td>
              <td>
                <button
                  className="danger-button"
                  type="button"
                  onClick={() => onDelete(customer.id)}
                  aria-label={`Delete ${customer.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatDate(value) {
  if (!value) {
    return '-';
  }

  return new Date(value).toLocaleString();
}
