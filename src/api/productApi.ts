import axiosInstance from "./axiosInstance";
import { API_ROUTES } from "./api";

export const getProducts = async (limit: number, skip: number) => {
  const response = await axiosInstance.get(API_ROUTES.PRODUCTS.ALL(limit, skip));
  return response.data;
};

export const getProductDetails = async (id: number) => {
  const response = await axiosInstance.get(
    API_ROUTES.PRODUCTS.DETAILS(id)
  );
  
  return response.data;
};


export const getRelatedProducts = async (category: string) => {
  const response = await axiosInstance.get(
    API_ROUTES.PRODUCTS.BY_CATEGORY(category)
  );

  return response.data;
};

export const getCategories = async () => {
  const response = await axiosInstance.get(API_ROUTES.PRODUCTS.CATEGORY());
  return response.data;
};

export const getProductsByCategory = async (category: string, limit?: number, skip?: number) => {
  const response = await axiosInstance.get(
    API_ROUTES.PRODUCTS.BY_CATEGORY(category, limit, skip)
  );
  return response.data;
};


export const searchProducts = async (query: string) => {
  const response = await axiosInstance.get(
    API_ROUTES.PRODUCTS.SEARCH(query)
  );
  return response.data;
};


export const getProductsByFilter = async (by: string, order: string) => {
  const response = await axiosInstance.get(API_ROUTES.PRODUCTS.FILTER(by, order));
  return response.data;
};