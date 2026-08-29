const API_URL = '/api/customers';

async function request(url, options) {
  const response = await fetch(url, options);

  if (!response.ok && response.status !== 404) {
    throw new Error(`Request failed with ${response.status}`);
  }

  return response;
}

export async function getCustomers(statusFilter) {
  const query = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
  const response = await request(`${API_URL}${query}`);
  return response.json();
}

export async function addCustomer(customer) {
  const response = await request(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(customer),
  });

  return response.json();
}

export async function removeCustomer(customerId) {
  await request(`${API_URL}/${customerId}`, {
    method: 'DELETE',
  });

  return customerId;
}
