// export const API_ENDPOINTS = {
//   AUTH: {
//     LOGIN: "/auth/login",
//     REGISTER: "/auth/register",
//     LOGOUT: "/auth/logout",
//     REFRESH_TOKEN: "/auth/refresh-token",
//     PROFILE: "/auth/profile",
//   },

//   PRODUCTS: {
//     LIST: "/products",
//     DETAILS: (id: string) => `/products/${id}`,
//     CREATE: "/products",
//     UPDATE: (id: string) => `/products/${id}`,
//     DELETE: (id: string) => `/products/${id}`,
//   },

//   CATEGORIES: {
//     LIST: "/categories",
//   },

//   CART: {
//     GET: "/cart",
//     ADD_ITEM: "/cart/items",
//     UPDATE_ITEM: (id: string) => `/cart/items/${id}`,
//     REMOVE_ITEM: (id: string) => `/cart/items/${id}`,
//   },

//   ORDERS: {
//     LIST: "/orders",
//     DETAILS: (id: string) => `/orders/${id}`,
//     CREATE: "/orders",
//   },
// } as const;

export const ENDPOINTS = {
  AUTH: "/auth",

  PRODUCTS: "/products",

  ORDERS: "/orders",

  CUSTOMERS: "/customers",

  DASHBOARD: "/dashboard",
} as const;