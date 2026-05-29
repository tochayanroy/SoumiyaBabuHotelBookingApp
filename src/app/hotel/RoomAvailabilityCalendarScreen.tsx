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
  Feather,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function RoomAvailabilityCalendarScreen() {
  const [selectedDate, setSelectedDate] =
    useState(12);

  const dates = [
    { day: 'MON', date: 10 },
    { day: 'TUE', date: 11 },
    { day: 'WED', date: 12 },
    { day: 'THU', date: 13 },
    { day: 'FRI', date: 14 },
    { day: 'SAT', date: 15 },
    { day: 'SUN', date: 16 },
  ];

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
            Availability Calendar
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="calendar"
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
                Hotel Occupancy
              </Text>

              <Text style={styles.topTitle}>
                92 Rooms Free
              </Text>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="bed-outline"
                size={18}
                color="#111"
              />

              <Text style={styles.badgeText}>
                Live
              </Text>
            </View>
          </View>

          <Text style={styles.topDescription}>
            Track room availability,
            occupancy, maintenance, and
            reservations in real time.
          </Text>
        </LinearGradient>

        {/* MONTH */}
        <View style={styles.monthRow}>
          <TouchableOpacity style={styles.monthBtn}>
            <Ionicons
              name="chevron-back"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.monthText}>
            June 2026
          </Text>

          <TouchableOpacity style={styles.monthBtn}>
            <Ionicons
              name="chevron-forward"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* DATE LIST */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 26 }}
        >
          {dates.map((item, index) => {
            const active =
              selectedDate === item.date;

            return (
              <TouchableOpacity
                key={index}
                onPress={() =>
                  setSelectedDate(item.date)
                }
                style={[
                  styles.dateCard,
                  active &&
                    styles.activeDateCard,
                ]}
              >
                <Text
                  style={[
                    styles.dateDay,
                    active &&
                      styles.activeDateText,
                  ]}
                >
                  {item.day}
                </Text>

                <Text
                  style={[
                    styles.dateNumber,
                    active &&
                      styles.activeDateText,
                  ]}
                >
                  {item.date}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* LEGEND */}
        <Text style={styles.sectionTitle}>
          Room Status
        </Text>

        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: '#00D26A' },
              ]}
            />

            <Text style={styles.legendText}>
              Available
            </Text>
          </View>

          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: '#FFB020' },
              ]}
            />

            <Text style={styles.legendText}>
              Occupied
            </Text>
          </View>

          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                { backgroundColor: '#FF5C5C' },
              ]}
            />

            <Text style={styles.legendText}>
              Maintenance
            </Text>
          </View>
        </View>

        {/* ROOM LIST */}
        <Text style={styles.sectionTitle}>
          Rooms Overview
        </Text>

        {/* ROOM 1 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.roomCard}
        >
          <View style={styles.roomTop}>
            <View style={styles.roomLeft}>
              <View style={styles.roomIcon}>
                <Ionicons
                  name="bed-outline"
                  size={24}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.roomName}>
                  Deluxe Suite
                </Text>

                <Text style={styles.roomNumber}>
                  Room 504
                </Text>
              </View>
            </View>

            <View style={styles.availableBadge}>
              <Text style={styles.availableText}>
                Available
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Ionicons
                name="people-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                2 Guests
              </Text>
            </View>

            <View style={styles.infoBox}>
              <Ionicons
                name="cash-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                $220/Night
              </Text>
            </View>

            <View style={styles.infoBox}>
              <Ionicons
                name="wifi-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                WiFi
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* ROOM 2 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.roomCard}
        >
          <View style={styles.roomTop}>
            <View style={styles.roomLeft}>
              <View style={styles.roomIcon}>
                <Ionicons
                  name="bed-outline"
                  size={24}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.roomName}>
                  Executive Room
                </Text>

                <Text style={styles.roomNumber}>
                  Room 302
                </Text>
              </View>
            </View>

            <View style={styles.occupiedBadge}>
              <Text style={styles.occupiedText}>
                Occupied
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Ionicons
                name="people-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                3 Guests
              </Text>
            </View>

            <View style={styles.infoBox}>
              <Ionicons
                name="cash-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                $180/Night
              </Text>
            </View>

            <View style={styles.infoBox}>
              <Ionicons
                name="tv-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                Smart TV
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* ROOM 3 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.roomCard}
        >
          <View style={styles.roomTop}>
            <View style={styles.roomLeft}>
              <View style={styles.roomIcon}>
                <Ionicons
                  name="bed-outline"
                  size={24}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.roomName}>
                  Presidential Suite
                </Text>

                <Text style={styles.roomNumber}>
                  Room 801
                </Text>
              </View>
            </View>

            <View style={styles.maintenanceBadge}>
              <Text
                style={styles.maintenanceText}
              >
                Maintenance
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Ionicons
                name="people-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                5 Guests
              </Text>
            </View>

            <View style={styles.infoBox}>
              <Ionicons
                name="cash-outline"
                size={16}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                $450/Night
              </Text>
            </View>

            <View style={styles.infoBox}>
              <MaterialCommunityIcons
                name="silverware-fork-knife"
                size={15}
                color="#D4AF37"
              />

              <Text style={styles.infoText}>
                Dining
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* ANALYTICS */}
        <Text style={styles.sectionTitle}>
          Occupancy Analytics
        </Text>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsCard}>
            <Text style={styles.analyticsValue}>
              92%
            </Text>

            <Text style={styles.analyticsLabel}>
              Occupancy Rate
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Text style={styles.analyticsValue}>
              128
            </Text>

            <Text style={styles.analyticsLabel}>
              Total Rooms
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Text style={styles.analyticsValue}>
              36
            </Text>

            <Text style={styles.analyticsLabel}>
              Bookings Today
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
    fontSize: 21,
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

  monthRow: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  monthBtn: {
    width: 48,
    height: 48,
    borderRadius: 18,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
  },

  monthText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  dateCard: {
    width: 82,
    height: 110,
    borderRadius: 28,
    backgroundColor: '#151821',
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeDateCard: {
    backgroundColor: '#D4AF37',
  },

  dateDay: {
    color: '#888',
    fontWeight: '600',
    marginBottom: 10,
  },

  dateNumber: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },

  activeDateText: {
    color: '#111',
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    marginBottom: 12,
  },

  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },

  legendText: {
    color: '#AAA',
    fontSize: 14,
  },

  roomCard: {
    borderRadius: 30,
    padding: 22,
    marginBottom: 18,
  },

  roomTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  roomLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  roomIcon: {
    width: 62,
    height: 62,
    borderRadius: 22,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  roomName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  roomNumber: {
    color: '#777',
    marginTop: 6,
  },

  availableBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  availableText: {
    color: '#00D26A',
    fontWeight: '700',
  },

  occupiedBadge: {
    backgroundColor:
      'rgba(255,176,32,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  occupiedText: {
    color: '#FFB020',
    fontWeight: '700',
  },

  maintenanceBadge: {
    backgroundColor:
      'rgba(255,92,92,0.14)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  maintenanceText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 22,
  },

  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151821',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    marginRight: 10,
    marginBottom: 10,
  },

  infoText: {
    color: '#DDD',
    marginLeft: 6,
    fontSize: 13,
  },

  analyticsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  analyticsCard: {
    width: width * 0.27,
    backgroundColor: '#151821',
    borderRadius: 26,
    paddingVertical: 24,
    alignItems: 'center',
  },

  analyticsValue: {
    color: '#D4AF37',
    fontSize: 28,
    fontWeight: '800',
  },

  analyticsLabel: {
    color: '#888',
    marginTop: 10,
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