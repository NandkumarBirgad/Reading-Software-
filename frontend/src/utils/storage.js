const STORAGE_KEYS = {
  TOKEN: "abhyasika_token",
  USER: "abhyasika_user",
  ROLE: "abhyasika_role",
};

export const storage = {
  // TOKEN
  setToken(token) {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  },
  getToken() {
    return localStorage.getItem(STORAGE_KEYS.TOKEN);
  },
  removeToken() {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  },

  // USER
  setUser(user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  getUser() {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },
  removeUser() {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  // ROLE
  setRole(role) {
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  },
  getRole() {
    return localStorage.getItem(STORAGE_KEYS.ROLE);
  },
  removeRole() {
    localStorage.removeItem(STORAGE_KEYS.ROLE);
  },
};

// CLEAR ALL AUTH DATA
export const clearAuth = () => {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.ROLE);
};
