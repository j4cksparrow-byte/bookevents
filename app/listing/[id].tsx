import { useLocalSearchParams, useNavigation } from 'expo-router';
import React, { useLayoutEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity, Share, ScrollView } from 'react-native';
import { mockVenues, mockFoodPackages, FoodPackage } from '@/assets/data/venues';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import Animated, {
  SlideInDown,
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollViewOffset,
} from 'react-native-reanimated';
import { defaultStyles } from '@/constants/Styles';
import DatePicker from 'react-native-modern-datepicker';

const { width } = Dimensions.get('window');
const IMG_HEIGHT = 300;

const DetailsPage = () => {
  const { id } = useLocalSearchParams();
  const listing = mockVenues.find((item) => item.id === id);
  const navigation = useNavigation();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedFood, setSelectedFood] = useState<FoodPackage | null>(null);

  const shareListing = async () => {
    try {
      await Share.share({
        title: listing?.name,
        url: listing?.xl_picture_url,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: '',
      headerTransparent: true,

      headerBackground: () => (
        <Animated.View style={[headerAnimatedStyle, styles.header]}></Animated.View>
      ),
      headerRight: () => (
        <View style={styles.bar}>
          <TouchableOpacity style={styles.roundButton} onPress={shareListing}>
            <Ionicons name="share-outline" size={22} color={'#000'} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.roundButton}>
            <Ionicons name="heart-outline" size={22} color={'#000'} />
          </TouchableOpacity>
        </View>
      ),
      headerLeft: () => (
        <TouchableOpacity style={styles.roundButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={'#000'} />
        </TouchableOpacity>
      ),
    });
  }, []);

  const scrollOffset = useScrollViewOffset(scrollRef);

  const imageAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [-IMG_HEIGHT, 0, IMG_HEIGHT, IMG_HEIGHT],
            [-IMG_HEIGHT / 2, 0, IMG_HEIGHT * 0.75]
          ),
        },
        {
          scale: interpolate(scrollOffset.value, [-IMG_HEIGHT, 0, IMG_HEIGHT], [2, 1, 1]),
        },
      ],
    };
  });

  const headerAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollOffset.value, [0, IMG_HEIGHT / 1.5], [0, 1]),
    };
  }, []);

  if (!listing) return null;

  const calculateTotal = () => {
     let base = listing.price;
     if (selectedFood) {
         base += selectedFood.price_per_person * 50; // assumed 50 minimum guests for food packages
     }
     return base;
  }

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        ref={scrollRef}
        scrollEventThrottle={16}>
        <Animated.Image
          source={{ uri: listing.xl_picture_url }}
          style={[styles.image, imageAnimatedStyle]}
          resizeMode="cover"
        />

        <View style={styles.infoContainer}>
          <Text style={styles.name}>{listing.name}</Text>
          <Text style={styles.location}>
            {listing.category}
          </Text>
          <Text style={styles.rooms}>
            Up to {listing.capacity} guests
          </Text>
          <View style={{ flexDirection: 'row', gap: 4 }}>
            <Ionicons name="star" size={16} />
            <Text style={styles.ratings}>
              {(listing.review_scores_rating / 20).toFixed(1)} ratings
            </Text>
          </View>
          
          <View style={styles.divider} />
          <Text style={styles.description}>{listing.description}</Text>
          
          <View style={styles.divider} />
          <Text style={styles.sectionHeader}>Select Event Date</Text>
          <View style={styles.pickerContainer}>
            <DatePicker 
               options={{
                 backgroundColor: '#fff',
                 textHeaderColor: Colors.primary,
                 textDefaultColor: '#000',
                 selectedTextColor: '#fff',
                 mainColor: Colors.primary,
                 textSecondaryColor: Colors.grey,
                 borderColor: 'rgba(122, 146, 165, 0.1)',
               }}
               current="2026-04-20"
               selected={selectedDate}
               mode="calendar"
               minimumDate="2026-04-18"
               onSelectedChange={(date: string) => setSelectedDate(date)}
            />
          </View>

          <View style={styles.divider} />
          <Text style={styles.sectionHeader}>Add a Food Package</Text>
          <Text style={styles.rooms}>Optional catering for 50 guests minimum.</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }}>
            {mockFoodPackages.map((pkg) => (
              <TouchableOpacity 
                key={pkg.id} 
                style={[
                  styles.foodCard, 
                  selectedFood?.id === pkg.id && styles.foodCardSelected
                ]}
                onPress={() => setSelectedFood(selectedFood?.id === pkg.id ? null : pkg)}
              >
                <Image source={{ uri: pkg.image_url }} style={styles.foodImage} />
                <View style={{ padding: 12 }}>
                   <Text style={styles.foodName}>{pkg.name}</Text>
                   <Text style={styles.foodPrice}>${pkg.price_per_person} / guest</Text>
                </View>
                {selectedFood?.id === pkg.id && (
                  <View style={styles.checkBadge}>
                    <Ionicons name="checkmark" size={16} color="#fff" />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>

        </View>
      </Animated.ScrollView>

      <Animated.View style={defaultStyles.footer} entering={SlideInDown.delay(200)}>
        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ height: '100%', justifyContent: 'center' }}>
            <Text style={styles.footerPrice}>${calculateTotal().toLocaleString()}</Text>
            <Text style={{ fontFamily: 'mon' }}>
              {selectedFood ? 'Venue + Food (50)' : 'Base Venue '}
            </Text>
          </View>

          <TouchableOpacity style={[defaultStyles.btn, { paddingRight: 20, paddingLeft: 20 }]} onPress={() => {}}>
            <Text style={defaultStyles.btnText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  image: {
    height: IMG_HEIGHT,
    width: width,
  },
  infoContainer: {
    padding: 24,
    backgroundColor: '#fff',
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    fontFamily: 'mon-sb',
  },
  location: {
    fontSize: 18,
    marginTop: 10,
    fontFamily: 'mon-sb',
  },
  rooms: {
    fontSize: 16,
    color: Colors.grey,
    marginVertical: 4,
    fontFamily: 'mon',
  },
  ratings: {
    fontSize: 16,
    fontFamily: 'mon-sb',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.grey,
    marginVertical: 16,
  },
  description: {
    fontSize: 16,
    marginTop: 10,
    fontFamily: 'mon',
  },
  footerPrice: {
    fontSize: 18,
    fontFamily: 'mon-sb',
  },
  roundButton: {
    width: 40,
    height: 40,
    borderRadius: 50,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    color: Colors.primary,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  header: {
    backgroundColor: '#fff',
    height: 100,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.grey,
  },
  sectionHeader: {
    fontSize: 20,
    fontFamily: 'mon-b',
    marginTop: 10,
  },
  pickerContainer: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: Colors.grey,
    borderRadius: 16,
    overflow: 'hidden',
  },
  foodCard: {
    width: 220,
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#fff',
    paddingBottom: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    position: 'relative'
  },
  foodCardSelected: {
    borderColor: Colors.primary,
    borderWidth: 2,
    backgroundColor: '#FFF0F2',
  },
  foodImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  foodName: {
    fontFamily: 'mon-sb',
    fontSize: 16,
    marginBottom: 4,
  },
  foodPrice: {
    fontFamily: 'mon',
    color: Colors.grey,
  },
  checkBadge: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  }
});

export default DetailsPage;
