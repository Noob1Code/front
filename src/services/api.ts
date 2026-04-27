import axios from 'axios';

// Quando seu backend Java estiver rodando, basta trocar esta URL
const api = axios.create({
  baseURL: 'http://localhost:8080/api', 
});

export const ProductService = {
  getProducts: async () => {
    // Por enquanto, podemos retornar o mock, mas o código já fica pronto para o fetch real
    // const response = await api.get('/products');
    // return response.data;
    return import('../mocks/products').then(m => m.products);
  }
};

export default api;