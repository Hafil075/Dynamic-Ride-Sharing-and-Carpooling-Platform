import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const client = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add interceptor to attach token
client.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const api = {
    // Auth
    login: async (credentials) => {
        try {
            const response = await client.post('/auth/login', credentials);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Login failed');
        }
    },

    register: async (userData) => {
        try {
            const response = await client.post('/auth/register', userData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Registration failed');
        }
    },

    getProfile: async () => {
        try {
            const response = await client.get('/users/me');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch profile');
        }
    },

    updateUser: async (userData) => {
        try {
            const response = await client.put('/users/me', userData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update profile');
        }
    },

    // Driver
    applyDriver: async (applicationData) => {
        try {
            const response = await client.post('/driver/submit-details', applicationData); // Correct endpoint
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Driver application failed');
        }
    },

    // Rides (Placeholder for now as backend doesn't implement rides yet)
    fetchRides: async (filters = {}) => {
        console.log('API: Fetch rides (Mocked)', filters);
        return [
            {
                id: '101',
                driver: { name: 'Alice Smith', rating: 4.8 },
                origin: 'New York',
                destination: 'Boston',
                date: '2023-11-15',
                time: '09:00',
                price: 25,
                seatsAvailable: 3,
                description: 'Smooth ride with breaks.'
            },
            {
                id: '102',
                driver: { name: 'Bob Jones', rating: 4.5 },
                origin: 'San Francisco',
                destination: 'Los Angeles',
                date: '2023-11-16',
                time: '10:30',
                price: 40,
                seatsAvailable: 2,
                description: 'Going for the weekend.'
            }
        ];
    },

    postRide: async (rideData) => {
        console.log('API: Post ride (Mocked)', rideData);
        return {
            id: '103',
            ...rideData,
            driver: { name: 'Current User', rating: 5.0 }
        };
    },

    addVehicle: async (vehicleData) => {
        try {
            const response = await client.post('/api/vehicles', vehicleData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to add vehicle');
        }
    },

    getVehicles: async () => {
        try {
            const response = await client.get('/api/vehicles');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch vehicles');
        }
    },

    updateVehicle: async (id, vehicleData) => {
        try {
            const response = await client.put(`/api/vehicles/${id}`, vehicleData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update vehicle');
        }
    },

    deleteVehicle: async (id) => {
        try {
            const response = await client.delete(`/api/vehicles/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete vehicle');
        }
    }
};

export const submitDriverDetails = async (data) => {
    const response = await client.post('/driver/submit-details', data);
    return response.data;
};

// Admin Endpoints
export const getPendingApplications = async () => {
    const response = await client.get('/admin/driver-applications');
    return response.data;
};

export const approveDriver = async (id) => {
    const response = await client.post(`/admin/driver-applications/${id}/approve`);
    return response.data;
};

export const rejectDriver = async (id) => {
    const response = await client.post(`/admin/driver-applications/${id}/reject`);
    return response.data;
};

export default api;
