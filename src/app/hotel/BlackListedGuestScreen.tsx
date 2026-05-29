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

export default function BlacklistedGuestsScreen() {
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
            Blacklisted Guests
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="shield"
              size={22}
              color="#FF5C5C"
            />
          </TouchableOpacity>
        </View>

        {/* TOP CARD */}
        <LinearGradient
          colors={['#2A0F12', '#47181D']}
          style={styles.topCard}
        >
          <View style={styles.topRow}>
            <View>
              <Text style={styles.topLabel}>
                Restricted Guests
              </Text>

              <Text style={styles.topTitle}>
                18 Blacklisted
              </Text>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="ban-outline"
                size={18}
                color="#fff"
              />

              <Text style={styles.badgeText}>
                Restricted
              </Text>
            </View>
          </View>

          <Text style={styles.topDescription}>
            Guests with policy violations,
            payment fraud, misconduct, or
            security issues are listed here.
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
            placeholder="Search blacklisted guests..."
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
              Fraud
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Misconduct
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Security Risk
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
                  uri: 'https://randomuser.me/api/portraits/men/41.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Daniel Morris
                </Text>

                <Text style={styles.guestEmail}>
                  daniel@email.com
                </Text>
              </View>
            </View>

            <View style={styles.bannedBadge}>
              <Text style={styles.bannedText}>
                Fraud
              </Text>
            </View>
          </View>

          {/* REASON */}
          <View style={styles.reasonBox}>
            <Ionicons
              name="alert-circle-outline"
              size={18}
              color="#FF5C5C"
            />

            <Text style={styles.reasonText}>
              Payment fraud detected during
              previous booking.
            </Text>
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
                Blacklisted: 12 Jun 2026
              </Text>
            </View>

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
          </View>

          {/* ACTIONS */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.secondaryBtn}
            >
              <Text style={styles.secondaryText}>
                View Details
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryText}>
                Remove Ban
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
                  uri: 'https://randomuser.me/api/portraits/women/56.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Sophia Taylor
                </Text>

                <Text style={styles.guestEmail}>
                  sophia@email.com
                </Text>
              </View>
            </View>

            <View style={styles.securityBadge}>
              <Text style={styles.securityText}>
                Security
              </Text>
            </View>
          </View>

          <View style={styles.reasonBox}>
            <Ionicons
              name="shield-outline"
              size={18}
              color="#FFB020"
            />

            <Text style={styles.reasonText}>
              Violated hotel security policy
              and caused disturbances.
            </Text>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailBox}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                Blacklisted: 05 Jun 2026
              </Text>
            </View>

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
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryText}>
                Remove Ban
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
                  uri: 'https://randomuser.me/api/portraits/men/76.jpg',
                }}
                style={styles.avatar}
              />

              <View>
                <Text style={styles.guestName}>
                  Ryan Cooper
                </Text>

                <Text style={styles.guestEmail}>
                  ryan@email.com
                </Text>
              </View>
            </View>

            <View style={styles.misconductBadge}>
              <Text
                style={styles.misconductText}
              >
                Misconduct
              </Text>
            </View>
          </View>

          <View style={styles.reasonBox}>
            <Ionicons
              name="warning-outline"
              size={18}
              color="#FF5C5C"
            />

            <Text style={styles.reasonText}>
              Property damage reported by
              housekeeping staff.
            </Text>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailBox}>
              <Ionicons
                name="calendar-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.detailText}>
                Blacklisted: 28 May 2026
              </Text>
            </View>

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
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryText}>
                Remove Ban
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ANALYTICS */}
        <Text style={styles.sectionTitle}>
          Restriction Analytics
        </Text>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsCard}>
            <Ionicons
              name="ban-outline"
              size={28}
              color="#FF5C5C"
            />

            <Text style={styles.analyticsValue}>
              18
            </Text>

            <Text style={styles.analyticsLabel}>
              Total Banned
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Ionicons
              name="warning-outline"
              size={28}
              color="#FFB020"
            />

            <Text style={styles.analyticsValue}>
              7
            </Text>

            <Text style={styles.analyticsLabel}>
              Fraud Cases
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <MaterialCommunityIcons
              name="shield-alert-outline"
              size={28}
              color="#FF5C5C"
            />

            <Text style={styles.analyticsValue}>
              5
            </Text>

            <Text style={styles.analyticsLabel}>
              Security Risks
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
    color: '#FFBABA',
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
      'rgba(255,255,255,0.16)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  badgeText: {
    color: '#fff',
    fontWeight: '800',
    marginLeft: 6,
  },

  topDescription: {
    color: '#FFD6D6',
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
    fontSize: 20,
    fontWeight: '700',
  },

  guestEmail: {
    color: '#777',
    marginTop: 6,
  },

  bannedBadge: {
    backgroundColor:
      'rgba(255,92,92,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  bannedText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  securityBadge: {
    backgroundColor:
      'rgba(255,176,32,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  securityText: {
    color: '#FFB020',
    fontWeight: '700',
  },

  misconductBadge: {
    backgroundColor:
      'rgba(255,92,92,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  misconductText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  reasonBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,92,92,0.08)',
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
    marginTop: 22,
    justifyContent: 'space-between',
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

  primaryBtn: {
    width: '47%',
    height: 58,
    borderRadius: 18,
    backgroundColor: '#FF5C5C',
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryText: {
    color: '#fff',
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
    fontSize: 24,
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