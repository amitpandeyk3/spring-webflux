import { CheckCircle2, Loader2, RefreshCcw, XCircle } from 'lucide-react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CustomerFilter from './CustomerFilter';
import CustomerForm from './CustomerForm';
import CustomerTable from './CustomerTable';
import { fetchCustomers } from './customersSlice';

export default function CustomersPage() {
  const dispatch = useDispatch();
  const { error, loading, notice, statusFilter } = useSelector((state) => state.customers);

  useEffect(() => {
    dispatch(fetchCustomers());
  }, [dispatch, statusFilter]);

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Spring WebFlux data provider</p>
          <h1>Customer console</h1>
        </div>
        <button className="icon-button" type="button" onClick={() => dispatch(fetchCustomers())} aria-label="Refresh customers">
          {loading ? <Loader2 className="spin" size={18} /> : <RefreshCcw size={18} />}
        </button>
      </section>

      <CustomerFilter />

      {(error || notice) && (
        <div className={error ? 'message error' : 'message success'}>
          {error ? <XCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{error || notice}</span>
        </div>
      )}

      <section className="content-grid">
        <CustomerForm />
        <CustomerTable />
      </section>
    </main>
  );
}
