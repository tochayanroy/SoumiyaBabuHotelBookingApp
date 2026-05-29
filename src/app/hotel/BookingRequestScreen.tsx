import { useState } from 'react';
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

export default function BookingRequestsScreen() {
  const [activeTab, setActiveTab] =
    useState('Pending');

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
            Booking Requests
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons
              name="filter-outline"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* SUMMARY CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.summaryCard}
        >
          <View style={styles.summaryTop}>
            <View>
              <Text style={styles.summaryLabel}>
                Pending Requests
              </Text>

              <Text style={styles.summaryValue}>
                18
              </Text>
            </View>

            <View style={styles.summaryBadge}>
              <MaterialCommunityIcons
                name="calendar-clock"
                size={18}
                color="#111"
              />

              <Text style={styles.summaryBadgeText}>
                Today
              </Text>
            </View>
          </View>

          <Text style={styles.summarySubtext}>
            New booking requests waiting for
            approval.
          </Text>
        </LinearGradient>

        {/* TABS */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabBtn,
              activeTab === 'Pending' &&
                styles.activeTab,
            ]}
            onPress={() =>
              setActiveTab('Pending')
            }
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'Pending' &&
                  styles.activeTabText,
              ]}
            >
              Pending
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabBtn,
              activeTab === 'Approved' &&
                styles.activeTab,
            ]}
            onPress={() =>
              setActiveTab('Approved')
            }
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'Approved' &&
                  styles.activeTabText,
              ]}
            >
              Approved
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabBtn,
              activeTab === 'Rejected' &&
                styles.activeTab,
            ]}
            onPress={() =>
              setActiveTab('Rejected')
            }
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'Rejected' &&
                  styles.activeTabText,
              ]}
            >
              Rejected
            </Text>
          </TouchableOpacity>
        </View>

        {/* BOOKING CARD 1 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.bookingCard}
        >
          <View style={styles.bookingTop}>
            <View style={styles.userRow}>
              <View style={styles.avatar}>
                <FontAwesome5
                  name="user"
                  size={18}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.userName}>
                  Soumya Roy
                </Text>

                <Text style={styles.bookingId}>
                  Booking ID: HTL-98234
                </Text>
              </View>
            </View>

            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>
                Pending
              </Text>
            </View>
          </View>

          {/* DETAILS */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Room Type
              </Text>

              <Text style={styles.detailValue}>
                Deluxe Suite
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Guests
              </Text>

              <Text style={styles.detailValue}>
                2 Adults
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Check In
              </Text>

              <Text style={styles.detailValue}>
                12 May
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Nights
              </Text>

              <Text style={styles.detailValue}>
                4 Nights
              </Text>
            </View>
          </View>

          {/* PAYMENT */}
          <View style={styles.paymentRow}>
            <View>
              <Text style={styles.paymentLabel}>
                Total Amount
              </Text>

              <Text style={styles.paymentAmount}>
                $490
              </Text>
            </View>

            <View style={styles.paymentMethod}>
              <Ionicons
                name="card-outline"
                size={18}
                color="#D4AF37"
              />

              <Text style={styles.paymentMethodText}>
                Card Payment
              </Text>
            </View>
          </View>

          {/* ACTION BUTTONS */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.rejectBtn}
            >
              <Text style={styles.rejectText}>
                Reject
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.approveBtn}
            >
              <Text style={styles.approveText}>
                Approve Booking
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* BOOKING CARD 2 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.bookingCard}
        >
          <View style={styles.bookingTop}>
            <View style={styles.userRow}>
              <View style={styles.avatar}>
                <FontAwesome5
                  name="user"
                  size={18}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.userName}>
                  Alex Johnson
                </Text>

                <Text style={styles.bookingId}>
                  Booking ID: HTL-84291
                </Text>
              </View>
            </View>

            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>
                Pending
              </Text>
            </View>
          </View>

          {/* DETAILS */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Room Type
              </Text>

              <Text style={styles.detailValue}>
                Executive Room
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Guests
              </Text>

              <Text style={styles.detailValue}>
                1 Adult
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Check In
              </Text>

              <Text style={styles.detailValue}>
                18 May
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Nights
              </Text>

              <Text style={styles.detailValue}>
                2 Nights
              </Text>
            </View>
          </View>

          {/* PAYMENT */}
          <View style={styles.paymentRow}>
            <View>
              <Text style={styles.paymentLabel}>
                Total Amount
              </Text>

              <Text style={styles.paymentAmount}>
                $240
              </Text>
            </View>

            <View style={styles.paymentMethod}>
              <Ionicons
                name="wallet-outline"
                size={18}
                color="#D4AF37"
              />

              <Text style={styles.paymentMethodText}>
                Wallet Payment
              </Text>
            </View>
          </View>

          {/* ACTION BUTTONS */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.rejectBtn}
            >
              <Text style={styles.rejectText}>
                Reject
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.approveBtn}
            >
              <Text style={styles.approveText}>
                Approve Booking
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* QUICK STATS */}
        <Text style={styles.sectionTitle}>
          Booking Insights
        </Text>

        <View style={styles.insightRow}>
          <View style={styles.insightCard}>
            <Ionicons
              name="checkmark-circle-outline"
              size={28}
              color="#00D26A"
            />

            <Text style={styles.insightValue}>
              128
            </Text>

            <Text style={styles.insightLabel}>
              Approved
            </Text>
          </View>

          <View style={styles.insightCard}>
            <Ionicons
              name="close-circle-outline"
              size={28}
              color="#FF5C5C"
            />

            <Text style={styles.insightValue}>
              12
            </Text>

            <Text style={styles.insightLabel}>
              Rejected
            </Text>
          </View>

          <View style={styles.insightCard}>
            <Ionicons
              name="time-outline"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.insightValue}>
              18
            </Text>

            <Text style={styles.insightLabel}>
              Pending
            </Text>
          </View>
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

  summaryCard: {
    marginTop: 30,
    borderRadius: 32,
    padding: 28,
  },

  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  summaryLabel: {
    color: '#FFF7DA',
    fontSize: 15,
  },

  summaryValue: {
    color: '#fff',
    fontSize: 42,
    fontWeight: '800',
    marginTop: 10,
  },

  summaryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  summaryBadgeText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 6,
  },

  summarySubtext: {
    color: '#FFF7DA',
    marginTop: 16,
    lineHeight: 22,
  },

  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },

  tabBtn: {
    width: width * 0.27,
    backgroundColor: '#151821',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
  },

  activeTab: {
    backgroundColor: '#D4AF37',
  },

  tabText: {
    color: '#888',
    fontWeight: '700',
  },

  activeTabText: {
    color: '#111',
  },

  bookingCard: {
    marginTop: 26,
    borderRadius: 30,
    padding: 24,
  },

  bookingTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  userName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  bookingId: {
    color: '#888',
    marginTop: 6,
  },

  pendingBadge: {
    backgroundColor:
      'rgba(212,175,55,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  pendingText: {
    color: '#D4AF37',
    fontWeight: '700',
  },

  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 28,
  },

  detailBox: {
    width: '48%',
    backgroundColor: '#151821',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },

  detailLabel: {
    color: '#777',
    fontSize: 13,
  },

  detailValue: {
    color: '#fff',
    fontWeight: '700',
    marginTop: 8,
  },

  paymentRow: {
    marginTop: 10,
    backgroundColor: '#151821',
    borderRadius: 22,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  paymentLabel: {
    color: '#777',
    fontSize: 13,
  },

  paymentAmount: {
    color: '#D4AF37',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 8,
  },

  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentMethodText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
  },

  rejectBtn: {
    width: '30%',
    backgroundColor: '#222833',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
  },

  rejectText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  approveBtn: {
    width: '66%',
    backgroundColor: '#D4AF37',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
  },

  approveText: {
    color: '#111',
    fontWeight: '800',
    fontSize: 15,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  insightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  insightCard: {
    width: width * 0.27,
    backgroundColor: '#151821',
    borderRadius: 24,
    paddingVertical: 24,
    alignItems: 'center',
  },

  insightValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 14,
  },

  insightLabel: {
    color: '#888',
    marginTop: 8,
    fontSize: 13,
  },
});