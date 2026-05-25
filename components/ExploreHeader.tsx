import React, { useRef, useState } from 'react';
import {
  View,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
} from 'react-native';
import Colors from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { venueCategories } from '@/assets/data/venues';

interface Props {
  onFilterPress: () => void;
  onCategoryPress: (category: string) => void;
}

const ExploreHeader = ({ onFilterPress, onCategoryPress }: Props) => {
  const scrollRef = useRef<ScrollView>(null);
  const itemsRef = useRef<Array<TouchableOpacity | null>>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleCategoryPress = (index: number) => {
    const selected = itemsRef.current[index];
    setActiveIndex(index);
    selected?.measure((x) => {
      scrollRef.current?.scrollTo({ x: x - 16, y: 0, animated: true });
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onCategoryPress(venueCategories[index].name);
  };

  return (
    <SafeAreaView style={{ backgroundColor: '#fff' }}>
      <View style={styles.container}>
        {/* ── Search + Filter row ── */}
        <View style={styles.actionRow}>
          <Link href={'/(modals)/booking'} asChild>
            <TouchableOpacity style={styles.searchBtn}>
              <Ionicons name="search" size={20} color={Colors.grey} />
              <View>
                <Text style={styles.searchPrimary}>Find a venue</Text>
                <Text style={styles.searchSecondary}>Any location · Any date</Text>
              </View>
            </TouchableOpacity>
          </Link>
          <TouchableOpacity style={styles.filterBtn} onPress={onFilterPress}>
            <Ionicons name="options-outline" size={22} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        {/* ── Category chips row (fixed) ── */}
        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}>
          {venueCategories.map((item, index) => {
            const active = activeIndex === index;
            return (
              <TouchableOpacity
                key={item.name}
                ref={(el) => (itemsRef.current[index] = el)}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => handleCategoryPress(index)}
                activeOpacity={0.75}>
                <Text style={styles.chipIcon}>{item.icon}</Text>
                <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingBottom: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 12,
  },
  searchBtn: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection: 'row',
    gap: 10,
    padding: 12,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#D0D0D0',
    borderRadius: 30,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 1, height: 2 },
  },
  searchPrimary: {
    fontFamily: 'mon-sb',
    fontSize: 14,
    color: '#1A1A1A',
  },
  searchSecondary: {
    fontFamily: 'mon',
    fontSize: 12,
    color: Colors.grey,
  },
  filterBtn: {
    padding: 12,
    borderWidth: 1.5,
    borderColor: '#D0D0D0',
    borderRadius: 24,
    backgroundColor: '#fff',
  },
  categoryRow: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 50,
    borderWidth: 1.5,
    borderColor: '#DCDCDC',
    backgroundColor: '#F7F7F7',
  },
  chipActive: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF0F2',
  },
  chipIcon: {
    fontSize: 15,
  },
  chipLabel: {
    fontFamily: 'mon-sb',
    fontSize: 13,
    color: '#555',
  },
  chipLabelActive: {
    color: Colors.primary,
  },
});

export default ExploreHeader;
