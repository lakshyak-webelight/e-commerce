export const API_ROUTES = {
    PRODUCTS: {
        ALL: (limit: number, skip: number) =>`/products?limit=${limit}&skip=${skip}`,
        DETAILS: (id: number) => `/products/${id}`,
        BY_CATEGORY: (category: string, limit?: number, skip?: number) =>
          `/products/category/${category}${limit && skip !== undefined ? `?limit=${limit}&skip=${skip}` : ""}`,
        CATEGORY: () => `/products/categories`,
        SEARCH: (query: string) => `/products/search?q=${query}`,
        FILTER:(by:string,order:string) => `/products?sortBy=${by}&order=${order}`
    },
};