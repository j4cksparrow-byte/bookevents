import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ListRenderItem,
  Image,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';

import Colors from '@/constants/Colors';
import FilterModal, { FilterState } from '@/components/FilterModal';
import { mockVenues } from '@/assets/data/venues';

const BrowsePage = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{
    category?: string;
    eventType?: string;
    cuisine?: string;
    maxPrice?: string;
    minCapacity?: string;
  }>();

  const [filterVisible, setFilterVisible] = useState(false);

  // Filter venues based on URL params
  const filteredVenues = useMemo(() => {
    let results = [...mockVenues];

    if (params.category) {
      const cats = params.category.split(',');
      results = results.filter((v) => cats.includes(v.category));
    }
    if (params.eventType) {
      const types = params.eventType.split(',');
      results = results.filter((v) => v.eventTypes.some((e) => types.includes(e)));
    }
    if (params.cuisine) {
      const cuises = params.cuisine.split(',');
      results = results.filter((v) => v.cuisines.some((c) => cuises.includes(c)));
    }
    if (params.maxPrice) {
      results = results.filter((v) => v.price <= Number(params.maxPrice));
    }
    if (params.minCapacity) {
      results = results.filter((v) => v.capacity >= Number(params.minCapacity));
    }

    return results;
  }, [params]);

  const handleFilterApply = (filters: FilterState) => {
    const newParams: Record<string, string> = {};
    if (filters.categories.length > 0) newParams.category = filters.categories.join(',');
    if (filters.eventTypes.length > 0) newParams.eventType = filters.eventTypes.join(',');
    if (filters.cuisines.length > 0) newParams.cuisine = filters.cuisines.join(',');
    if (filters.maxPrice) newParams.maxPrice = filters.maxPrice;
    if (filters.minCapacity) newParams.minCapacity = filters.minCapacity;
    router.replace({ pathname: '/(tabs)/(explore)/browse', params: newParams });
  };

  const renderItem: ListRenderItem<(typeof mockVenues)[0]> = ({ item }) => (
    <TouchableOpacity
      onPress={() => router.push(`/listing/${item.id}`)}
      activeOpacity={0.85}>
      <Animated.View style={styles.card} entering={FadeInRight}>
        <Image source={{ uri: item.medium_url }} style={styles.cardImage} resizeMode="cover" />
        <TouchableOpacity style={styles.heartBtn}>
          <Ionicons name="heart-outline" size={20} color="#fff" />
        </TouchableOpacity>
        <View style={styles.cardInfo}>
          <View style={styles.cardTop}>
            <Text style={styles.cardName} numberOfLines={1}>
              {item.name}
            </Text>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={12} color={Colors.primary} />
              <Text style={styles.ratingText}>
                {(item.review_scores_rating / 20).toFixed(1)}
              </Text>
            </View>
          </View>
          <Text style={styles.cardMeta}>
            {item.category} · Up to {item.capacity} guests
          </Text>
          <View style={styles.cardBottom}>
            <Text style={styles.cardPrice}>
              <Text style={styles.cardPriceAmount}>${item.price.toLocaleString()}</Text>
              <Text style={styles.cardPriceUnit}> / event</Text>
            </Text>
            <View style={styles.cuisinePills}>
              {item.cuisines.slice(0, 2).map((c) => (
                <View key={c} style={styles.cuisinePill}>
                  <Text style={styles.cuisinePillText}>{c}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredVenues}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <Text style={styles.resultCount}>
            {filteredVenues.length} venue{filteredVenues.length !== 1 ? 's' : ''} found
          </Text>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No venues found</Text>
            <Text style={styles.emptySubtitle}>Try adjusting your filters</Text>
            <TouchableOpacity
              style={styles.emptyBtn}
              onPress={() => setFilterVisible(true)}>
              <Text style={styles.emptyBtnText}>Adjust Filters</Text>
            </TouchableOpacity>
          </View>
        }
      />

      <FilterModal
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        onApply={handleFilterApply}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },
  listContent: { paddingHorizontal: 16, paddingBottom: 40, paddingTop: 8 },

  resultCount: {
    fontFamily: 'mon',
    fontSize: 13,
    color: Colors.grey,
    textAlign: 'center',
    marginVertical: 12,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardImage: { width: '100%', height: 200 },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 6,
  },
  cardInfo: { padding: 14, gap: 6 },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardName: {
    fontFamily: 'mon-sb',
    fontSize: 16,
    color: '#1A1A1A',
    flex: 1,
    marginRight: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FFF0F2',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  ratingText: { fontFamily: 'mon-sb', fontSize: 12, color: Colors.primary },
  cardMeta: { fontFamily: 'mon', fontSize: 13, color: Colors.grey },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  cardPrice: {},
  cardPriceAmount: { fontFamily: 'mon-b', fontSize: 16, color: '#1A1A1A' },
  cardPriceUnit: { fontFamily: 'mon', fontSize: 13, color: Colors.grey },
  cuisinePills: { flexDirection: 'row', gap: 6 },
  cuisinePill: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  cuisinePillText: { fontFamily: 'mon', fontSize: 11, color: '#555' },

  empty: { alignItems: 'center', paddingTop: 80, gap: 10 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontFamily: 'mon-b', fontSize: 20, color: '#1A1A1A' },
  emptySubtitle: { fontFamily: 'mon', fontSize: 14, color: Colors.grey },
  emptyBtn: {
    marginTop: 12,
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
  },
  emptyBtnText: { fontFamily: 'mon-sb', fontSize: 14, color: '#fff' },
});

export default BrowsePage;
