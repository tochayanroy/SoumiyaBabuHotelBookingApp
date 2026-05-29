import { useState } from 'react';
import {
  Dimensions,
  Image,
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
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function RefundRequestsScreen() {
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
            Refund Requests
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="filter"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* TOP SUMMARY CARD */}
        <LinearGradient
          colors={['#451313', '#691C1C']}
          style={styles.topCard}
        >
          <View style={styles.topRow}>
            <View>
              <Text style={styles.topLabel}>
                Total Refund Requests
              </Text>

              <Text style={styles.topValue}>
                38 Requests
              </Text>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="cash-outline"
                size={18}
                color="#fff"
              />

              <Text style={styles.badgeText}>
                Refunds
              </Text>
            </View>
          </View>

          <Text style={styles.topDescription}>
            Review cancellation refunds,
            disputed payments, and pending
            guest refund approvals.
          </Text>

          {/* STATS */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                $8.2K
              </Text>

              <Text style={styles.statLabel}>
                Pending
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                12
              </Text>

              <Text style={styles.statLabel}>
                Approved
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                6
              </Text>

              <Text style={styles.statLabel}>
                Rejected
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
            placeholder="Search refund requests..."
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
              All Requests
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Pending
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Approved
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Rejected
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* REQUEST CARD 1 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.requestCard}
        >
          <View style={styles.cardTop}>
            <View style={styles.leftSection}>
              <Image
                source={{
                  uri: 'https://randomuser.me/api/portraits/women/65.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Sophia Williams
                </Text>

                <Text style={styles.requestId}>
                  REF-20451
                </Text>
              </View>
            </View>

            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>
                Pending
              </Text>
            </View>
          </View>

          {/* REASON */}
          <View style={styles.reasonBox}>
            <Ionicons
              name="alert-circle-outline"
              size={18}
              color="#FFB020"
            />

            <Text style={styles.reasonText}>
              Guest cancelled booking due
              to medical emergency.
            </Text>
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
                Room 302
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons
                name="cash-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                $820 Refund
              </Text>
            </View>
          </View>

          {/* ACTIONS */}
          <View style={styles.actionRow}>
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
                Approve
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* REQUEST CARD 2 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.requestCard}
        >
          <View style={styles.cardTop}>
            <View style={styles.leftSection}>
              <Image
                source={{
                  uri: 'https://randomuser.me/api/portraits/men/42.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Michael Anderson
                </Text>

                <Text style={styles.requestId}>
                  REF-19220
                </Text>
              </View>
            </View>

            <View style={styles.approvedBadge}>
              <Text style={styles.approvedText}>
                Approved
              </Text>
            </View>
          </View>

          <View style={styles.reasonBox}>
            <Ionicons
              name="checkmark-circle-outline"
              size={18}
              color="#00D26A"
            />

            <Text style={styles.reasonText}>
              Refund approved for duplicate
              payment issue.
            </Text>
          </View>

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
                name="cash-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                $1,320 Refund
              </Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.secondaryBtn}
            >
              <Text style={styles.secondaryText}>
                View Details
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.completedBtn}
            >
              <Text style={styles.completedText}>
                Completed
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* REQUEST CARD 3 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.requestCard}
        >
          <View style={styles.cardTop}>
            <View style={styles.leftSection}>
              <Image
                source={{
                  uri: 'https://randomuser.me/api/portraits/men/78.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Ryan Cooper
                </Text>

                <Text style={styles.requestId}>
                  REF-18890
                </Text>
              </View>
            </View>

            <View style={styles.rejectedBadge}>
              <Text style={styles.rejectedText}>
                Rejected
              </Text>
            </View>
          </View>

          <View style={styles.reasonBox}>
            <Ionicons
              name="close-circle-outline"
              size={18}
              color="#FF5C5C"
            />

            <Text style={styles.reasonText}>
              Refund denied because booking
              cancellation policy expired.
            </Text>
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
                name="cash-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                $560 Refund
              </Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.secondaryBtn}
            >
              <Text style={styles.secondaryText}>
                View Policy
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.rejectedBtnLarge}
            >
              <Text style={styles.rejectedBtnText}>
                Rejected
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ANALYTICS */}
        <Text style={styles.sectionTitle}>
          Refund Analytics
        </Text>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsCard}>
            <Ionicons
              name="cash-outline"
              size={28}
              color="#FFB020"
            />

            <Text style={styles.analyticsValue}>
              $8.2K
            </Text>

            <Text style={styles.analyticsLabel}>
              Pending
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Ionicons
              name="checkmark-circle-outline"
              size={28}
              color="#00D26A"
            />

            <Text style={styles.analyticsValue}>
              12
            </Text>

            <Text style={styles.analyticsLabel}>
              Approved
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <MaterialCommunityIcons
              name="close-circle-outline"
              size={28}
              color="#FF5C5C"
            />

            <Text style={styles.analyticsValue}>
              6
            </Text>

            <Text style={styles.analyticsLabel}>
              Rejected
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
    color: '#FFDADA',
    fontSize: 15,
  },

  topValue: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '800',
    marginTop: 10,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.16)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  badgeText: {
    color: '#fff',
    fontWeight: '800',
    marginLeft: 8,
  },

  topDescription: {
    color: '#FFDADA',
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
      'rgba(255,255,255,0.12)',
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
    color: '#FFDADA',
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
    backgroundColor: '#FF5C5C',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
  },

  activeFilterText: {
    color: '#fff',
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

  requestCard: {
    marginTop: 24,
    borderRadius: 30,
    padding: 22,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  avatar: {
    width: 68,
    height: 68,
    borderRadius: 22,
    marginRight: 16,
  },

  guestName: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '700',
  },

  requestId: {
    color: '#777',
    marginTop: 6,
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

  approvedBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  approvedText: {
    color: '#00D26A',
    fontWeight: '700',
  },

  rejectedBadge: {
    backgroundColor:
      'rgba(255,92,92,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  rejectedText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  reasonBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.04)',
    borderRadius: 18,
    padding: 16,
    marginTop: 22,
  },

  reasonText: {
    color: '#DDD',
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },

  detailsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 18,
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

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
  },

  rejectBtn: {
    width: '47%',
    height: 58,
    borderRadius: 18,
    backgroundColor:
      'rgba(255,92,92,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  rejectText: {
    color: '#FF5C5C',
    fontWeight: '800',
  },

  approveBtn: {
    width: '47%',
    height: 58,
    borderRadius: 18,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },

  approveText: {
    color: '#111',
    fontWeight: '800',
  },

  secondaryBtn: {
    width: '47%',
    height: 58,
    borderRadius: 18,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
  },

  secondaryText: {
    color: '#AAA',
    fontWeight: '700',
  },

  completedBtn: {
    width: '47%',
    height: 58,
    borderRadius: 18,
    backgroundColor:
      'rgba(0,210,106,0.14)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  completedText: {
    color: '#00D26A',
    fontWeight: '800',
  },

  rejectedBtnLarge: {
    width: '47%',
    height: 58,
    borderRadius: 18,
    backgroundColor:
      'rgba(255,92,92,0.14)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  rejectedBtnText: {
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