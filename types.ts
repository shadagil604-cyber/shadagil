
export interface Game {
  id: string;
  name: string;
  category: string;
  publisher: string;
  image: string;
  slug: string;
  items: TopUpItem[];
}

export interface TopUpItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  bonus?: string;
  isPopular?: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'E-WALLET' | 'VA' | 'RETAIL' | 'QRIS';
  fee: number;
  icon: string;
}

export interface Order {
  id: string;
  gameId: string;
  itemId: string;
  userId: string;
  serverId?: string;
  paymentMethodId: string;
  status: 'MENUNGGU' | 'BERHASIL' | 'KEDALUWARSA';
  timestamp: number;
}
