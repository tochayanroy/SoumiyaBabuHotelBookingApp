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

export default function GuestsListScreen() {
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
            Guests List
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="filter"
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
                Hotel Guests
              </Text>

              <Text style={styles.topTitle}>
                248 Guests
              </Text>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="people-outline"
                size={18}
                color="#111"
              />

              <Text style={styles.badgeText}>
                Active
              </Text>
            </View>
          </View>

          <Text style={styles.topDescription}>
            Manage guest information,
            bookings, check-ins, and VIP
            customers easily.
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
            placeholder="Search guests..."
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
              All Guests
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              VIP
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Checked In
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Checked Out
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* GUEST CARD 1 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.guestCard}
        >
          <View style={styles.guestTop}>
            <View style={styles.guestLeft}>
              <Image
                source={{
                  uri: 'https://randomuser.me/api/portraits/men/32.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Michael Anderson
                </Text>

                <Text style={styles.roomText}>
                  Room 504 • Deluxe Suite
                </Text>
              </View>
            </View>

            <View style={styles.vipBadge}>
              <Text style={styles.vipText}>
                VIP
              </Text>
            </View>
          </View>

          {/* DETAILS */}
          <View style={styles.detailsRow}>
            <View style={styles.detailBox}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                12 Jun - 18 Jun
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons
                name="call-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                +91 9876543210
              </Text>
            </View>
          </View>

          {/* ACTIONS */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.smallBtn}
            >
              <Ionicons
                name="call-outline"
                size={20}
                color="#D4AF37"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.smallBtn}
            >
              <Ionicons
                name="chatbubble-outline"
                size={20}
                color="#D4AF37"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.viewBtn}
            >
              <Text style={styles.viewBtnText}>
                View Profile
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* GUEST CARD 2 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.guestCard}
        >
          <View style={styles.guestTop}>
            <View style={styles.guestLeft}>
              <Image
                source={{
                  uri: 'https://randomuser.me/api/portraits/women/45.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Sophia Williams
                </Text>

                <Text style={styles.roomText}>
                  Room 302 • Executive
                </Text>
              </View>
            </View>

            <View style={styles.checkedBadge}>
              <Text style={styles.checkedText}>
                Checked In
              </Text>
            </View>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailBox}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                14 Jun - 16 Jun
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons
                name="call-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                +91 9123456780
              </Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.smallBtn}
            >
              <Ionicons
                name="call-outline"
                size={20}
                color="#D4AF37"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.smallBtn}
            >
              <Ionicons
                name="chatbubble-outline"
                size={20}
                color="#D4AF37"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.viewBtn}
            >
              <Text style={styles.viewBtnText}>
                View Profile
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* GUEST CARD 3 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.guestCard}
        >
          <View style={styles.guestTop}>
            <View style={styles.guestLeft}>
              <Image
                source={{
                  uri: 'https://randomuser.me/api/portraits/men/78.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Daniel Carter
                </Text>

                <Text style={styles.roomText}>
                  Room 801 • Presidential
                </Text>
              </View>
            </View>

            <View style={styles.checkoutBadge}>
              <Text style={styles.checkoutText}>
                Checked Out
              </Text>
            </View>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailBox}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                08 Jun - 12 Jun
              </Text>
            </View>

            <View style={styles.detailBox}>
              <Ionicons
                name="call-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                +91 9988776655
              </Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.smallBtn}
            >
              <Ionicons
                name="call-outline"
                size={20}
                color="#D4AF37"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.smallBtn}
            >
              <Ionicons
                name="chatbubble-outline"
                size={20}
                color="#D4AF37"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.viewBtn}
            >
              <Text style={styles.viewBtnText}>
                View Profile
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ANALYTICS */}
        <Text style={styles.sectionTitle}>
          Guest Analytics
        </Text>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsCard}>
            <Ionicons
              name="people-outline"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.analyticsValue}>
              248
            </Text>

            <Text style={styles.analyticsLabel}>
              Total Guests
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Ionicons
              name="star-outline"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.analyticsValue}>
              36
            </Text>

            <Text style={styles.analyticsLabel}>
              VIP Guests
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <MaterialCommunityIcons
              name="door-open"
              size={28}
              color="#D4AF37"
            />

            <Text style={styles.analyticsValue}>
              92
            </Text>

            <Text style={styles.analyticsLabel}>
              Checked In
            </Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* FLOATING BUTTON */}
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
    borderRadius: 32,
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

  topTitle: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '800',
    marginTop: 10,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  badgeText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 6,
  },

  topDescription: {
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

  guestCard: {
    marginTop: 24,
    borderRadius: 30,
    padding: 22,
  },

  guestTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  guestLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 68,
    height: 68,
    borderRadius: 22,
    marginRight: 16,
  },

  guestName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  roomText: {
    color: '#777',
    marginTop: 6,
  },

  vipBadge: {
    backgroundColor:
      'rgba(212,175,55,0.18)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  vipText: {
    color: '#D4AF37',
    fontWeight: '700',
  },

  checkedBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  checkedText: {
    color: '#00D26A',
    fontWeight: '700',
  },

  checkoutBadge: {
    backgroundColor:
      'rgba(255,92,92,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  checkoutText: {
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

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
  },

  smallBtn: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  viewBtn: {
    flex: 1,
    height: 56,
    backgroundColor: '#D4AF37',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  viewBtnText: {
    color: '#111',
    fontWeight: '800',
    fontSize: 15,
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
    fontSize: 24,
    fontWeight: '800',
    marginTop: 14,
  },

  analyticsLabel: {
    color: '#888',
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