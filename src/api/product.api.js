import api from './axios';

export const getAllProducts = () => {
  return api.get('/user/product'); // using the public product route
};

export const getProductById = (id) => {
  return api.get(`/user/product/id/${id}`);
};

export const getProductsByCategory = (category) => {
  return api.get(`/user/product/category/${category}`);
};

// Filter endpoint - assuming we fall back to /product for filtering if /user/product doesn't have it,
// but for public we might need to check if /product/filter works without admin token.
// The backend product routes show router.get("/filter", filterProducts); which is under admin auth.
// If it requires admin auth, the user can't use it.
export const filterProducts = (params) => {
  return api.get('/product/filter', { params }); 
};