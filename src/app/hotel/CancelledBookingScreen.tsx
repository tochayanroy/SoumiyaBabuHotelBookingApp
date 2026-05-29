import { useState } from 'react';
import {
  Dimensions,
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
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function CancelledBookingsScreen() {
  const [search, setSearch] = useState('');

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
            Cancelled Bookings
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="sliders"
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
                Total Cancelled
              </Text>

              <Text style={styles.summaryValue}>
                38
              </Text>
            </View>

            <View style={styles.summaryBadge}>
              <MaterialIcons
                name="cancel"
                size={18}
                color="#111"
              />

              <Text style={styles.summaryBadgeText}>
                This Month
              </Text>
            </View>
          </View>

          <Text style={styles.summaryText}>
            Track all cancelled reservations,
            refunds, and cancellation reasons.
          </Text>
        </LinearGradient>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons
            name="search"
            size={20}
            color="#777"
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search booking ID or guest..."
            placeholderTextColor="#777"
            style={styles.searchInput}
          />
        </View>

        {/* FILTERS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 22 }}
        >
          <TouchableOpacity
            style={styles.activeFilter}
          >
            <Text style={styles.activeFilterText}>
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Refunded
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Pending Refund
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Today
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* BOOKING CARD 1 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.bookingCard}
        >
          <View style={styles.topRow}>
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

            <View style={styles.cancelBadge}>
              <Text style={styles.cancelText}>
                Cancelled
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
                Stay Duration
              </Text>

              <Text style={styles.detailValue}>
                4 Nights
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Cancel Date
              </Text>

              <Text style={styles.detailValue}>
                16 May 2026
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Refund
              </Text>

              <Text style={styles.refundValue}>
                Completed
              </Text>
            </View>
          </View>

          {/* REASON */}
          <View style={styles.reasonBox}>
            <Ionicons
              name="alert-circle-outline"
              size={22}
              color="#D4AF37"
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.reasonTitle}>
                Cancellation Reason
              </Text>

              <Text style={styles.reasonText}>
                Guest changed travel plan due to
                flight cancellation.
              </Text>
            </View>
          </View>

          {/* PRICE */}
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.priceLabel}>
                Refunded Amount
              </Text>

              <Text style={styles.priceValue}>
                $420
              </Text>
            </View>

            <TouchableOpacity
              style={styles.invoiceBtn}
            >
              <Ionicons
                name="document-text-outline"
                size={18}
                color="#111"
              />

              <Text style={styles.invoiceText}>
                Invoice
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* BOOKING CARD 2 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.bookingCard}
        >
          <View style={styles.topRow}>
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

            <View style={styles.cancelBadge}>
              <Text style={styles.cancelText}>
                Cancelled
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
                Stay Duration
              </Text>

              <Text style={styles.detailValue}>
                2 Nights
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Cancel Date
              </Text>

              <Text style={styles.detailValue}>
                20 May 2026
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Refund
              </Text>

              <Text style={styles.pendingRefund}>
                Pending
              </Text>
            </View>
          </View>

          {/* REASON */}
          <View style={styles.reasonBox}>
            <Ionicons
              name="alert-circle-outline"
              size={22}
              color="#D4AF37"
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.reasonTitle}>
                Cancellation Reason
              </Text>

              <Text style={styles.reasonText}>
                Emergency medical issue reported
                by the guest.
              </Text>
            </View>
          </View>

          {/* PRICE */}
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.priceLabel}>
                Refund Amount
              </Text>

              <Text style={styles.priceValue}>
                $240
              </Text>
            </View>

            <TouchableOpacity
              style={styles.processBtn}
            >
              <Text style={styles.processText}>
                Process Refund
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ANALYTICS */}
        <Text style={styles.sectionTitle}>
          Cancellation Analytics
        </Text>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsCard}>
            <Ionicons
              name="cash-outline"
              size={28}
              color="#00D26A"
            />

            <Text style={styles.analyticsValue}>
              $8.4K
            </Text>

            <Text style={styles.analyticsLabel}>
              Refunded
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Ionicons
              name="time-outline"
              size={28}
              color="#FFB020"
            />

            <Text style={styles.analyticsValue}>
              7
            </Text>

            <Text style={styles.analyticsLabel}>
              Pending
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Ionicons
              name="trending-down-outline"
              size={28}
              color="#FF5C5C"
            />

            <Text style={styles.analyticsValue}>
              12%
            </Text>

            <Text style={styles.analyticsLabel}>
              Cancel Rate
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

  summaryText: {
    color: '#FFF7DA',
    marginTop: 16,
    lineHeight: 22,
  },

  searchBox: {
    marginTop: 26,
    backgroundColor: '#151821',
    height: 64,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  searchInput: {
    flex: 1,
    color: '#fff',
    marginLeft: 12,
    fontSize: 15,
  },

  activeFilter: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
  },

  activeFilterText: {
    color: '#111',
    fontWeight: '800',
  },

  filterBtn: {
    backgroundColor: '#151821',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
  },

  filterText: {
    color: '#AAA',
    fontWeight: '600',
  },

  bookingCard: {
    marginTop: 26,
    borderRadius: 30,
    padding: 24,
  },

  topRow: {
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

  cancelBadge: {
    backgroundColor:
      'rgba(255,92,92,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  cancelText: {
    color: '#FF5C5C',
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

  refundValue: {
    color: '#00D26A',
    fontWeight: '700',
    marginTop: 8,
  },

  pendingRefund: {
    color: '#FFB020',
    fontWeight: '700',
    marginTop: 8,
  },

  reasonBox: {
    backgroundColor: '#151821',
    borderRadius: 22,
    padding: 18,
    flexDirection: 'row',
    marginTop: 8,
  },

  reasonTitle: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 12,
  },

  reasonText: {
    color: '#AAA',
    lineHeight: 22,
    marginTop: 8,
    marginLeft: 12,
  },

  priceRow: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  priceLabel: {
    color: '#777',
    fontSize: 13,
  },

  priceValue: {
    color: '#D4AF37',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 6,
  },

  invoiceBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },

  invoiceText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
  },

  processBtn: {
    backgroundColor:
      'rgba(212,175,55,0.12)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 18,
  },

  processText: {
    color: '#D4AF37',
    fontWeight: '700',
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  analyticsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  analyticsCard: {
    width: width * 0.27,
    backgroundColor: '#151821',
    borderRadius: 24,
    paddingVertical: 24,
    alignItems: 'center',
  },

  analyticsValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 14,
  },

  analyticsLabel: {
    color: '#888',
    marginTop: 8,
    fontSize: 13,
  },
});