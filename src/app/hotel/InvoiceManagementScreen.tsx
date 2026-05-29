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

export default function InvoiceManagementScreen() {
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
            Invoice Management
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="download"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* TOP CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.topCard}
        >
          <View style={styles.topRow}>
            <View>
              <Text style={styles.topLabel}>
                Total Invoices
              </Text>

              <Text style={styles.topValue}>
                1,248
              </Text>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="document-text-outline"
                size={18}
                color="#111"
              />

              <Text style={styles.badgeText}>
                Active
              </Text>
            </View>
          </View>

          <Text style={styles.topDescription}>
            Manage guest invoices,
            payment records, pending bills,
            and downloadable receipts.
          </Text>

          {/* MINI STATS */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                $48K
              </Text>

              <Text style={styles.statLabel}>
                Revenue
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                86
              </Text>

              <Text style={styles.statLabel}>
                Pending
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                92%
              </Text>

              <Text style={styles.statLabel}>
                Paid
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
            placeholder="Search invoices..."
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
              All Invoices
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Paid
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Pending
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Overdue
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* INVOICE CARD 1 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.invoiceCard}
        >
          <View style={styles.invoiceTop}>
            <View style={styles.leftSection}>
              <View style={styles.invoiceIcon}>
                <Ionicons
                  name="receipt-outline"
                  size={26}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.guestName}>
                  Michael Anderson
                </Text>

                <Text style={styles.invoiceId}>
                  INV-2026-504
                </Text>
              </View>
            </View>

            <View style={styles.paidBadge}>
              <Text style={styles.paidText}>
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

          {/* BILL */}
          <View style={styles.billRow}>
            <View>
              <Text style={styles.billLabel}>
                Invoice Amount
              </Text>

              <Text style={styles.billValue}>
                $1,320
              </Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.smallBtn}
              >
                <Feather
                  name="download"
                  size={18}
                  color="#D4AF37"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.primaryBtn}
              >
                <Text style={styles.primaryText}>
                  View
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* INVOICE CARD 2 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.invoiceCard}
        >
          <View style={styles.invoiceTop}>
            <View style={styles.leftSection}>
              <View style={styles.invoiceIcon}>
                <MaterialCommunityIcons
                  name="cash-clock"
                  size={26}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.guestName}>
                  Sophia Williams
                </Text>

                <Text style={styles.invoiceId}>
                  INV-2026-302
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
                15 Jun 2026
              </Text>
            </View>
          </View>

          <View style={styles.billRow}>
            <View>
              <Text style={styles.billLabel}>
                Invoice Amount
              </Text>

              <Text style={styles.billValue}>
                $820
              </Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.smallBtn}
              >
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color="#D4AF37"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.pendingBtn}
              >
                <Text style={styles.pendingBtnText}>
                  Remind
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* INVOICE CARD 3 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.invoiceCard}
        >
          <View style={styles.invoiceTop}>
            <View style={styles.leftSection}>
              <View style={styles.invoiceIcon}>
                <FontAwesome5
                  name="file-invoice-dollar"
                  size={22}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.guestName}>
                  Ryan Cooper
                </Text>

                <Text style={styles.invoiceId}>
                  INV-2026-801
                </Text>
              </View>
            </View>

            <View style={styles.overdueBadge}>
              <Text style={styles.overdueText}>
                Overdue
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
                08 Jun 2026
              </Text>
            </View>
          </View>

          <View style={styles.billRow}>
            <View>
              <Text style={styles.billLabel}>
                Invoice Amount
              </Text>

              <Text style={styles.billValue}>
                $560
              </Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.smallBtn}
              >
                <Feather
                  name="alert-circle"
                  size={18}
                  color="#FF5C5C"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.overdueBtn}
              >
                <Text style={styles.overdueBtnText}>
                  Collect
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* ANALYTICS */}
        <Text style={styles.sectionTitle}>
          Invoice Analytics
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
              86
            </Text>

            <Text style={styles.analyticsLabel}>
              Pending
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Ionicons
              name="warning-outline"
              size={28}
              color="#FF5C5C"
            />

            <Text style={styles.analyticsValue}>
              12
            </Text>

            <Text style={styles.analyticsLabel}>
              Overdue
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

  topCard: {
    marginTop: 30,
    borderRadius: 34,
    padding: 28,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  topLabel: {
    color: '#FFF7DA',
    fontSize: 15,
  },

  topValue: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '800',
    marginTop: 10,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  badgeText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
  },

  topDescription: {
    color: '#FFF7DA',
    marginTop: 18,
    lineHeight: 22,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  statCard: {
    width: width * 0.24,
    backgroundColor:
      'rgba(255,255,255,0.18)',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
  },

  statValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },

  statLabel: {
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

  invoiceCard: {
    marginTop: 24,
    borderRadius: 30,
    padding: 22,
  },

  invoiceTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  invoiceIcon: {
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

  invoiceId: {
    color: '#777',
    marginTop: 6,
  },

  paidBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  paidText: {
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

  overdueBadge: {
    backgroundColor:
      'rgba(255,92,92,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  overdueText: {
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

  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
  },

  billLabel: {
    color: '#777',
    fontSize: 13,
  },

  billValue: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 6,
  },

  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  smallBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  primaryBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 22,
    height: 54,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryText: {
    color: '#111',
    fontWeight: '800',
  },

  pendingBtn: {
    backgroundColor:
      'rgba(255,176,32,0.14)',
    paddingHorizontal: 22,
    height: 54,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  pendingBtnText: {
    color: '#FFB020',
    fontWeight: '800',
  },

  overdueBtn: {
    backgroundColor:
      'rgba(255,92,92,0.14)',
    paddingHorizontal: 22,
    height: 54,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  overdueBtnText: {
    color: '#FF5C5C',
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