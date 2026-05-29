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
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function PaymentsScreen() {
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
              name="menu-outline"
              size={26}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Payments
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="download"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* BALANCE CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.balanceCard}
        >
          <View style={styles.balanceTop}>
            <View>
              <Text style={styles.balanceLabel}>
                Total Revenue
              </Text>

              <Text style={styles.balanceAmount}>
                $48,920
              </Text>
            </View>

            <View style={styles.balanceBadge}>
              <Ionicons
                name="wallet-outline"
                size={20}
                color="#111"
              />

              <Text style={styles.balanceBadgeText}>
                +18.6%
              </Text>
            </View>
          </View>

          <Text style={styles.balanceDescription}>
            Track hotel earnings, guest
            payments, refunds, and pending
            invoices in one place.
          </Text>

          {/* MINI STATS */}
          <View style={styles.miniStatsRow}>
            <View style={styles.miniStatCard}>
              <Text style={styles.miniStatValue}>
                248
              </Text>

              <Text style={styles.miniStatLabel}>
                Transactions
              </Text>
            </View>

            <View style={styles.miniStatCard}>
              <Text style={styles.miniStatValue}>
                $3.8K
              </Text>

              <Text style={styles.miniStatLabel}>
                Pending
              </Text>
            </View>

            <View style={styles.miniStatCard}>
              <Text style={styles.miniStatValue}>
                92%
              </Text>

              <Text style={styles.miniStatLabel}>
                Success
              </Text>
            </View>
          </View>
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
            placeholder="Search transactions..."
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
              All Payments
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Completed
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Pending
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Refunded
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* PAYMENT CARD 1 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.paymentCard}
        >
          <View style={styles.paymentTop}>
            <View style={styles.leftSection}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name="card-outline"
                  size={26}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.guestName}>
                  Michael Anderson
                </Text>

                <Text style={styles.paymentId}>
                  TXN-849201
                </Text>
              </View>
            </View>

            <View style={styles.successBadge}>
              <Text style={styles.successText}>
                Paid
              </Text>
            </View>
          </View>

          {/* DETAILS */}
          <View style={styles.detailsRow}>
            <View style={styles.detailBox}>
              <Ionicons
                name="bed-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                Room 504
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                12 Jun 2026
              </Text>
            </View>
          </View>

          {/* AMOUNT */}
          <View style={styles.amountRow}>
            <View>
              <Text style={styles.amountLabel}>
                Payment Amount
              </Text>

              <Text style={styles.amountValue}>
                $1,320
              </Text>
            </View>

            <TouchableOpacity
              style={styles.invoiceBtn}
            >
              <Text style={styles.invoiceText}>
                Invoice
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* PAYMENT CARD 2 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.paymentCard}
        >
          <View style={styles.paymentTop}>
            <View style={styles.leftSection}>
              <View style={styles.iconCircle}>
                <Ionicons
                  name="wallet-outline"
                  size={26}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.guestName}>
                  Sophia Williams
                </Text>

                <Text style={styles.paymentId}>
                  TXN-749122
                </Text>
              </View>
            </View>

            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>
                Pending
              </Text>
            </View>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailBox}>
              <Ionicons
                name="bed-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                Room 302
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                14 Jun 2026
              </Text>
            </View>
          </View>

          <View style={styles.amountRow}>
            <View>
              <Text style={styles.amountLabel}>
                Payment Amount
              </Text>

              <Text style={styles.amountValue}>
                $820
              </Text>
            </View>

            <TouchableOpacity
              style={styles.remindBtn}
            >
              <Text style={styles.remindText}>
                Remind
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* PAYMENT CARD 3 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.paymentCard}
        >
          <View style={styles.paymentTop}>
            <View style={styles.leftSection}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons
                  name="cash-refund"
                  size={26}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.guestName}>
                  Ryan Cooper
                </Text>

                <Text style={styles.paymentId}>
                  TXN-992145
                </Text>
              </View>
            </View>

            <View style={styles.refundBadge}>
              <Text style={styles.refundText}>
                Refunded
              </Text>
            </View>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailBox}>
              <Ionicons
                name="bed-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                Room 801
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                05 Jun 2026
              </Text>
            </View>
          </View>

          <View style={styles.amountRow}>
            <View>
              <Text style={styles.amountLabel}>
                Refund Amount
              </Text>

              <Text style={styles.amountValue}>
                $560
              </Text>
            </View>

            <TouchableOpacity
              style={styles.invoiceBtn}
            >
              <Text style={styles.invoiceText}>
                Details
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ANALYTICS */}
        <Text style={styles.sectionTitle}>
          Payment Analytics
        </Text>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsCard}>
            <Ionicons
              name="cash-outline"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.analyticsValue}>
              $48K
            </Text>

            <Text style={styles.analyticsLabel}>
              Revenue
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Ionicons
              name="time-outline"
              size={28}
              color="#FFB020"
            />

            <Text style={styles.analyticsValue}>
              $3.8K
            </Text>

            <Text style={styles.analyticsLabel}>
              Pending
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <FontAwesome5
              name="undo"
              size={24}
              color="#FF5C5C"
            />

            <Text style={styles.analyticsValue}>
              $1.1K
            </Text>

            <Text style={styles.analyticsLabel}>
              Refunds
            </Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* FLOAT BUTTON */}
      <TouchableOpacity style={styles.floatingBtn}>
        <Ionicons
          name="add"
          size={30}
          color="#111"
        />
      </TouchableOpacity>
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

  balanceCard: {
    marginTop: 30,
    borderRadius: 34,
    padding: 28,
  },

  balanceTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  balanceLabel: {
    color: '#FFF7DA',
    fontSize: 15,
  },

  balanceAmount: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '800',
    marginTop: 10,
  },

  balanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  balanceBadgeText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
  },

  balanceDescription: {
    color: '#FFF7DA',
    marginTop: 18,
    lineHeight: 22,
  },

  miniStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  miniStatCard: {
    width: width * 0.24,
    backgroundColor:
      'rgba(255,255,255,0.18)',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
  },

  miniStatValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },

  miniStatLabel: {
    color: '#FFF7DA',
    marginTop: 8,
    fontSize: 12,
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

  paymentCard: {
    marginTop: 24,
    borderRadius: 30,
    padding: 22,
  },

  paymentTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconCircle: {
    width: 66,
    height: 66,
    borderRadius: 22,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  guestName: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '700',
  },

  paymentId: {
    color: '#777',
    marginTop: 6,
  },

  successBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  successText: {
    color: '#00D26A',
    fontWeight: '700',
  },

  pendingBadge: {
    backgroundColor:
      'rgba(255,176,32,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  pendingText: {
    color: '#FFB020',
    fontWeight: '700',
  },

  refundBadge: {
    backgroundColor:
      'rgba(255,92,92,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  refundText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  detailsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 22,
  },

  detailBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151821',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    marginRight: 10,
    marginBottom: 10,
  },

  detailText: {
    color: '#DDD',
    marginLeft: 6,
    fontSize: 13,
  },

  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
  },

  amountLabel: {
    color: '#777',
    fontSize: 13,
  },

  amountValue: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 6,
  },

  invoiceBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
  },

  invoiceText: {
    color: '#111',
    fontWeight: '800',
  },

  remindBtn: {
    backgroundColor:
      'rgba(255,176,32,0.14)',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
  },

  remindText: {
    color: '#FFB020',
    fontWeight: '800',
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 36,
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
    color: '#777',
    marginTop: 8,
    fontSize: 13,
    textAlign: 'center',
  },

  floatingBtn: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 12,
  },
});