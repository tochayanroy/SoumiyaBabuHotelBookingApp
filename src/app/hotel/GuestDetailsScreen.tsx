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

export default function GuestDetailsScreen() {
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
            Guest Details
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="more-vertical"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* PROFILE CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.profileCard}
        >
          <Image
            source={{
              uri: 'https://randomuser.me/api/portraits/men/32.jpg',
            }}
            style={styles.avatar}
          />

          <Text style={styles.guestName}>
            Michael Anderson
          </Text>

          <Text style={styles.guestEmail}>
            michael.anderson@email.com
          </Text>

          <View style={styles.vipBadge}>
            <Ionicons
              name="star"
              size={16}
              color="#111"
            />

            <Text style={styles.vipText}>
              VIP Guest
            </Text>
          </View>

          {/* QUICK ACTIONS */}
          <View style={styles.quickRow}>
            <TouchableOpacity
              style={styles.quickBtn}
            >
              <Ionicons
                name="call-outline"
                size={22}
                color="#111"
              />

              <Text style={styles.quickText}>
                Call
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickBtn}
            >
              <Ionicons
                name="chatbubble-outline"
                size={22}
                color="#111"
              />

              <Text style={styles.quickText}>
                Message
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickBtn}
            >
              <Ionicons
                name="mail-outline"
                size={22}
                color="#111"
              />

              <Text style={styles.quickText}>
                Email
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* BOOKING INFO */}
        <Text style={styles.sectionTitle}>
          Booking Information
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.infoCard}
        >
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons
                name="bed-outline"
                size={24}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.infoLabel}>
                Room Details
              </Text>

              <Text style={styles.infoValue}>
                Room 504 • Deluxe Suite
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons
                name="calendar-outline"
                size={24}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.infoLabel}>
                Stay Duration
              </Text>

              <Text style={styles.infoValue}>
                12 Jun - 18 Jun 2026
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons
                name="cash-outline"
                size={24}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.infoLabel}>
                Payment
              </Text>

              <Text style={styles.infoValue}>
                Paid • $1,320
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* PERSONAL INFO */}
        <Text style={styles.sectionTitle}>
          Personal Information
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.infoCard}
        >
          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons
                name="call-outline"
                size={22}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.infoLabel}>
                Phone Number
              </Text>

              <Text style={styles.infoValue}>
                +91 9876543210
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons
                name="location-outline"
                size={22}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.infoLabel}>
                Address
              </Text>

              <Text style={styles.infoValue}>
                Mumbai, Maharashtra, India
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons
                name="card-outline"
                size={22}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.infoLabel}>
                ID Verification
              </Text>

              <Text style={styles.infoValue}>
                Passport Verified
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* PREFERENCES */}
        <Text style={styles.sectionTitle}>
          Guest Preferences
        </Text>

        <View style={styles.preferenceRow}>
          <View style={styles.preferenceCard}>
            <Ionicons
              name="restaurant-outline"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.preferenceText}>
              Vegetarian Meals
            </Text>
          </View>

          <View style={styles.preferenceCard}>
            <Ionicons
              name="wifi-outline"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.preferenceText}>
              High-Speed WiFi
            </Text>
          </View>
        </View>

        <View style={styles.preferenceRow}>
          <View style={styles.preferenceCard}>
            <MaterialCommunityIcons
              name="silverware-fork-knife"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.preferenceText}>
              Fine Dining
            </Text>
          </View>

          <View style={styles.preferenceCard}>
            <Ionicons
              name="snow-outline"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.preferenceText}>
              AC Room
            </Text>
          </View>
        </View>

        {/* ACTIVITY */}
        <Text style={styles.sectionTitle}>
          Guest Activity
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.activityCard}
        >
          <View style={styles.activityRow}>
            <View style={styles.activityDot} />

            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>
                Checked In
              </Text>

              <Text style={styles.activityTime}>
                12 Jun 2026 • 02:14 PM
              </Text>
            </View>
          </View>

          <View style={styles.activityDivider} />

          <View style={styles.activityRow}>
            <View style={styles.activityDot} />

            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>
                Room Service Ordered
              </Text>

              <Text style={styles.activityTime}>
                13 Jun 2026 • 09:40 PM
              </Text>
            </View>
          </View>

          <View style={styles.activityDivider} />

          <View style={styles.activityRow}>
            <View style={styles.activityDot} />

            <View style={{ flex: 1 }}>
              <Text style={styles.activityTitle}>
                Spa Booking Confirmed
              </Text>

              <Text style={styles.activityTime}>
                14 Jun 2026 • 11:20 AM
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* STATS */}
        <Text style={styles.sectionTitle}>
          Guest Statistics
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statsCard}>
            <FontAwesome5
              name="hotel"
              size={24}
              color="#D4AF37"
            />

            <Text style={styles.statsValue}>
              18
            </Text>

            <Text style={styles.statsLabel}>
              Total Stays
            </Text>
          </View>

          <View style={styles.statsCard}>
            <Ionicons
              name="star-outline"
              size={26}
              color="#D4AF37"
            />

            <Text style={styles.statsValue}>
              4.9
            </Text>

            <Text style={styles.statsLabel}>
              Rating
            </Text>
          </View>

          <View style={styles.statsCard}>
            <Ionicons
              name="cash-outline"
              size={26}
              color="#D4AF37"
            />

            <Text style={styles.statsValue}>
              $8.2K
            </Text>

            <Text style={styles.statsLabel}>
              Spending
            </Text>
          </View>
        </View>

        {/* BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.secondaryBtn}
          >
            <Text style={styles.secondaryText}>
              Block Guest
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
          >
            <LinearGradient
              colors={['#D4AF37', '#B8860B']}
              style={styles.primaryGradient}
            >
              <Text style={styles.primaryText}>
                Edit Guest
              </Text>
            </LinearGradient>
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
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 18,
  },

  iconBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  profileCard: {
    marginTop: 30,
    borderRadius: 34,
    padding: 30,
    alignItems: 'center',
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: '#fff',
  },

  guestName: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 20,
  },

  guestEmail: {
    color: '#FFF7DA',
    marginTop: 8,
    fontSize: 15,
  },

  vipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 18,
    marginTop: 20,
  },

  vipText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
  },

  quickRow: {
    flexDirection: 'row',
    marginTop: 28,
  },

  quickBtn: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor:
      'rgba(255,255,255,0.22)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },

  quickText: {
    color: '#111',
    fontWeight: '700',
    marginTop: 8,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 36,
    marginBottom: 18,
  },

  infoCard: {
    borderRadius: 30,
    padding: 22,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },

  infoIcon: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },

  infoLabel: {
    color: '#888',
    fontSize: 14,
    marginBottom: 6,
  },

  infoValue: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor:
      'rgba(255,255,255,0.08)',
    marginVertical: 16,
  },

  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  preferenceCard: {
    width: width * 0.42,
    backgroundColor: '#151821',
    borderRadius: 28,
    paddingVertical: 28,
    alignItems: 'center',
  },

  preferenceText: {
    color: '#fff',
    textAlign: 'center',
    marginTop: 16,
    fontWeight: '600',
    paddingHorizontal: 10,
  },

  activityCard: {
    borderRadius: 30,
    padding: 24,
  },

  activityRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  activityDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#D4AF37',
    marginTop: 6,
    marginRight: 16,
  },

  activityTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  activityTime: {
    color: '#777',
    marginTop: 6,
  },

  activityDivider: {
    width: 1,
    height: 42,
    backgroundColor:
      'rgba(212,175,55,0.25)',
    marginLeft: 6,
    marginVertical: 10,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  statsCard: {
    width: width * 0.27,
    backgroundColor: '#151821',
    borderRadius: 28,
    paddingVertical: 26,
    alignItems: 'center',
  },

  statsValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 14,
  },

  statsLabel: {
    color: '#777',
    marginTop: 8,
    fontSize: 13,
    textAlign: 'center',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
  },

  secondaryBtn: {
    width: '30%',
    height: 68,
    borderRadius: 22,
    backgroundColor:
      'rgba(255,92,92,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  secondaryText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  primaryBtn: {
    width: '66%',
    borderRadius: 22,
    overflow: 'hidden',
  },

  primaryGradient: {
    height: 68,
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryText: {
    color: '#111',
    fontSize: 17,
    fontWeight: '800',
  },
});