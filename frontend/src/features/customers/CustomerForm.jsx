import { Loader2, Plus } from 'lucide-react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createCustomer } from './customersSlice';

const emptyForm = {
  name: '',
  email: '',
  status: 'ACTIVE',
};

export default function CustomerForm() {
  const dispatch = useDispatch();
  const saving = useSelector((state) => state.customers.saving);
  const [form, setForm] = useState(emptyForm);

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await dispatch(createCustomer(form));

    if (createCustomer.fulfilled.match(result)) {
      setForm(emptyForm);
    }
  }

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  return (
    <form className="customer-form" onSubmit={handleSubmit}>
      <h2>Add customer</h2>
      <label className="field">
        <span>Name</span>
        <input
          required
          value={form.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="Margaret Hamilton"
        />
      </label>
      <label className="field">
        <span>Email</span>
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) => updateField('email', event.target.value)}
          placeholder="margaret@example.com"
        />
      </label>
      <label className="field">
        <span>Status</span>
        <select value={form.status} onChange={(event) => updateField('status', event.target.value)}>
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
          <option value="PENDING">PENDING</option>
        </select>
      </label>
      <button className="primary-button" type="submit" disabled={saving}>
        {saving ? <Loader2 className="spin" size={18} /> : <Plus size={18} />}
        <span>{saving ? 'Saving' : 'Create'}</span>
      </button>
    </form>
  );
}
