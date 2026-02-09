import { client as api } from './api';

export const onboardingService = {
    savePersonalDetails: async (data) => {
        const response = await api.post('/api/users/me/personal-details', data);
        return response.data;
    },

    saveKycDetails: async (data) => {
        const response = await api.post('/api/users/me/kyc-details', data);
        return response.data;
    },

    saveVehicleDetails: async (data) => {
        const response = await api.post('/api/drivers/me/vehicle-details', data);
        return response.data;
    },

    getOnboardingStatus: async () => {
        const response = await api.get('/api/users/me/onboarding-status');
        return response.data;
    },

    completeOnboarding: async () => {
        const response = await api.post('/api/users/me/complete-onboarding');
        return response.data;
    }
};
