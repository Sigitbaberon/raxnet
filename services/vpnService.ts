import type { VpnConfig } from '../types';

const API_BASE_URL = '/api/configs';

export const getConfigs = async (): Promise<VpnConfig[]> => {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
        throw new Error('Failed to fetch configs');
    }
    const data = await response.json();
    return data.configs;
};

export const addConfig = async (config: Omit<VpnConfig, 'id'>): Promise<VpnConfig> => {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || 'Failed to add config');
    }
    return data.config;
};

export const deleteConfig = async (configId: string): Promise<{ success: boolean }> => {
    const response = await fetch(`${API_BASE_URL}/${configId}`, {
        method: 'DELETE',
    });
    
    if (response.status !== 204 && response.status !== 200) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete config');
    }

    return { success: true };
}
