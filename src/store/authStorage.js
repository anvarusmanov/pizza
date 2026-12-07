const USER_KEY = 'pizza_user';
const ORDERS_KEY = 'pizza_orders';

export const authStorage = {
  getUser: () => {
    try {
      const data = localStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  registerOrLogin: ({ name, email, password }) => {
    const userData = {
      name: name?.trim() || email.split('@')[0],
      email: email.trim(),
      password: password.trim(),
    };
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    window.dispatchEvent(new Event('pizza-auth-change'));
    return userData;
  },

  logout: () => {
    localStorage.removeItem(USER_KEY);
    window.dispatchEvent(new Event('pizza-auth-change'));
  },

  getOrders: (email) => {
    if (!email) return [];
    try {
      const allOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      return allOrders.filter((order) => order.userEmail === email);
    } catch {
      return [];
    }
  },

  addOrder: ({ userEmail, items, totalPrice, address, phone }) => {
    const allOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
    const newOrder = {
      id: Date.now().toString().slice(-6),
      date: new Date().toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      userEmail,
      items,
      totalPrice,
      address: address || 'Самовывоз',
      phone: phone || 'Не указан',
    };
    localStorage.setItem(ORDERS_KEY, JSON.stringify([newOrder, ...allOrders]));
    return newOrder;
  },
};
