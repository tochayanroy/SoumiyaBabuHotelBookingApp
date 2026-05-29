import { useState } from 'react';
import {
  ImageBackground,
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
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const bookings = [
  {
    id: 1,
    hotel: 'Grand Luxury Resort',
    location: 'Santorini, Greece',
    date: '12 - 16 May',
    status: 'Upcoming',
    price: '$490',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop',
  },

  {
    id: 2,
    hotel: 'Ocean Paradise Hotel',
    location: 'Maldives',
    date: '20 - 24 Jun',
    status: 'Completed',
    price: '$620',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
  },

  {
    id: 3,
    hotel: 'Royal Palm Suites',
    location: 'Dubai, UAE',
    date: '04 - 07 Jul',
    status: 'Cancelled',
    price: '$390',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
  },
];

export default function MyBookingsScreen() {
  const [selectedTab, setSelectedTab] =
    useState('All');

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
            My Bookings
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons
              name="search"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* STATS CARD */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.statsCard}
        >
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              12
            </Text>

            <Text style={styles.statLabel}>
              Total
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              4
            </Text>

            <Text style={styles.statLabel}>
              Upcoming
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              8
            </Text>

            <Text style={styles.statLabel}>
              Completed
            </Text>
          </View>
        </LinearGradient>

        {/* FILTER TABS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
          }}
        >
          {[
            'All',
            'Upcoming',
            'Completed',
            'Cancelled',
          ].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabBtn,
                selectedTab === tab &&
                  styles.activeTab,
              ]}
              onPress={() =>
                setSelectedTab(tab)
              }
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab &&
                    styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* BOOKINGS */}
        <Text style={styles.sectionTitle}>
          Your Reservations
        </Text>

        {bookings.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.9}
            style={styles.bookingWrapper}
          >
            <ImageBackground
              source={{ uri: item.image }}
              style={styles.bookingCard}
              imageStyle={{
                borderRadius: 30,
              }}
            >
              <LinearGradient
                colors={[
                  'rgba(0,0,0,0.15)',
                  'rgba(0,0,0,0.92)',
                ]}
                style={styles.overlay}
              >
                {/* TOP */}
                <View style={styles.cardTop}>
                  <View
                    style={[
                      styles.statusBadge,
                      item.status ===
                        'Upcoming' &&
                        styles.upcomingBadge,
                      item.status ===
                        'Completed' &&
                        styles.completedBadge,
                      item.status ===
                        'Cancelled' &&
                        styles.cancelledBadge,
                    ]}
                  >
                    <Text
                      style={styles.statusText}
                    >
                      {item.status}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.iconCircle}
                  >
                    <Ionicons
                      name="ellipsis-horizontal"
                      size={20}
                      color="#fff"
                    />
                  </TouchableOpacity>
                </View>

                {/* HOTEL DETAILS */}
                <View>
                  <Text style={styles.hotelName}>
                    {item.hotel}
                  </Text>

                  <View
                    style={styles.locationRow}
                  >
                    <Ionicons
                      name="location-outline"
                      size={16}
                      color="#DDD"
                    />

                    <Text
                      style={
                        styles.locationText
                      }
                    >
                      {item.location}
                    </Text>
                  </View>

                  {/* BOOKING INFO */}
                  <View style={styles.infoRow}>
                    <View style={styles.infoBox}>
                      <Text
                        style={
                          styles.infoLabel
                        }
                      >
                        Stay Date
                      </Text>

                      <Text
                        style={
                          styles.infoValue
                        }
                      >
                        {item.date}
                      </Text>
                    </View>

                    <View style={styles.infoBox}>
                      <Text
                        style={
                          styles.infoLabel
                        }
                      >
                        Total Paid
                      </Text>

                      <Text
                        style={
                          styles.priceText
                        }
                      >
                        {item.price}
                      </Text>
                    </View>
                  </View>

                  {/* ACTION BUTTONS */}
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      style={styles.secondaryBtn}
                    >
                      <MaterialCommunityIcons
                        name="file-document-outline"
                        size={18}
                        color="#fff"
                      />

                      <Text
                        style={
                          styles.secondaryText
                        }
                      >
                        Invoice
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.primaryBtn}
                    >
                      <Text
                        style={
                          styles.primaryText
                        }
                      >
                        View Details
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </LinearGradient>
            </ImageBackground>
          </TouchableOpacity>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090B10',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
  },

  iconBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  statsCard: {
    marginHorizontal: 20,
    marginTop: 28,
    borderRadius: 30,
    paddingVertical: 28,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },

  statBox: {
    alignItems: 'center',
  },

  statNumber: {
    color: '#D4AF37',
    fontSize: 30,
    fontWeight: '800',
  },

  statLabel: {
    color: '#AAA',
    marginTop: 8,
  },

  divider: {
    width: 1,
    height: 50,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },

  tabBtn: {
    backgroundColor: '#151821',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 14,
    marginTop: 28,
  },

  activeTab: {
    backgroundColor: '#D4AF37',
  },

  tabText: {
    color: '#AAA',
    fontWeight: '600',
  },

  activeTabText: {
    color: '#111',
    fontWeight: '700',
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 20,
    paddingHorizontal: 20,
  },

  bookingWrapper: {
    paddingHorizontal: 20,
    marginBottom: 26,
  },

  bookingCard: {
    height: 360,
    justifyContent: 'flex-end',
  },

  overlay: {
    flex: 1,
    borderRadius: 30,
    justifyContent: 'space-between',
    padding: 22,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  statusBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  upcomingBadge: {
    backgroundColor:
      'rgba(212,175,55,0.18)',
  },

  completedBadge: {
    backgroundColor:
      'rgba(0,200,120,0.18)',
  },

  cancelledBadge: {
    backgroundColor:
      'rgba(255,80,80,0.18)',
  },

  statusText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },

  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  hotelName: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  locationText: {
    color: '#DDD',
    marginLeft: 6,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  infoBox: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    width: '48%',
    borderRadius: 20,
    padding: 16,
  },

  infoLabel: {
    color: '#AAA',
    fontSize: 12,
  },

  infoValue: {
    color: '#fff',
    fontWeight: '700',
    marginTop: 10,
  },

  priceText: {
    color: '#D4AF37',
    fontWeight: '800',
    marginTop: 10,
    fontSize: 20,
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  secondaryBtn: {
    width: '38%',
    backgroundColor: '#151821',
    borderRadius: 18,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  secondaryText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },

  primaryBtn: {
    width: '58%',
    backgroundColor: '#D4AF37',
    borderRadius: 18,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryText: {
    color: '#111',
    fontWeight: '800',
    fontSize: 15,
  },
});