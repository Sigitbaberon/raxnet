// functions/api/configs/index.ts

import type { VpnConfig } from '../../../types';

// Temporary in-memory "database" for VPN configs.
// This state is reset on each new Worker instance deployment.
let mockVpnConfigs: VpnConfig[] = [
    {
        id: 'config_1',
        protocol: 'VMess',
        alias: 'SG-Primary',
        details: {
            address: 'sg.raxnet.io',
            port: 443,
            uuid: 'a1b2c3d4-e5f6-a7b8-c9d0-e1f2a3b4c5d6',
            security: 'auto',
            net: 'ws',
        }
    },
    {
        id: 'config_2',
        protocol: 'VLess',
        alias: 'JP-Backup',
        details: {
            address: 'jp.raxnet.io',
            port: 8443,
            uuid: 'b1c2d3e4-f5g6-h7i8-j9k0-l1m2n3o4p5q6',
            encryption: 'none',
            flow: 'xtls-rprx-vision',
        }
    },
    {
        id: 'config_3',
        protocol: 'Trojan',
        alias: 'US-Gaming',
        details: {
            address: 'us.raxnet.io',
            port: 2087,
            password: 'supersecretpassword123'
        }
    }
];

interface Env {} // You can add D1 bindings here later, e.g., { DB: D1Database }


// Handles GET requests to /api/configs
export const onRequestGet = async (context: { request: Request; env: Env; }): Promise<Response> => {
    return new Response(JSON.stringify({ configs: mockVpnConfigs }), {
        headers: { 'Content-Type': 'application/json' },
    });
};

// Handles POST requests to /api/configs
export const onRequestPost = async (context: { request: Request; env: Env; }): Promise<Response> => {
    try {
        const newConfigData = await context.request.json() as Omit<VpnConfig, 'id'>;
        const newConfig: VpnConfig = {
            ...newConfigData,
            id: `config_${Date.now()}`
        };
        mockVpnConfigs.push(newConfig);
        console.log("[API] Added new config:", newConfig);
        
        return new Response(JSON.stringify({ config: newConfig }), {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch(e) {
        return new Response(JSON.stringify({ error: "Invalid request body" }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        });
    }
};