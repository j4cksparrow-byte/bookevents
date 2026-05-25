import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import HomeSection from '@/components/HomeSection';
import Colors from '@/constants/Colors';
import { eventTypes, cuisines, mockPopularVenues } from '@/assets/data/venues';

const Page = () => {
  const router = useRouter();

  const handleSectionItem = (
    type: 'category' | 'eventType' | 'cuisine',
    value: string,
  ) => {
    router.push({ pathname: '/(tabs)/(explore)/browse', params: { [type]: value } });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        {/* ── Explore by Event Type ── */}
        <HomeSection
          title="Explore by Event Type"
          items={eventTypes}
          variant="circle"
          onItemPress={(item) => handleSectionItem('eventType', item.name)}
        />

        {/* ── Explore by Cuisine ── */}
        <HomeSection
          title="Explore by Cuisine"
          items={cuisines}
          onItemPress={(item) => handleSectionItem('cuisine', item.name)}
        />

        {/* ── Most Popular ── */}
        <View style={styles.popularSection}>
          <View style={styles.popularHeader}>
            <Text style={styles.sectionTitle}>⭐ Most Popular</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/(explore)/browse')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {mockPopularVenues.slice(0, 4).map((venue) => (
            <TouchableOpacity
              key={venue.id}
              style={styles.popularCard}
              activeOpacity={0.85}
              onPress={() => router.push(`/listing/${venue.id}`)}>
              <Image
                source={{ uri: venue.medium_url }}
                style={styles.popularImage}
                resizeMode="cover"
              />
              <View style={styles.popularInfo}>
                <View style={styles.popularTop}>
                  <Text style={styles.popularName} numberOfLines={1}>
                    {venue.name}
                  </Text>
                  <View style={styles.ratingBadge}>
                    <Ionicons name="star" size={12} color={Colors.primary} />
                    <Text style={styles.ratingText}>
                      {(venue.review_scores_rating / 20).toFixed(1)}
                    </Text>
                  </View>
                </View>
                <Text style={styles.popularMeta}>
                  {venue.category} · Up to {venue.capacity} guests
                </Text>
                <View style={styles.popularBottom}>
                  <Text style={styles.popularPrice}>
                    <Text style={styles.popularPriceAmount}>
                      ${venue.price.toLocaleString()}
                    </Text>
                    <Text style={styles.popularPriceUnit}> / event</Text>
                  </Text>
                  <View style={styles.cuisinePills}>
                    {venue.cuisines.slice(0, 2).map((c) => (
                      <View key={c} style={styles.cuisinePill}>
                        <Text style={styles.cuisinePillText}>{c}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9' },
  scrollContent: { paddingTop: 20, paddingBottom: 40 },

  popularSection: { paddingHorizontal: 20, marginBottom: 20 },
  popularHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontFamily: 'mon-b', color: '#1A1A1A' },
  seeAll: { fontFamily: 'mon-sb', fontSize: 14, color: Colors.primary },

  popularCard: {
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
  popularImage: { width: '100%', height: 180 },
  popularInfo: { padding: 14, gap: 6 },
  popularTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  popularName: {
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
  popularMeta: { fontFamily: 'mon', fontSize: 13, color: Colors.grey },
  popularBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  popularPrice: {},
  popularPriceAmount: { fontFamily: 'mon-b', fontSize: 16, color: '#1A1A1A' },
  popularPriceUnit: { fontFamily: 'mon', fontSize: 13, color: Colors.grey },
  cuisinePills: { flexDirection: 'row', gap: 6 },
  cuisinePill: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  cuisinePillText: { fontFamily: 'mon', fontSize: 11, color: '#555' },
});

export default Page;
