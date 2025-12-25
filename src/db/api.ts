import { supabase } from './supabase';
import type { Holding, WatchlistItem } from '@/types/types';

/**
 * Portfolio and Holdings API
 */
export const portfolioApi = {
  /**
   * Get all holdings for a user
   */
  async getHoldings(userId: string): Promise<Holding[]> {
    const { data, error } = await supabase
      .from('holdings')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching holdings:', error);
      return [];
    }

    return Array.isArray(data) ? data : [];
  },

  /**
   * Add or update a holding
   */
  async upsertHolding(
    userId: string,
    symbol: string,
    quantity: number,
    averagePrice: number
  ): Promise<Holding | null> {
    const { data, error } = await supabase
      .from('holdings')
      .upsert(
        {
          user_id: userId,
          symbol: symbol.toUpperCase(),
          quantity,
          average_price: averagePrice,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id,symbol' }
      )
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error upserting holding:', error);
      return null;
    }

    return data;
  },

  /**
   * Delete a holding
   */
  async deleteHolding(holdingId: string): Promise<boolean> {
    const { error } = await supabase
      .from('holdings')
      .delete()
      .eq('id', holdingId);

    if (error) {
      console.error('Error deleting holding:', error);
      return false;
    }

    return true;
  },

  /**
   * Get watchlist for a user
   */
  async getWatchlist(userId: string): Promise<WatchlistItem[]> {
    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching watchlist:', error);
      return [];
    }

    return Array.isArray(data) ? data : [];
  },

  /**
   * Add to watchlist
   */
  async addToWatchlist(userId: string, symbol: string): Promise<WatchlistItem | null> {
    const { data, error } = await supabase
      .from('watchlist')
      .insert({
        user_id: userId,
        symbol: symbol.toUpperCase()
      })
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error adding to watchlist:', error);
      return null;
    }

    return data;
  },

  /**
   * Remove from watchlist
   */
  async removeFromWatchlist(watchlistId: string): Promise<boolean> {
    const { error } = await supabase
      .from('watchlist')
      .delete()
      .eq('id', watchlistId);

    if (error) {
      console.error('Error removing from watchlist:', error);
      return false;
    }

    return true;
  },

  /**
   * Check if symbol is in watchlist
   */
  async isInWatchlist(userId: string, symbol: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('watchlist')
      .select('id')
      .eq('user_id', userId)
      .eq('symbol', symbol.toUpperCase())
      .maybeSingle();

    if (error) {
      console.error('Error checking watchlist:', error);
      return false;
    }

    return !!data;
  }
};
