import { Search } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setStatusFilter } from './customersSlice';

export default function CustomerFilter() {
  const dispatch = useDispatch();
  const statusFilter = useSelector((state) => state.customers.statusFilter);

  return (
    <section className="toolbar" aria-label="Customer filters">
      <label className="field">
        <span>Status filter</span>
        <div className="input-with-icon">
          <Search size={16} />
          <input
            value={statusFilter}
            onChange={(event) => dispatch(setStatusFilter(event.target.value))}
            placeholder="ACTIVE"
          />
        </div>
      </label>
    </section>
  );
}
