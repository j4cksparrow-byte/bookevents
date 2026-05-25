import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface SectionItem {
  name: string;
  icon: string;
}

interface Props {
  title: string;
  items: SectionItem[];
  onItemPress: (item: SectionItem) => void;
  variant?: 'pill' | 'circle';
}

// Soft background colours cycling for each circle
const CIRCLE_COLORS = [
  '#FFF0E6', // warm peach
  '#E8F5E9', // soft green
  '#FFF3E0', // amber light
  '#F3E5F5', // lavender
  '#E3F2FD', // sky blue
  '#FCE4EC', // blush pink
];

const HomeSection = ({ title, items, onItemPress, variant = 'pill' }: Props) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={
          variant === 'circle' ? styles.circleScrollContent : styles.pillScrollContent
        }>
        {items.map((item, index) =>
          variant === 'circle' ? (
            // ── Circle style ──────────────────────────────────────────
            <TouchableOpacity
              key={item.name}
              style={styles.circleItem}
              activeOpacity={0.75}
              onPress={() => onItemPress(item)}>
              <View
                style={[
                  styles.circleIcon,
                  { backgroundColor: CIRCLE_COLORS[index % CIRCLE_COLORS.length] },
                ]}>
                <Text style={styles.circleEmoji}>{item.icon}</Text>
              </View>
              <Text style={styles.circleLabel} numberOfLines={2}>
                {item.name}
              </Text>
            </TouchableOpacity>
          ) : (
            // ── Pill style (default) ──────────────────────────────────
            <TouchableOpacity
              key={item.name}
              style={styles.pill}
              activeOpacity={0.75}
              onPress={() => onItemPress(item)}>
              <Text style={styles.pillIcon}>{item.icon}</Text>
              <Text style={styles.pillLabel}>{item.name}</Text>
            </TouchableOpacity>
          )
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'mon-b',
    color: '#1A1A1A',
    marginBottom: 14,
    paddingHorizontal: 20,
  },

  // ── Pill styles ──────────────────────────────────────────────────────
  pillScrollContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  pill: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
    backgroundColor: '#F7F7F7',
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#EBEBEB',
    flexDirection: 'row',
    gap: 8,
  },
  pillIcon: { fontSize: 18 },
  pillLabel: {
    fontFamily: 'mon-sb',
    fontSize: 14,
    color: '#1A1A1A',
  },

  // ── Circle styles ────────────────────────────────────────────────────
  circleScrollContent: {
    paddingHorizontal: 20,
    gap: 16,
  },
  circleItem: {
    alignItems: 'center',
    width: 76,
  },
  circleIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  circleEmoji: {
    fontSize: 30,
  },
  circleLabel: {
    fontFamily: 'mon-sb',
    fontSize: 12,
    color: '#1A1A1A',
    textAlign: 'center',
    lineHeight: 16,
  },
});

export default HomeSection;
