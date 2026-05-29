import {
  Dimensions,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const gallery = [
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop',
];

const facilities = [
  {
    icon: 'wifi',
    title: 'WiFi',
  },
  {
    icon: 'pool',
    title: 'Pool',
  },
  {
    icon: 'silverware-fork-knife',
    title: 'Food',
  },
  {
    icon: 'car',
    title: 'Parking',
  },
];

export default function HotelDetails() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HERO IMAGE */}
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
          }}
          style={styles.heroImage}
        >
          <LinearGradient
            colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.9)']}
            style={styles.overlay}
          >
            {/* TOP BAR */}
            <View style={styles.topBar}>
              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons
                  name="arrow-back"
                  size={24}
                  color="#fff"
                />
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons
                  name="heart-outline"
                  size={24}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>

            {/* HOTEL INFO */}
            <View>
              <View style={styles.ratingBox}>
                <Ionicons
                  name="star"
                  size={14}
                  color="#FFD700"
                />

                <Text style={styles.ratingText}>
                  4.9
                </Text>
              </View>

              <Text style={styles.hotelName}>
                Grand Luxury Resort
              </Text>

              <View style={styles.locationRow}>
                <Ionicons
                  name="location-outline"
                  size={18}
                  color="#DDD"
                />

                <Text style={styles.locationText}>
                  Santorini, Greece
                </Text>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>

        {/* CONTENT */}
        <View style={styles.content}>
          {/* PRICE */}
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.priceLabel}>
                Price
              </Text>

              <Text style={styles.price}>
                $450
                <Text style={styles.night}>
                  /night
                </Text>
              </Text>
            </View>

            <TouchableOpacity style={styles.bookBtn}>
              <Text style={styles.bookBtnText}>
                Reserve Now
              </Text>
            </TouchableOpacity>
          </View>

          {/* ABOUT */}
          <Text style={styles.sectionTitle}>
            About Hotel
          </Text>

          <Text style={styles.description}>
            Experience luxury and comfort in the
            heart of Santorini. Enjoy breathtaking
            sea views, infinity pool, premium
            dining, elegant rooms, and unforgettable
            hospitality.
          </Text>

          {/* FACILITIES */}
          <Text style={styles.sectionTitle}>
            Facilities
          </Text>

          <View style={styles.facilityContainer}>
            {facilities.map((item, index) => (
              <View
                key={index}
                style={styles.facilityCard}
              >
                <MaterialCommunityIcons
                  name={item.icon as any}
                  size={26}
                  color="#D4AF37"
                />

                <Text style={styles.facilityText}>
                  {item.title}
                </Text>
              </View>
            ))}
          </View>

          {/* GALLERY */}
          <View style={styles.galleryHeader}>
            <Text style={styles.sectionTitle}>
              Gallery
            </Text>

            <Text style={styles.seeAll}>
              See All
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {gallery.map((img, index) => (
              <Image
                key={index}
                source={{ uri: img }}
                style={styles.galleryImage}
              />
            ))}
          </ScrollView>

          {/* REVIEW CARD */}
          <LinearGradient
            colors={['#D4AF37', '#B8860B']}
            style={styles.reviewCard}
          >
            <View>
              <Text style={styles.reviewTitle}>
                Excellent Experience
              </Text>

              <Text style={styles.reviewText}>
                “One of the best luxury stays I’ve
                ever experienced.”
              </Text>

              <View style={styles.userRow}>
                <Ionicons
                  name="person-circle"
                  size={34}
                  color="#fff"
                />

                <Text style={styles.userName}>
                  Alex Johnson
                </Text>
              </View>
            </View>

            <FontAwesome5
              name="quote-right"
              size={30}
              color="#fff"
            />
          </LinearGradient>

          <View style={{ height: 120 }} />
        </View>
      </ScrollView>

      {/* BOTTOM BAR */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomPriceLabel}>
            Total Price
          </Text>

          <Text style={styles.bottomPrice}>
            $450/night
          </Text>
        </View>

        <TouchableOpacity style={styles.bottomBookBtn}>
          <Text style={styles.bottomBookText}>
            Book Now
          </Text>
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

  heroImage: {
    height: 420,
  },

  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 30,
  },

  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  iconBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  ratingBox: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 14,
  },

  ratingText: {
    color: '#fff',
    marginLeft: 5,
    fontWeight: '700',
  },

  hotelName: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '800',
    marginTop: 16,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  locationText: {
    color: '#DDD',
    marginLeft: 6,
    fontSize: 15,
  },

  content: {
    marginTop: -26,
    backgroundColor: '#090B10',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 22,
    paddingTop: 28,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  priceLabel: {
    color: '#777',
    fontSize: 14,
  },

  price: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 6,
  },

  night: {
    fontSize: 16,
    color: '#AAA',
  },

  bookBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 18,
  },

  bookBtnText: {
    color: '#111',
    fontWeight: '700',
    fontSize: 15,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 32,
    marginBottom: 16,
  },

  description: {
    color: '#AAA',
    lineHeight: 26,
    fontSize: 15,
  },

  facilityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  facilityCard: {
    width: 78,
    height: 92,
    backgroundColor: '#151821',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },

  facilityText: {
    color: '#fff',
    marginTop: 10,
    fontWeight: '600',
    fontSize: 12,
    textAlign: 'center',
  },

  galleryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  seeAll: {
    color: '#D4AF37',
    fontWeight: '600',
    marginTop: 18,
  },

  galleryImage: {
    width: 180,
    height: 140,
    borderRadius: 24,
    marginRight: 16,
  },

  reviewCard: {
    marginTop: 34,
    borderRadius: 30,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  reviewTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },

  reviewText: {
    color: '#FFF8E1',
    marginTop: 12,
    lineHeight: 24,
    width: width * 0.6,
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  userName: {
    color: '#fff',
    marginLeft: 10,
    fontWeight: '600',
  },

  bottomBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 18,
    backgroundColor: '#151821',
    borderRadius: 28,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bottomPriceLabel: {
    color: '#777',
    fontSize: 13,
  },

  bottomPrice: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 4,
  },

  bottomBookBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 18,
  },

  bottomBookText: {
    color: '#111',
    fontWeight: '700',
    fontSize: 15,
  },
});