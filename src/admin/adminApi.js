const TOKEN_KEY = 'hive_admin_token';
const USER_KEY = 'hive_admin_user';

export function getAdminToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function getAdminUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setAdminSession(token, admin) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(admin));
  } catch {
    // ignore storage errors
  }
}

export function clearAdminSession() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {
    // ignore storage errors
  }
}

async function request(path, options = {}) {
  const token = getAdminToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`/api/admin${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401 && path !== '/login') {
    clearAdminSession();
    window.dispatchEvent(new CustomEvent('hive-admin-unauthorized'));
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || 'Request failed');
    err.status = res.status;
    throw err;
  }
  return data;
}

export const adminApi = {
  login: (email, password) =>
    request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  me: () => request('/me'),

  updatePassword: (currentPassword, newPassword) =>
    request('/settings/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),

  getDashboard: ({ from = '', to = '' } = {}) => {
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    const qs = params.toString();
    return request(`/dashboard${qs ? `?${qs}` : ''}`);
  },

  listRegistrations: ({
    q = '',
    verificationStatus = 'all',
    registrationStatus = 'all',
    from = '',
    to = '',
  } = {}) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (verificationStatus) params.set('verificationStatus', verificationStatus);
    if (registrationStatus) params.set('registrationStatus', registrationStatus);
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    return request(`/registrations?${params.toString()}`);
  },

  createRegistration: (payload) =>
    request('/registrations', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getRegistration: (id) => request(`/registrations/${encodeURIComponent(id)}`),

  updateVerification: (id, verificationStatus) =>
    request(`/registrations/${encodeURIComponent(id)}/verification`, {
      method: 'PATCH',
      body: JSON.stringify({ verificationStatus }),
    }),

  cancelRegistration: (id, reason) =>
    request(`/registrations/${encodeURIComponent(id)}/cancel`, {
      method: 'PATCH',
      body: JSON.stringify({ reason }),
    }),

  restoreRegistration: (id) =>
    request(`/registrations/${encodeURIComponent(id)}/restore`, {
      method: 'PATCH',
    }),

  downloadExcel: async ({
    from = '',
    to = '',
    registrationStatus = 'all',
    verificationStatus = 'all',
    q = '',
  } = {}) => {
    const token = getAdminToken();
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    if (registrationStatus) params.set('registrationStatus', registrationStatus);
    if (verificationStatus) params.set('verificationStatus', verificationStatus);
    if (q) params.set('q', q);

    const res = await fetch(`/api/admin/export?${params.toString()}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 401) {
      clearAdminSession();
      window.dispatchEvent(new CustomEvent('hive-admin-unauthorized'));
      throw new Error('Session expired. Please sign in again.');
    }

    if (!res.ok) {
      throw new Error('Failed to generate Excel download');
    }

    const blob = await res.blob();
    const disposition = res.headers.get('Content-Disposition') || '';
    const match = disposition.match(/filename="([^"]+)"/);
    const filename =
      match?.[1] ||
      `HIVE-2K27-Registrations-${from || 'all'}_to_${to || 'today'}.xlsx`;

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
    return filename;
  },
};

export function formatIstDateTime(dateInput) {
  if (!dateInput) return '—';
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function getTodayIstDateString() {
  const ist = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

export function getOffsetIstDateString(daysOffset) {
  const ist = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  ist.setUTCDate(ist.getUTCDate() + daysOffset);
  return ist.toISOString().slice(0, 10);
}
