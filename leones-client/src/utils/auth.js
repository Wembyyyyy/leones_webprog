export const AUTH_STORAGE_KEY = 'leones-admin-session';

export const DEFAULT_ADMIN = {
  email: 'leones@admin.com',
  password: 'leones123',
  role: 'admin'
};

export const getStoredAdminSession = () => {
  if (typeof window === 'undefined') {
    return null;
  }

  const rawSession = window.localStorage.getItem(AUTH_STORAGE_KEY);

  if (!rawSession) {
    return null;
  }

  try {
    return JSON.parse(rawSession);
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
};

export const isAuthenticated = () => Boolean(getStoredAdminSession());

export const loginAdmin = (email, password) => {
  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail === DEFAULT_ADMIN.email &&
    password === DEFAULT_ADMIN.password
  ) {
    const session = {
      email: DEFAULT_ADMIN.email,
      role: DEFAULT_ADMIN.role
    };

    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    return { ok: true, session };
  }

  return { ok: false, message: 'Invalid admin email or password.' };
};

export const logoutAdmin = () => {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  }
};
