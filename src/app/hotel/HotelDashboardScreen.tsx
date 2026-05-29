import {
  Dimensions,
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

export default function HotelDashboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>
              Welcome Back
            </Text>

            <Text style={styles.hotelName}>
              Grand Luxury Resort
            </Text>
          </View>

          <TouchableOpacity style={styles.profileBtn}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* REVENUE CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.revenueCard}
        >
          <View style={styles.revenueTop}>
            <View>
              <Text style={styles.revenueLabel}>
                Total Revenue
              </Text>

              <Text style={styles.revenueAmount}>
                $128,540
              </Text>
            </View>

            <View style={styles.growthBadge}>
              <Ionicons
                name="trending-up"
                size={16}
                color="#111"
              />

              <Text style={styles.growthText}>
                +18%
              </Text>
            </View>
          </View>

          <Text style={styles.revenueSubtext}>
            Compared to last month
          </Text>
        </LinearGradient>

        {/* STATS */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIconBox}>
              <Ionicons
                name="bed-outline"
                size={22}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.statNumber}>
              128
            </Text>

            <Text style={styles.statLabel}>
              Rooms
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIconBox}>
              <Ionicons
                name="people-outline"
                size={22}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.statNumber}>
              89
            </Text>

            <Text style={styles.statLabel}>
              Guests
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIconBox}>
              <MaterialCommunityIcons
                name="calendar-check-outline"
                size={22}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.statNumber}>
              46
            </Text>

            <Text style={styles.statLabel}>
              Bookings
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIconBox}>
              <Ionicons
                name="star-outline"
                size={22}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.statNumber}>
              4.9
            </Text>

            <Text style={styles.statLabel}>
              Rating
            </Text>
          </View>
        </View>

        {/* OCCUPANCY */}
        <Text style={styles.sectionTitle}>
          Occupancy Rate
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.occupancyCard}
        >
          <View style={styles.occupancyTop}>
            <Text style={styles.occupancyValue}>
              82%
            </Text>

            <View style={styles.occupiedBadge}>
              <Text style={styles.occupiedText}>
                High Occupancy
              </Text>
            </View>
          </View>

          <View style={styles.progressBarBg}>
            <View style={styles.progressBar} />
          </View>

          <View style={styles.progressBottom}>
            <Text style={styles.progressLabel}>
              105 Rooms Occupied
            </Text>

            <Text style={styles.progressLabel}>
              23 Available
            </Text>
          </View>
        </LinearGradient>

        {/* QUICK ACTIONS */}
        <Text style={styles.sectionTitle}>
          Quick Actions
        </Text>

        <View style={styles.quickActionRow}>
          <TouchableOpacity
            style={styles.quickActionCard}
          >
            <LinearGradient
              colors={['#1F2530', '#151821']}
              style={styles.quickActionGradient}
            >
              <Ionicons
                name="calendar-outline"
                size={24}
                color="#D4AF37"
              />

              <Text style={styles.quickActionText}>
                Bookings
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
          >
            <LinearGradient
              colors={['#1F2530', '#151821']}
              style={styles.quickActionGradient}
            >
              <Ionicons
                name="bed-outline"
                size={24}
                color="#D4AF37"
              />

              <Text style={styles.quickActionText}>
                Rooms
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
          >
            <LinearGradient
              colors={['#1F2530', '#151821']}
              style={styles.quickActionGradient}
            >
              <Ionicons
                name="people-outline"
                size={24}
                color="#D4AF37"
              />

              <Text style={styles.quickActionText}>
                Guests
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
          >
            <LinearGradient
              colors={['#1F2530', '#151821']}
              style={styles.quickActionGradient}
            >
              <MaterialCommunityIcons
                name="chart-line"
                size={24}
                color="#D4AF37"
              />

              <Text style={styles.quickActionText}>
                Analytics
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* RECENT BOOKINGS */}
        <Text style={styles.sectionTitle}>
          Recent Bookings
        </Text>

        <View style={styles.bookingCard}>
          <View style={styles.bookingLeft}>
            <View style={styles.avatar}>
              <FontAwesome5
                name="user"
                size={18}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.guestName}>
                Soumya Roy
              </Text>

              <Text style={styles.roomText}>
                Deluxe Suite • 4 Nights
              </Text>
            </View>
          </View>

          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              Confirmed
            </Text>
          </View>
        </View>

        <View style={styles.bookingCard}>
          <View style={styles.bookingLeft}>
            <View style={styles.avatar}>
              <FontAwesome5
                name="user"
                size={18}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.guestName}>
                Alex Johnson
              </Text>

              <Text style={styles.roomText}>
                Executive Room • 2 Nights
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.statusBadge,
              { backgroundColor: '#143D2B' },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: '#00D26A' },
              ]}
            >
              Checked In
            </Text>
          </View>
        </View>

        {/* PERFORMANCE */}
        <Text style={styles.sectionTitle}>
          Hotel Performance
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.performanceCard}
        >
          <View style={styles.performanceRow}>
            <Text style={styles.performanceLabel}>
              Average Rating
            </Text>

            <Text style={styles.performanceValue}>
              4.9 ★
            </Text>
          </View>

          <View style={styles.performanceRow}>
            <Text style={styles.performanceLabel}>
              Cancellation Rate
            </Text>

            <Text style={styles.performanceValue}>
              2.1%
            </Text>
          </View>

          <View style={styles.performanceRow}>
            <Text style={styles.performanceLabel}>
              Repeat Guests
            </Text>

            <Text style={styles.performanceValue}>
              64%
            </Text>
          </View>

          <View style={styles.performanceRow}>
            <Text style={styles.performanceLabel}>
              Monthly Growth
            </Text>

            <Text
              style={[
                styles.performanceValue,
                { color: '#00D26A' },
              ]}
            >
              +18%
            </Text>
          </View>
        </LinearGradient>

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
    paddingTop: 20,
  },

  welcomeText: {
    color: '#888',
    fontSize: 14,
  },

  hotelName: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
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

  revenueCard: {
    marginTop: 30,
    borderRadius: 32,
    padding: 28,
  },

  revenueTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  revenueLabel: {
    color: '#FFF7DA',
    fontSize: 15,
  },

  revenueAmount: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '800',
    marginTop: 10,
  },

  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  growthText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 5,
  },

  revenueSubtext: {
    color: '#FFF7DA',
    marginTop: 14,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },

  statCard: {
    width: '48%',
    backgroundColor: '#151821',
    borderRadius: 28,
    padding: 22,
  },

  statIconBox: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  statNumber: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 18,
  },

  statLabel: {
    color: '#888',
    marginTop: 6,
    fontSize: 14,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  occupancyCard: {
    borderRadius: 30,
    padding: 24,
  },

  occupancyTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  occupancyValue: {
    color: '#fff',
    fontSize: 40,
    fontWeight: '800',
  },

  occupiedBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  occupiedText: {
    color: '#00D26A',
    fontWeight: '700',
  },

  progressBarBg: {
    height: 14,
    backgroundColor: '#222833',
    borderRadius: 10,
    marginTop: 28,
    overflow: 'hidden',
  },

  progressBar: {
    width: '82%',
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 10,
  },

  progressBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },

  progressLabel: {
    color: '#AAA',
    fontSize: 13,
  },

  quickActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  quickActionCard: {
    width: width * 0.2,
  },

  quickActionGradient: {
    borderRadius: 22,
    paddingVertical: 20,
    alignItems: 'center',
  },

  quickActionText: {
    color: '#fff',
    fontWeight: '600',
    marginTop: 10,
    fontSize: 11,
  },

  bookingCard: {
    backgroundColor: '#151821',
    borderRadius: 26,
    padding: 20,
    marginBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  bookingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  guestName: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  roomText: {
    color: '#888',
    marginTop: 6,
  },

  statusBadge: {
    backgroundColor:
      'rgba(212,175,55,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  statusText: {
    color: '#D4AF37',
    fontWeight: '700',
  },

  performanceCard: {
    borderRadius: 30,
    padding: 24,
  },

  performanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  performanceLabel: {
    color: '#888',
    fontSize: 15,
  },

  performanceValue: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});