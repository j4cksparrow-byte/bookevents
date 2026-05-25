import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { venueCategories, eventTypes, cuisines } from '@/assets/data/venues';

export interface FilterState {
  categories: string[];
  eventTypes: string[];
  cuisines: string[];
  maxPrice: string;
  minCapacity: string;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
}

const defaultFilters: FilterState = {
  categories: [],
  eventTypes: [],
  cuisines: [],
  maxPrice: '',
  minCapacity: '',
};

const FilterModal = ({ visible, onClose, onApply }: Props) => {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const toggle = (key: keyof Pick<FilterState, 'categories' | 'eventTypes' | 'cuisines'>, value: string) => {
    setFilters((prev) => {
      const list = prev[key] as string[];
      return {
        ...prev,
        [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
      };
    });
  };

  const handleReset = () => setFilters(defaultFilters);

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const ChipGroup = ({
    label,
    items,
    selected,
    filterKey,
  }: {
    label: string;
    items: { name: string; icon: string }[];
    selected: string[];
    filterKey: keyof Pick<FilterState, 'categories' | 'eventTypes' | 'cuisines'>;
  }) => (
    <View style={styles.group}>
      <Text style={styles.groupLabel}>{label}</Text>
      <View style={styles.chipRow}>
        {items.map((item) => {
          const active = selected.includes(item.name);
          return (
            <TouchableOpacity
              key={item.name}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => toggle(filterKey, item.name)}>
              <Text style={styles.chipIcon}>{item.icon}</Text>
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={22} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Filters</Text>
          <TouchableOpacity onPress={handleReset}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {/* Category */}
          <ChipGroup
            label="Venue Category"
            items={venueCategories}
            selected={filters.categories}
            filterKey="categories"
          />

          <View style={styles.divider} />

          {/* Event Type */}
          <ChipGroup
            label="Event Type"
            items={eventTypes}
            selected={filters.eventTypes}
            filterKey="eventTypes"
          />

          <View style={styles.divider} />

          {/* Cuisine */}
          <ChipGroup
            label="Cuisine Preference"
            items={cuisines}
            selected={filters.cuisines}
            filterKey="cuisines"
          />

          <View style={styles.divider} />

          {/* Price */}
          <View style={styles.group}>
            <Text style={styles.groupLabel}>Max Price (per event)</Text>
            <View style={styles.inputRow}>
              <Text style={styles.inputPrefix}>$</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 3000"
                keyboardType="numeric"
                value={filters.maxPrice}
                onChangeText={(v) => setFilters((p) => ({ ...p, maxPrice: v }))}
              />
            </View>
          </View>

          <View style={styles.divider} />

          {/* Capacity */}
          <View style={styles.group}>
            <Text style={styles.groupLabel}>Minimum Capacity (guests)</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="e.g. 200"
                keyboardType="numeric"
                value={filters.minCapacity}
                onChangeText={(v) => setFilters((p) => ({ ...p, minCapacity: v }))}
              />
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
            <Text style={styles.applyText}>Show Results</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#EBEBEB',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2F2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontFamily: 'mon-b', fontSize: 18, color: '#1A1A1A' },
  resetText: { fontFamily: 'mon-sb', fontSize: 14, color: Colors.primary },
  body: { paddingVertical: 20, paddingHorizontal: 20 },
  group: { marginBottom: 8 },
  groupLabel: { fontFamily: 'mon-sb', fontSize: 16, color: '#1A1A1A', marginBottom: 12 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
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
  chipIcon: { fontSize: 16 },
  chipLabel: { fontFamily: 'mon-sb', fontSize: 13, color: '#555' },
  chipLabelActive: { color: Colors.primary },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#EBEBEB',
    marginVertical: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#DCDCDC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 6,
  },
  inputPrefix: { fontFamily: 'mon-sb', fontSize: 16, color: '#555' },
  input: { flex: 1, fontFamily: 'mon', fontSize: 16, color: '#1A1A1A' },
  footer: {
    padding: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#EBEBEB',
  },
  applyBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  applyText: { fontFamily: 'mon-b', fontSize: 16, color: '#fff' },
});

export default FilterModal;
