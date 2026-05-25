import React, { useState } from 'react';
import { View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import ExploreHeader from '@/components/ExploreHeader';
import FilterModal, { FilterState } from '@/components/FilterModal';

export default function ExploreLayout() {
  const router = useRouter();
  const [filterVisible, setFilterVisible] = useState(false);

  const handleCategoryPress = (cat: string) => {
    router.push({ pathname: '/(tabs)/(explore)/browse', params: { category: cat } });
  };

  const handleFilterApply = (filters: FilterState) => {
    const params: Record<string, string> = {};
    if (filters.categories.length > 0) params.category = filters.categories.join(',');
    if (filters.eventTypes.length > 0) params.eventType = filters.eventTypes.join(',');
    if (filters.cuisines.length > 0) params.cuisine = filters.cuisines.join(',');
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.minCapacity) params.minCapacity = filters.minCapacity;
    router.push({ pathname: '/(tabs)/(explore)/browse', params });
  };

  return (
    // View wrapper ensures ExploreHeader + Stack fill the screen correctly
    <View style={{ flex: 1 }}>
      {/* ExploreHeader is outside the Stack — truly shared, never re-animates */}
      <ExploreHeader
        onFilterPress={() => setFilterVisible(true)}
        onCategoryPress={handleCategoryPress}
      />

      {/* Stack fills remaining space below the header */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="browse" />
      </Stack>

      {/* Single FilterModal owned by the layout — triggered by header filter button */}
      <FilterModal
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        onApply={handleFilterApply}
      />
    </View>
  );
}
