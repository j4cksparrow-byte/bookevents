import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Function to fetch Venues
export const getVenues = async (category?: string) => {
  let query = supabase.from('venues').select('*');
  
  if (category && category !== 'All') {
    query = query.eq('category', category);
  }
  
  const { data, error } = await query;
  if (error) {
    console.error('Error fetching venues:', error);
    return [];
  }
  return data;
};

// Function to fetch Food Packages for a specific Venue
export const getFoodPackages = async (venueId: string) => {
  const { data, error } = await supabase
    .from('food_packages')
    .select('*')
    .eq('venue_id', venueId);

  if (error) {
    console.error('Error fetching food:', error);
    return [];
  }
  return data;
};
 