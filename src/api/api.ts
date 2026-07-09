export const API_ROUTES = {
    PRODUCTS: {
        ALL: (limit: number, skip: number) =>`/products?limit=${limit}&skip=${skip}`,
        DETAILS: (id: number) => `/products/${id}`,
        BY_CATEGORY: (category: string) => `/products/category/${category}`,
        CATEGORY: () => `/products/categories`,
        SEARCH: (query: string) => `/products/search?q=${query}`,
    },
};