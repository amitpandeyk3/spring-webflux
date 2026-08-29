import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { addCustomer, getCustomers, removeCustomer } from '../../services/customerApi';

const initialState = {
  items: [],
  statusFilter: '',
  loading: false,
  saving: false,
  error: '',
  notice: '',
};

export const fetchCustomers = createAsyncThunk('customers/fetchCustomers', async (_, { getState }) => {
  const { statusFilter } = getState().customers;
  return getCustomers(statusFilter);
});

export const createCustomer = createAsyncThunk('customers/createCustomer', async (customer, { dispatch }) => {
  await addCustomer(customer);
  await dispatch(fetchCustomers());
});

export const deleteCustomer = createAsyncThunk('customers/deleteCustomer', async (customerId) => {
  return removeCustomer(customerId);
});

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
    },
    clearMessage(state) {
      state.error = '';
      state.notice = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Unable to load customers.';
      })
      .addCase(createCustomer.pending, (state) => {
        state.saving = true;
        state.error = '';
        state.notice = '';
      })
      .addCase(createCustomer.fulfilled, (state) => {
        state.saving = false;
        state.notice = 'Customer created.';
      })
      .addCase(createCustomer.rejected, (state, action) => {
        state.saving = false;
        state.error = action.error.message || 'Unable to create customer.';
      })
      .addCase(deleteCustomer.pending, (state) => {
        state.error = '';
        state.notice = '';
      })
      .addCase(deleteCustomer.fulfilled, (state, action) => {
        state.items = state.items.filter((customer) => customer.id !== action.payload);
        state.notice = 'Customer deleted.';
      })
      .addCase(deleteCustomer.rejected, (state, action) => {
        state.error = action.error.message || 'Unable to delete customer.';
      });
  },
});

export const { clearMessage, setStatusFilter } = customersSlice.actions;
export default customersSlice.reducer;
