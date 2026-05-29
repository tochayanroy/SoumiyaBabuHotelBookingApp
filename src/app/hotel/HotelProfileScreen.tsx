import {
  Dimensions,
  Image,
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
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function HotelProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* COVER IMAGE */}
        <View style={styles.coverContainer}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200',
            }}
            style={styles.coverImage}
          />

          <LinearGradient
            colors={[
              'transparent',
              'rgba(9,11,16,0.95)',
            ]}
            style={styles.overlay}
          />

          {/* TOP HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.iconBtn}
            >
              <Ionicons
                name="arrow-back"
                size={24}
                color="#fff"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconBtn}
            >
              <Feather
                name="edit"
                size={22}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* PROFILE SECTION */}
        <View style={styles.profileSection}>
          <View style={styles.logoWrapper}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=300',
              }}
              style={styles.logo}
            />
          </View>

          <View style={styles.verifiedBadge}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color="#00D26A"
            />

            <Text style={styles.verifiedText}>
              Verified Hotel
            </Text>
          </View>

          <Text style={styles.hotelName}>
            Grand Palace Hotel
          </Text>

          <Text style={styles.hotelLocation}>
            Kolkata, West Bengal, India
          </Text>

          {/* RATING */}
          <View style={styles.ratingRow}>
            <Ionicons
              name="star"
              size={18}
              color="#D4AF37"
            />

            <Text style={styles.ratingText}>
              4.9 Rating
            </Text>

            <View style={styles.dot} />

            <Text style={styles.reviewText}>
              2,480 Reviews
            </Text>
          </View>
        </View>

        {/* STATS */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              124
            </Text>

            <Text style={styles.statLabel}>
              Rooms
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              86%
            </Text>

            <Text style={styles.statLabel}>
              Occupancy
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              $48K
            </Text>

            <Text style={styles.statLabel}>
              Revenue
            </Text>
          </View>
        </View>

        {/* ABOUT */}
        <Text style={styles.sectionTitle}>
          About Hotel
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.aboutCard}
        >
          <Text style={styles.aboutText}>
            Grand Palace Hotel is a luxury
            hotel offering premium suites,
            rooftop dining, spa facilities,
            conference halls, and world-class
            hospitality services for guests
            from around the world.
          </Text>
        </LinearGradient>

        {/* FACILITIES */}
        <Text style={styles.sectionTitle}>
          Facilities
        </Text>

        <View style={styles.facilitiesGrid}>
          <View style={styles.facilityCard}>
            <Ionicons
              name="wifi-outline"
              size={24}
              color="#D4AF37"
            />

            <Text style={styles.facilityText}>
              Free WiFi
            </Text>
          </View>

          <View style={styles.facilityCard}>
            <Ionicons
              name="restaurant-outline"
              size={24}
              color="#D4AF37"
            />

            <Text style={styles.facilityText}>
              Restaurant
            </Text>
          </View>

          <View style={styles.facilityCard}>
            <MaterialCommunityIcons
              name="pool"
              size={24}
              color="#D4AF37"
            />

            <Text style={styles.facilityText}>
              Pool
            </Text>
          </View>

          <View style={styles.facilityCard}>
            <FontAwesome5
              name="spa"
              size={22}
              color="#D4AF37"
            />

            <Text style={styles.facilityText}>
              Spa
            </Text>
          </View>

          <View style={styles.facilityCard}>
            <Ionicons
              name="car-outline"
              size={24}
              color="#D4AF37"
            />

            <Text style={styles.facilityText}>
              Parking
            </Text>
          </View>

          <View style={styles.facilityCard}>
            <Ionicons
              name="fitness-outline"
              size={24}
              color="#D4AF37"
            />

            <Text style={styles.facilityText}>
              Gym
            </Text>
          </View>
        </View>

        {/* CONTACT INFO */}
        <Text style={styles.sectionTitle}>
          Contact Information
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.contactCard}
        >
          <View style={styles.contactItem}>
            <Ionicons
              name="call-outline"
              size={22}
              color="#D4AF37"
            />

            <Text style={styles.contactText}>
              +91 98765 43210
            </Text>
          </View>

          <View style={styles.contactItem}>
            <Ionicons
              name="mail-outline"
              size={22}
              color="#D4AF37"
            />

            <Text style={styles.contactText}>
              hotel@email.com
            </Text>
          </View>

          <View style={styles.contactItem}>
            <Ionicons
              name="location-outline"
              size={22}
              color="#D4AF37"
            />

            <Text style={styles.contactText}>
              Park Street, Kolkata
            </Text>
          </View>
        </LinearGradient>

        {/* MANAGEMENT */}
        <Text style={styles.sectionTitle}>
          Hotel Management
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.managementCard}
        >
          <View style={styles.managerRow}>
            <Image
              source={{
                uri: 'https://randomuser.me/api/portraits/men/44.jpg',
              }}
              style={styles.managerImage}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.managerName}>
                Daniel Morrison
              </Text>

              <Text style={styles.managerRole}>
                General Manager
              </Text>
            </View>

            <TouchableOpacity
              style={styles.messageBtn}
            >
              <Ionicons
                name="chatbubble-outline"
                size={20}
                color="#111"
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ACTION BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.secondaryBtn}
          >
            <Text style={styles.secondaryText}>
              Edit Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
          >
            <Text style={styles.primaryText}>
              Save Changes
            </Text>
          </TouchableOpacity>
        </View>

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

  coverContainer: {
    height: 320,
    position: 'relative',
  },

  coverImage: {
    width: '100%',
    height: '100%',
  },

  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 140,
  },

  header: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  iconBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor:
      'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileSection: {
    alignItems: 'center',
    marginTop: -70,
    paddingHorizontal: 20,
  },

  logoWrapper: {
    borderWidth: 4,
    borderColor: '#090B10',
    borderRadius: 36,
  },

  logo: {
    width: 130,
    height: 130,
    borderRadius: 32,
  },

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(0,210,106,0.12)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    marginTop: 18,
  },

  verifiedText: {
    color: '#00D26A',
    fontWeight: '700',
    marginLeft: 8,
  },

  hotelName: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 18,
  },

  hotelLocation: {
    color: '#888',
    fontSize: 15,
    marginTop: 8,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },

  ratingText: {
    color: '#fff',
    marginLeft: 6,
    fontWeight: '700',
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#555',
    marginHorizontal: 10,
  },

  reviewText: {
    color: '#777',
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 34,
  },

  statCard: {
    width: width * 0.28,
    backgroundColor: '#151821',
    borderRadius: 26,
    paddingVertical: 24,
    alignItems: 'center',
  },

  statValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },

  statLabel: {
    color: '#777',
    marginTop: 8,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 36,
    marginBottom: 18,
    paddingHorizontal: 20,
  },

  aboutCard: {
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 24,
  },

  aboutText: {
    color: '#DDD',
    lineHeight: 24,
    fontSize: 15,
  },

  facilitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },

  facilityCard: {
    width: '31%',
    backgroundColor: '#151821',
    borderRadius: 24,
    paddingVertical: 24,
    alignItems: 'center',
    marginBottom: 16,
  },

  facilityText: {
    color: '#fff',
    marginTop: 12,
    fontSize: 13,
    fontWeight: '600',
  },

  contactCard: {
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 24,
  },

  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  contactText: {
    color: '#fff',
    marginLeft: 16,
    fontSize: 15,
  },

  managementCard: {
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 22,
  },

  managerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  managerImage: {
    width: 70,
    height: 70,
    borderRadius: 24,
    marginRight: 16,
  },

  managerName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  managerRole: {
    color: '#777',
    marginTop: 6,
  },

  messageBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 34,
  },

  secondaryBtn: {
    width: '47%',
    height: 60,
    borderRadius: 20,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
  },

  secondaryText: {
    color: '#AAA',
    fontWeight: '700',
    fontSize: 15,
  },

  primaryBtn: {
    width: '47%',
    height: 60,
    borderRadius: 20,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryText: {
    color: '#111',
    fontWeight: '800',
    fontSize: 15,
  },
});