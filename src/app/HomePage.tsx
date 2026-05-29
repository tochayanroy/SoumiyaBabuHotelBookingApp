import {
  Dimensions,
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
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const hotels = [
  {
    id: 1,
    name: 'Grand Luxury Resort',
    location: 'Santorini, Greece',
    rating: '4.9',
    price: '$450/night',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Elite Ocean Palace',
    location: 'Maldives',
    rating: '4.8',
    price: '$390/night',
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop',
  },
];

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Good Evening</Text>
            <Text style={styles.username}>Soumya Roy</Text>
          </View>

          <TouchableOpacity style={styles.profileBtn}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* HERO SECTION */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
          }}
          style={styles.heroCard}
          imageStyle={{ borderRadius: 32 }}
        >
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.85)']}
            style={styles.gradient}
          >
            <Text style={styles.heroTitle}>
              Luxury Stay{'\n'}
              Made For You
            </Text>

            <Text style={styles.heroSubtitle}>
              Experience premium comfort & unforgettable destinations.
            </Text>

            <TouchableOpacity style={styles.heroButton}>
              <Text style={styles.heroButtonText}>
                Book Your Stay
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </ImageBackground>

        {/* SEARCH */}
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={22} color="#AAA" />

          <TextInput
            placeholder="Search destination, hotel..."
            placeholderTextColor="#888"
            style={styles.input}
          />

          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons
              name="options-outline"
              size={20}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Popular Destinations
          </Text>

          <Text style={styles.seeAll}>See All</Text>
        </View>

        {/* HOTEL CARDS */}
        {hotels.map((hotel) => (
          <TouchableOpacity
            key={hotel.id}
            style={styles.hotelCard}
            activeOpacity={0.9}
          >
            <ImageBackground
              source={{ uri: hotel.image }}
              style={styles.hotelImage}
              imageStyle={{ borderRadius: 30 }}
            >
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.9)']}
                style={styles.hotelOverlay}
              >
                <View style={styles.ratingBadge}>
                  <Ionicons
                    name="star"
                    size={14}
                    color="#FFD700"
                  />

                  <Text style={styles.rating}>
                    {hotel.rating}
                  </Text>
                </View>

                <View>
                  <Text style={styles.hotelName}>
                    {hotel.name}
                  </Text>

                  <View style={styles.locationRow}>
                    <Ionicons
                      name="location-outline"
                      size={16}
                      color="#DDD"
                    />

                    <Text style={styles.locationText}>
                      {hotel.location}
                    </Text>
                  </View>

                  <View style={styles.bottomRow}>
                    <Text style={styles.price}>
                      {hotel.price}
                    </Text>

                    <TouchableOpacity style={styles.bookBtn}>
                      <Text style={styles.bookText}>
                        Reserve
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </LinearGradient>
            </ImageBackground>
          </TouchableOpacity>
        ))}

        {/* VIP CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.offerCard}
        >
          <View>
            <Text style={styles.offerTitle}>
              VIP Membership
            </Text>

            <Text style={styles.offerDesc}>
              Unlock exclusive luxury deals & free upgrades.
            </Text>
          </View>

          <MaterialCommunityIcons
            name="crown"
            size={48}
            color="#fff"
          />
        </LinearGradient>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons
            name="home"
            size={24}
            color="#D4AF37"
          />

          <Text style={styles.activeText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons
            name="heart-outline"
            size={24}
            color="#999"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.centerButton}>
          <Ionicons
            name="search"
            size={28}
            color="#fff"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons
            name="calendar-outline"
            size={24}
            color="#999"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons
            name="person-outline"
            size={24}
            color="#999"
          />
        </TouchableOpacity>
      </View>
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
    paddingHorizontal: 24,
    paddingTop: 20,
  },

  welcome: {
    color: '#888',
    fontSize: 14,
  },

  username: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
    marginTop: 6,
  },

  profileBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
  },

  heroCard: {
    height: 320,
    marginHorizontal: 20,
    marginTop: 28,
    borderRadius: 32,
    overflow: 'hidden',
  },

  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 28,
  },

  heroTitle: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 42,
  },

  heroSubtitle: {
    color: '#DDD',
    fontSize: 15,
    marginTop: 12,
    lineHeight: 24,
  },

  heroButton: {
    marginTop: 20,
    backgroundColor: '#D4AF37',
    alignSelf: 'flex-start',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
  },

  heroButtonText: {
    color: '#111',
    fontWeight: '700',
  },

  searchWrapper: {
    marginHorizontal: 20,
    marginTop: -28,
    backgroundColor: '#151821',
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },

  input: {
    flex: 1,
    color: '#fff',
    marginLeft: 12,
  },

  filterBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    marginTop: 34,
    marginBottom: 20,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  seeAll: {
    color: '#D4AF37',
    fontWeight: '600',
  },

  hotelCard: {
    marginBottom: 24,
  },

  hotelImage: {
    height: 260,
    marginHorizontal: 20,
    justifyContent: 'flex-end',
  },

  hotelOverlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 22,
  },

  ratingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.45)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },

  rating: {
    color: '#fff',
    marginLeft: 4,
    fontWeight: '700',
  },

  hotelName: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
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
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  bookBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },

  bookText: {
    color: '#111',
    fontWeight: '700',
  },

  offerCard: {
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  offerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },

  offerDesc: {
    color: '#FFF7D6',
    width: width * 0.55,
    marginTop: 10,
    lineHeight: 22,
  },

  bottomNav: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 18,
    backgroundColor: '#151821',
    borderRadius: 32,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 18,
  },

  navItem: {
    alignItems: 'center',
  },

  activeText: {
    color: '#D4AF37',
    fontSize: 12,
    marginTop: 4,
  },

  centerButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -46,
  },
});