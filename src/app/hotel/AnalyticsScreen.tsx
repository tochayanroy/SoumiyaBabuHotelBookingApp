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
  Feather,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function AnalyticsScreen() {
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
            Analytics
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="calendar"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* REVENUE OVERVIEW */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.revenueCard}
        >
          <View style={styles.revenueTop}>
            <View>
              <Text style={styles.revenueLabel}>
                Monthly Revenue
              </Text>

              <Text style={styles.revenueAmount}>
                $128,540
              </Text>
            </View>

            <View style={styles.growthBadge}>
              <Ionicons
                name="trending-up"
                size={18}
                color="#111"
              />

              <Text style={styles.growthText}>
                +18%
              </Text>
            </View>
          </View>

          <Text style={styles.revenueSubtext}>
            Compared to previous month
          </Text>

          {/* SIMPLE CHART */}
          <View style={styles.chartContainer}>
            <View
              style={[
                styles.chartBar,
                { height: 50 },
              ]}
            />
            <View
              style={[
                styles.chartBar,
                { height: 80 },
              ]}
            />
            <View
              style={[
                styles.chartBar,
                { height: 110 },
              ]}
            />
            <View
              style={[
                styles.chartBar,
                { height: 70 },
              ]}
            />
            <View
              style={[
                styles.chartBar,
                { height: 130 },
              ]}
            />
            <View
              style={[
                styles.chartBar,
                { height: 100 },
              ]}
            />
          </View>

          <View style={styles.monthRow}>
            <Text style={styles.monthText}>
              Jan
            </Text>
            <Text style={styles.monthText}>
              Feb
            </Text>
            <Text style={styles.monthText}>
              Mar
            </Text>
            <Text style={styles.monthText}>
              Apr
            </Text>
            <Text style={styles.monthText}>
              May
            </Text>
            <Text style={styles.monthText}>
              Jun
            </Text>
          </View>
        </LinearGradient>

        {/* KPI CARDS */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.iconBox}>
              <Ionicons
                name="bed-outline"
                size={24}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.statValue}>
              82%
            </Text>

            <Text style={styles.statLabel}>
              Occupancy
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.iconBox}>
              <MaterialCommunityIcons
                name="calendar-check-outline"
                size={24}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.statValue}>
              1,248
            </Text>

            <Text style={styles.statLabel}>
              Bookings
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.iconBox}>
              <Ionicons
                name="star-outline"
                size={24}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.statValue}>
              4.9
            </Text>

            <Text style={styles.statLabel}>
              Rating
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.iconBox}>
              <Ionicons
                name="refresh-outline"
                size={24}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.statValue}>
              64%
            </Text>

            <Text style={styles.statLabel}>
              Repeat Guests
            </Text>
          </View>
        </View>

        {/* BOOKING SOURCES */}
        <Text style={styles.sectionTitle}>
          Booking Sources
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.sourceCard}
        >
          <View style={styles.sourceRow}>
            <View style={styles.sourceLeft}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: '#D4AF37' },
                ]}
              />

              <Text style={styles.sourceText}>
                Mobile App
              </Text>
            </View>

            <Text style={styles.sourcePercent}>
              58%
            </Text>
          </View>

          <View style={styles.progressBg}>
            <View
              style={[
                styles.progressFill,
                { width: '58%' },
              ]}
            />
          </View>

          <View style={styles.sourceRow}>
            <View style={styles.sourceLeft}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: '#00D26A' },
                ]}
              />

              <Text style={styles.sourceText}>
                Website
              </Text>
            </View>

            <Text style={styles.sourcePercent}>
              27%
            </Text>
          </View>

          <View style={styles.progressBg}>
            <View
              style={[
                styles.progressFillGreen,
                { width: '27%' },
              ]}
            />
          </View>

          <View style={styles.sourceRow}>
            <View style={styles.sourceLeft}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: '#4D7CFE' },
                ]}
              />

              <Text style={styles.sourceText}>
                Walk-in Guests
              </Text>
            </View>

            <Text style={styles.sourcePercent}>
              15%
            </Text>
          </View>

          <View style={styles.progressBg}>
            <View
              style={[
                styles.progressFillBlue,
                { width: '15%' },
              ]}
            />
          </View>
        </LinearGradient>

        {/* TOP ROOM TYPES */}
        <Text style={styles.sectionTitle}>
          Top Room Types
        </Text>

        <View style={styles.roomCard}>
          <View>
            <Text style={styles.roomName}>
              Deluxe Suite
            </Text>

            <Text style={styles.roomBooking}>
              428 Bookings
            </Text>
          </View>

          <Text style={styles.roomRevenue}>
            $48K
          </Text>
        </View>

        <View style={styles.roomCard}>
          <View>
            <Text style={styles.roomName}>
              Executive Room
            </Text>

            <Text style={styles.roomBooking}>
              312 Bookings
            </Text>
          </View>

          <Text style={styles.roomRevenue}>
            $34K
          </Text>
        </View>

        <View style={styles.roomCard}>
          <View>
            <Text style={styles.roomName}>
              Premium Villa
            </Text>

            <Text style={styles.roomBooking}>
              186 Bookings
            </Text>
          </View>

          <Text style={styles.roomRevenue}>
            $29K
          </Text>
        </View>

        {/* PERFORMANCE */}
        <Text style={styles.sectionTitle}>
          Performance Insights
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.performanceCard}
        >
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
              Avg Stay Duration
            </Text>

            <Text style={styles.performanceValue}>
              4.3 Nights
            </Text>
          </View>

          <View style={styles.performanceRow}>
            <Text style={styles.performanceLabel}>
              Avg Guest Spend
            </Text>

            <Text style={styles.performanceValue}>
              $740
            </Text>
          </View>

          <View style={styles.performanceRow}>
            <Text style={styles.performanceLabel}>
              Growth Trend
            </Text>

            <Text
              style={[
                styles.performanceValue,
                { color: '#00D26A' },
              ]}
            >
              Positive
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
    fontSize: 24,
    fontWeight: '700',
  },

  revenueCard: {
    marginTop: 30,
    borderRadius: 34,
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

  chartContainer: {
    height: 150,
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },

  chartBar: {
    width: width * 0.08,
    backgroundColor:
      'rgba(255,255,255,0.85)',
    borderRadius: 12,
  },

  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },

  monthText: {
    color: '#FFF7DA',
    fontSize: 12,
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

  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  statValue: {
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

  sourceCard: {
    borderRadius: 30,
    padding: 24,
  },

  sourceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
  },

  sourceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },

  sourceText: {
    color: '#fff',
    fontSize: 15,
  },

  sourcePercent: {
    color: '#fff',
    fontWeight: '700',
  },

  progressBg: {
    height: 10,
    backgroundColor: '#232834',
    borderRadius: 10,
    marginTop: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 10,
  },

  progressFillGreen: {
    height: '100%',
    backgroundColor: '#00D26A',
    borderRadius: 10,
  },

  progressFillBlue: {
    height: '100%',
    backgroundColor: '#4D7CFE',
    borderRadius: 10,
  },

  roomCard: {
    backgroundColor: '#151821',
    borderRadius: 26,
    padding: 22,
    marginBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  roomName: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },

  roomBooking: {
    color: '#888',
    marginTop: 8,
  },

  roomRevenue: {
    color: '#D4AF37',
    fontSize: 22,
    fontWeight: '800',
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