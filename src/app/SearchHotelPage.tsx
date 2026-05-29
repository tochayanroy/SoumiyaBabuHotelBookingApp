import { useState } from 'react';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import {
  Ionicons
} from '@expo/vector-icons';

const hotels = [
  {
    id: 1,
    name: 'Grand Luxury Resort',
    location: 'Santorini, Greece',
    price: '$450',
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
  },

  {
    id: 2,
    name: 'Ocean Paradise Hotel',
    location: 'Maldives',
    price: '$520',
    rating: '4.8',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
  },

  {
    id: 3,
    name: 'Royal Palm Suites',
    location: 'Dubai, UAE',
    price: '$390',
    rating: '4.7',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
  },
];

export default function SearchHotelsScreen() {
  const [selectedFilter, setSelectedFilter] =
    useState('Luxury');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons
              name="arrow-back"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Search Hotels
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons
              name="options-outline"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={22}
            color="#777"
          />

          <TextInput
            placeholder="Search destination..."
            placeholderTextColor="#777"
            style={styles.input}
          />

          <TouchableOpacity>
            <Ionicons
              name="mic-outline"
              size={22}
              color="#D4AF37"
            />
          </TouchableOpacity>
        </View>

        {/* FILTERS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
          }}
        >
          {[
            'Luxury',
            'Popular',
            'Beach',
            'Resort',
            'Villa',
          ].map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.filterBtn,
                selectedFilter === item &&
                  styles.activeFilter,
              ]}
              onPress={() =>
                setSelectedFilter(item)
              }
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === item &&
                    styles.activeFilterText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* DATE & GUESTS */}
        <View style={styles.infoRow}>
          <TouchableOpacity
            style={styles.infoCard}
          >
            <Text style={styles.cardLabel}>
              Check In
            </Text>

            <Text style={styles.cardValue}>
              12 May
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.infoCard}
          >
            <Text style={styles.cardLabel}>
              Guests
            </Text>

            <Text style={styles.cardValue}>
              2 Adults
            </Text>
          </TouchableOpacity>
        </View>

        {/* HOTELS */}
        <Text style={styles.sectionTitle}>
          Recommended Hotels
        </Text>

        {hotels.map((hotel) => (
          <TouchableOpacity
            key={hotel.id}
            activeOpacity={0.9}
            style={styles.hotelWrapper}
          >
            <ImageBackground
              source={{ uri: hotel.image }}
              style={styles.hotelCard}
              imageStyle={{
                borderRadius: 30,
              }}
            >
              <LinearGradient
                colors={[
                  'rgba(0,0,0,0.1)',
                  'rgba(0,0,0,0.9)',
                ]}
                style={styles.overlay}
              >
                {/* TOP */}
                <View style={styles.cardTop}>
                  <View style={styles.ratingBox}>
                    <Ionicons
                      name="star"
                      size={13}
                      color="#FFD700"
                    />

                    <Text
                      style={styles.ratingText}
                    >
                      {hotel.rating}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.heartBtn}
                  >
                    <Ionicons
                      name="heart-outline"
                      size={20}
                      color="#fff"
                    />
                  </TouchableOpacity>
                </View>

                {/* BOTTOM */}
                <View>
                  <Text style={styles.hotelName}>
                    {hotel.name}
                  </Text>

                  <View
                    style={styles.locationRow}
                  >
                    <Ionicons
                      name="location-outline"
                      size={16}
                      color="#DDD"
                    />

                    <Text
                      style={
                        styles.locationText
                      }
                    >
                      {hotel.location}
                    </Text>
                  </View>

                  <View style={styles.bottomRow}>
                    <View>
                      <Text
                        style={
                          styles.priceLabel
                        }
                      >
                        Price
                      </Text>

                      <Text
                        style={styles.price}
                      >
                        {hotel.price}
                        <Text
                          style={
                            styles.nightText
                          }
                        >
                          /night
                        </Text>
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.bookBtn}
                    >
                      <Text
                        style={
                          styles.bookBtnText
                        }
                      >
                        Book Now
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </LinearGradient>
            </ImageBackground>
          </TouchableOpacity>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B10',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
  },

  iconBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  searchContainer: {
    marginHorizontal: 20,
    marginTop: 28,
    backgroundColor: '#151821',
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    height: 64,
  },

  input: {
    flex: 1,
    color: '#fff',
    marginLeft: 12,
    fontSize: 15,
  },

  filterBtn: {
    backgroundColor: '#151821',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 14,
    marginTop: 24,
  },

  activeFilter: {
    backgroundColor: '#D4AF37',
  },

  filterText: {
    color: '#AAA',
    fontWeight: '600',
  },

  activeFilterText: {
    color: '#111',
    fontWeight: '700',
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 28,
  },

  infoCard: {
    width: '48%',
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 22,
  },

  cardLabel: {
    color: '#777',
    fontSize: 13,
  },

  cardValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 10,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 20,
    paddingHorizontal: 20,
  },

  hotelWrapper: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },

  hotelCard: {
    height: 320,
    justifyContent: 'flex-end',
  },

  overlay: {
    flex: 1,
    borderRadius: 30,
    justifyContent: 'space-between',
    padding: 22,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
  },

  ratingText: {
    color: '#fff',
    marginLeft: 5,
    fontWeight: '700',
  },

  heartBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  hotelName: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  locationText: {
    color: '#DDD',
    marginLeft: 6,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
  },

  priceLabel: {
    color: '#AAA',
    fontSize: 13,
  },

  price: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 6,
  },

  nightText: {
    color: '#AAA',
    fontSize: 15,
  },

  bookBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
  },

  bookBtnText: {
    color: '#111',
    fontWeight: '700',
  },
});