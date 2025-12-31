import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/businesses';

const api = axios.create({
    baseURL: API_URL,
});

export const fetchBusinesses = async (params = {}) => {
    try {
        const response = await api.get('/', { params });
        return response.data;
    } catch (error) {
        console.error('Error fetching businesses:', error);
        throw error;
    }
};

export const fetchBusinessById = async (id) => {
    try {
        const response = await api.get(`/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching business details:', error);
        throw error;
    }
};

export const registerBusiness = async (businessData) => {
    try {
        const response = await api.post('/', businessData);
        return response.data;
    } catch (error) {
        console.error('Error registering business:', error);
        throw error;
    }
};
