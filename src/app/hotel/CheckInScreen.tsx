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

export default function CheckInScreen() {
  const [roomNumber, setRoomNumber] =
    useState('504');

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
            Guest Check-In
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="more-vertical"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* CHECK-IN STATUS */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.topCard}
        >
          <View style={styles.topRow}>
            <View>
              <Text style={styles.topLabel}>
                Check-In Status
              </Text>

              <Text style={styles.topValue}>
                Ready
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color="#111"
              />

              <Text style={styles.statusText}>
                Verified
              </Text>
            </View>
          </View>

          <Text style={styles.bookingId}>
            Booking ID: HTL-984532
          </Text>
        </LinearGradient>

        {/* GUEST PROFILE */}
        <Text style={styles.sectionTitle}>
          Guest Profile
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <FontAwesome5
                name="user"
                size={24}
                color="#D4AF37"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.guestName}>
                Soumya Roy
              </Text>

              <Text style={styles.guestEmail}>
                soumya@email.com
              </Text>

              <Text style={styles.guestPhone}>
                +91 9876543210
              </Text>
            </View>

            <TouchableOpacity
              style={styles.callBtn}
            >
              <Ionicons
                name="call-outline"
                size={20}
                color="#111"
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* ROOM ASSIGNMENT */}
        <Text style={styles.sectionTitle}>
          Room Assignment
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.roomGrid}>
            <View style={styles.roomInfo}>
              <Text style={styles.infoLabel}>
                Room Type
              </Text>

              <Text style={styles.infoValue}>
                Deluxe Suite
              </Text>
            </View>

            <View style={styles.roomInfo}>
              <Text style={styles.infoLabel}>
                Floor
              </Text>

              <Text style={styles.infoValue}>
                5th Floor
              </Text>
            </View>
          </View>

          <Text style={styles.inputLabel}>
            Assigned Room Number
          </Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="bed-outline"
              size={22}
              color="#D4AF37"
            />

            <TextInput
              value={roomNumber}
              onChangeText={setRoomNumber}
              placeholder="Room Number"
              placeholderTextColor="#777"
              style={styles.input}
            />
          </View>

          <TouchableOpacity
            style={styles.roomBtn}
          >
            <Text style={styles.roomBtnText}>
              View Available Rooms
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* STAY DETAILS */}
        <Text style={styles.sectionTitle}>
          Stay Details
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.detailsGrid}>
            <View style={styles.detailCard}>
              <Ionicons
                name="calendar-outline"
                size={22}
                color="#D4AF37"
              />

              <Text style={styles.detailTitle}>
                Check In
              </Text>

              <Text style={styles.detailValue}>
                12 May 2026
              </Text>
            </View>

            <View style={styles.detailCard}>
              <Ionicons
                name="calendar-clear-outline"
                size={22}
                color="#D4AF37"
              />

              <Text style={styles.detailTitle}>
                Check Out
              </Text>

              <Text style={styles.detailValue}>
                16 May 2026
              </Text>
            </View>

            <View style={styles.detailCard}>
              <Ionicons
                name="moon-outline"
                size={22}
                color="#D4AF37"
              />

              <Text style={styles.detailTitle}>
                Nights
              </Text>

              <Text style={styles.detailValue}>
                4 Nights
              </Text>
            </View>

            <View style={styles.detailCard}>
              <Ionicons
                name="people-outline"
                size={22}
                color="#D4AF37"
              />

              <Text style={styles.detailTitle}>
                Guests
              </Text>

              <Text style={styles.detailValue}>
                2 Adults
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* ID VERIFICATION */}
        <Text style={styles.sectionTitle}>
          ID Verification
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.idCard}>
            <MaterialCommunityIcons
              name="card-account-details-outline"
              size={26}
              color="#D4AF37"
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.idTitle}>
                Government ID Uploaded
              </Text>

              <Text style={styles.idSubtitle}>
                Passport verified successfully
              </Text>
            </View>

            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>
                VERIFIED
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* PAYMENT STATUS */}
        <Text style={styles.sectionTitle}>
          Payment Status
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>
              Total Amount
            </Text>

            <Text style={styles.paymentValue}>
              $490
            </Text>
          </View>

          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>
              Payment Method
            </Text>

            <Text style={styles.paymentMethod}>
              Visa Card
            </Text>
          </View>

          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>
              Status
            </Text>

            <Text style={styles.paidText}>
              Paid
            </Text>
          </View>
        </LinearGradient>

        {/* QR SCAN */}
        <Text style={styles.sectionTitle}>
          QR Verification
        </Text>

        <TouchableOpacity>
          <LinearGradient
            colors={['#1A1D24', '#111318']}
            style={styles.qrCard}
          >
            <View style={styles.qrCircle}>
              <Ionicons
                name="qr-code-outline"
                size={44}
                color="#D4AF37"
              />
            </View>

            <Text style={styles.qrTitle}>
              Scan Booking QR
            </Text>

            <Text style={styles.qrSubtitle}>
              Verify guest booking instantly
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* ACTION BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.cancelBtn}
          >
            <Text style={styles.cancelText}>
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.confirmBtn}
          >
            <Ionicons
              name="checkmark-circle"
              size={20}
              color="#111"
            />

            <Text style={styles.confirmText}>
              Complete Check-In
            </Text>
          </TouchableOpacity>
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

  topValue: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '800',
    marginTop: 10,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  statusText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 6,
  },

  bookingId: {
    color: '#FFF7DA',
    marginTop: 18,
    fontSize: 15,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  card: {
    borderRadius: 30,
    padding: 24,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  guestName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  guestEmail: {
    color: '#888',
    marginTop: 6,
  },

  guestPhone: {
    color: '#AAA',
    marginTop: 6,
  },

  callBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },

  roomGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  roomInfo: {
    width: '48%',
    backgroundColor: '#151821',
    borderRadius: 22,
    padding: 18,
  },

  infoLabel: {
    color: '#777',
    fontSize: 13,
  },

  infoValue: {
    color: '#fff',
    fontWeight: '700',
    marginTop: 8,
    fontSize: 15,
  },

  inputLabel: {
    color: '#AAA',
    marginTop: 24,
    marginBottom: 12,
    fontSize: 14,
  },

  inputContainer: {
    backgroundColor: '#151821',
    borderRadius: 22,
    paddingHorizontal: 18,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
  },

  input: {
    flex: 1,
    color: '#fff',
    marginLeft: 12,
    fontSize: 16,
  },

  roomBtn: {
    marginTop: 20,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
  },

  roomBtnText: {
    color: '#D4AF37',
    fontWeight: '700',
  },

  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  detailCard: {
    width: '48%',
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
  },

  detailTitle: {
    color: '#888',
    marginTop: 14,
    fontSize: 13,
  },

  detailValue: {
    color: '#fff',
    fontWeight: '700',
    marginTop: 8,
    fontSize: 15,
  },

  idCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151821',
    borderRadius: 22,
    padding: 18,
  },

  idTitle: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 14,
  },

  idSubtitle: {
    color: '#888',
    marginLeft: 14,
    marginTop: 6,
  },

  verifiedBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },

  verifiedText: {
    color: '#00D26A',
    fontWeight: '800',
    fontSize: 11,
  },

  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  paymentLabel: {
    color: '#888',
    fontSize: 15,
  },

  paymentValue: {
    color: '#D4AF37',
    fontSize: 24,
    fontWeight: '800',
  },

  paymentMethod: {
    color: '#fff',
    fontWeight: '700',
  },

  paidText: {
    color: '#00D26A',
    fontWeight: '800',
  },

  qrCard: {
    borderRadius: 30,
    paddingVertical: 34,
    alignItems: 'center',
  },

  qrCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  qrTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 20,
  },

  qrSubtitle: {
    color: '#888',
    marginTop: 10,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 34,
  },

  cancelBtn: {
    width: '32%',
    backgroundColor: '#222833',
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: 'center',
  },

  cancelText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  confirmBtn: {
    width: '64%',
    backgroundColor: '#D4AF37',
    paddingVertical: 18,
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  confirmText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
    fontSize: 15,
  },
});