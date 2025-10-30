
import { supabase } from '@/integrations/supabase/client';

export interface Product {
  id: string;
  name: string;
  product_type: 'cenote' | 'tour' | 'snorkel';
  price_amount: number;
  currency: string;
  description?: string;
  is_active: boolean;
}

export const productService = {
  async getAllProducts(): Promise<Product[]> {
    console.log('Fetching all active products');
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('name');

    if (error) {
      console.error('Error fetching products:', error);
      return [];
    }

    console.log('Products fetched:', data);
    return (data || []).map(item => ({
      ...item,
      product_type: item.product_type as 'cenote' | 'tour' | 'snorkel'
    }));
  },

  async getProductById(id: string): Promise<Product | null> {
    console.log('Fetching product by ID:', id);
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .eq('is_active', true)
      .single();

    if (error) {
      console.error('Error fetching product:', error);
      return null;
    }

    console.log('Product fetched:', data);
    return {
      ...data,
      product_type: data.product_type as 'cenote' | 'tour' | 'snorkel'
    };
  },

  async getProductsByType(type: 'cenote' | 'tour' | 'snorkel'): Promise<Product[]> {
    console.log('Fetching products by type:', type);
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('product_type', type)
      .eq('is_active', true)
      .order('name');

    if (error) {
      console.error('Error fetching products by type:', error);
      return [];
    }

    console.log('Products by type fetched:', data);
    return (data || []).map(item => ({
      ...item,
      product_type: item.product_type as 'cenote' | 'tour' | 'snorkel'
    }));
  }
};
