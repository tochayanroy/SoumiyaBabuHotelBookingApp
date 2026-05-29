import { useState } from 'react';
import {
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
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function BookingScreen() {
  const [selectedRoom, setSelectedRoom] =
    useState('Deluxe');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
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
            Reservation
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons
              name="notifications-outline"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* HOTEL CARD */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.hotelCard}
        >
          <View>
            <Text style={styles.hotelName}>
              Grand Luxury Resort
            </Text>

            <View style={styles.locationRow}>
              <Ionicons
                name="location-outline"
                size={16}
                color="#AAA"
              />

              <Text style={styles.locationText}>
                Santorini, Greece
              </Text>
            </View>
          </View>

          <View style={styles.ratingBox}>
            <Ionicons
              name="star"
              size={14}
              color="#FFD700"
            />

            <Text style={styles.ratingText}>
              4.9
            </Text>
          </View>
        </LinearGradient>

        {/* CHECK IN / OUT */}
        <Text style={styles.sectionTitle}>
          Stay Details
        </Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.dateCard}>
            <Text style={styles.cardLabel}>
              Check In
            </Text>

            <Text style={styles.cardValue}>
              12 May
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dateCard}>
            <Text style={styles.cardLabel}>
              Check Out
            </Text>

            <Text style={styles.cardValue}>
              16 May
            </Text>
          </TouchableOpacity>
        </View>

        {/* GUESTS */}
        <View style={styles.singleCard}>
          <Text style={styles.cardLabel}>
            Guests
          </Text>

          <View style={styles.guestRow}>
            <View style={styles.guestBox}>
              <Text style={styles.guestNumber}>
                2
              </Text>

              <Text style={styles.guestLabel}>
                Adults
              </Text>
            </View>

            <View style={styles.guestBox}>
              <Text style={styles.guestNumber}>
                1
              </Text>

              <Text style={styles.guestLabel}>
                Child
              </Text>
            </View>

            <View style={styles.guestBox}>
              <Text style={styles.guestNumber}>
                1
              </Text>

              <Text style={styles.guestLabel}>
                Room
              </Text>
            </View>
          </View>
        </View>

        {/* ROOM TYPE */}
        <Text style={styles.sectionTitle}>
          Room Type
        </Text>

        <View style={styles.roomContainer}>
          {['Deluxe', 'Suite', 'Premium'].map(
            (room) => (
              <TouchableOpacity
                key={room}
                style={[
                  styles.roomCard,
                  selectedRoom === room &&
                    styles.activeRoom,
                ]}
                onPress={() =>
                  setSelectedRoom(room)
                }
              >
                <Text
                  style={[
                    styles.roomText,
                    selectedRoom === room &&
                      styles.activeRoomText,
                  ]}
                >
                  {room}
                </Text>
              </TouchableOpacity>
            )
          )}
        </View>

        {/* USER INFO */}
        <Text style={styles.sectionTitle}>
          Guest Information
        </Text>

        <View style={styles.inputCard}>
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#777"
            style={styles.input}
          />
        </View>

        <View style={styles.inputCard}>
          <TextInput
            placeholder="Email Address"
            placeholderTextColor="#777"
            style={styles.input}
          />
        </View>

        <View style={styles.inputCard}>
          <TextInput
            placeholder="Phone Number"
            placeholderTextColor="#777"
            style={styles.input}
            keyboardType="phone-pad"
          />
        </View>

        {/* PAYMENT */}
        <Text style={styles.sectionTitle}>
          Payment Method
        </Text>

        <TouchableOpacity style={styles.paymentCard}>
          <View style={styles.paymentLeft}>
            <MaterialCommunityIcons
              name="credit-card-outline"
              size={24}
              color="#D4AF37"
            />

            <Text style={styles.paymentText}>
              Credit / Debit Card
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={20}
            color="#888"
          />
        </TouchableOpacity>

        {/* PRICE SUMMARY */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.summaryCard}
        >
          <Text style={styles.summaryTitle}>
            Booking Summary
          </Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Room Price
            </Text>

            <Text style={styles.summaryValue}>
              $450
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Service Fee
            </Text>

            <Text style={styles.summaryValue}>
              $25
            </Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>
              Total
            </Text>

            <Text style={styles.totalValue}>
              $475
            </Text>
          </View>
        </LinearGradient>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* BOTTOM BUTTON */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.confirmBtn}
        >
          <Text style={styles.confirmText}>
            Confirm Reservation
          </Text>
        </TouchableOpacity>
      </View>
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
    paddingHorizontal: 22,
    paddingTop: 16,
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

  hotelCard: {
    marginHorizontal: 20,
    marginTop: 28,
    borderRadius: 28,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  hotelName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  locationText: {
    color: '#AAA',
    marginLeft: 6,
  },

  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
  },

  ratingText: {
    color: '#fff',
    marginLeft: 5,
    fontWeight: '700',
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 32,
    marginBottom: 18,
    paddingHorizontal: 22,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },

  dateCard: {
    width: '48%',
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 22,
  },

  cardLabel: {
    color: '#777',
    fontSize: 14,
  },

  cardValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 10,
  },

  singleCard: {
    backgroundColor: '#151821',
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: 26,
    padding: 22,
  },

  guestRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  guestBox: {
    alignItems: 'center',
  },

  guestNumber: {
    color: '#D4AF37',
    fontSize: 28,
    fontWeight: '800',
  },

  guestLabel: {
    color: '#AAA',
    marginTop: 6,
  },

  roomContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },

  roomCard: {
    width: '31%',
    backgroundColor: '#151821',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
  },

  activeRoom: {
    backgroundColor: '#D4AF37',
  },

  roomText: {
    color: '#fff',
    fontWeight: '600',
  },

  activeRoomText: {
    color: '#111',
    fontWeight: '700',
  },

  inputCard: {
    backgroundColor: '#151821',
    marginHorizontal: 20,
    borderRadius: 20,
    marginBottom: 16,
    paddingHorizontal: 18,
  },

  input: {
    color: '#fff',
    height: 58,
  },

  paymentCard: {
    backgroundColor: '#151821',
    marginHorizontal: 20,
    borderRadius: 22,
    padding: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentText: {
    color: '#fff',
    marginLeft: 14,
    fontSize: 16,
    fontWeight: '600',
  },

  summaryCard: {
    marginHorizontal: 20,
    marginTop: 34,
    borderRadius: 30,
    padding: 24,
  },

  summaryTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 24,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  summaryLabel: {
    color: '#FFF5D1',
    fontSize: 15,
  },

  summaryValue: {
    color: '#fff',
    fontWeight: '700',
  },

  summaryDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginVertical: 16,
  },

  totalLabel: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },

  totalValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },

  bottomBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 18,
    backgroundColor: '#151821',
    borderRadius: 28,
    padding: 18,
  },

  confirmBtn: {
    backgroundColor: '#D4AF37',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
  },

  confirmText: {
    color: '#111',
    fontWeight: '800',
    fontSize: 16,
  },
});