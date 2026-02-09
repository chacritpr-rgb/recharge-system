/**
 * Player Information Types
 */
export interface PlayerInfo {
  uid: string;
  playerId: string;
  server: string;
  nickname: string;
  isValidated: boolean;
}

/**
 * Package/Product Types
 */
export interface Package {
  id: string;
  name: string;
  amount: number;
  currency: string;
  price: number;
  discount?: number;
  points?: number;
  badge?: string;
  description?: string;
}

/**
 * Recharge Session Types
 */
export interface RechargeSession {
  playerInfo: PlayerInfo;
  selectedPackage: Package | null;
  status: 'idle' | 'validating' | 'processing' | 'completed' | 'error';
  error?: string;
}
