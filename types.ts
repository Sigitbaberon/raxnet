export interface User {
  id: string;
  email: string;
  name: string;
  balance: number;
}

export type VpnProtocol = 'VMess' | 'VLess' | 'Trojan';

export interface VpnConfig {
    id: string;
    protocol: VpnProtocol;
    alias: string;
    details: {
        address: string;
        port: number;
        uuid?: string;
        password?: string;
        [key: string]: any;
    };
}
