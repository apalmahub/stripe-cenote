
export interface CartItem {
  id: string;
  product_name: string;
  product_type: 'cenote' | 'tour' | 'snorkel';
  price_amount: number;
  currency: string;
  quantity: number;
  product_id?: string; // Opcional para compatibilidad con datos existentes
}
