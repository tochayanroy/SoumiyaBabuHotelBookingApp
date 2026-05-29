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
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ConfirmReservationScreen() {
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
            Reservation Confirmed
          </Text>

          <View style={styles.emptyBox} />
        </View>

        {/* SUCCESS CARD */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.successCard}
        >
          <View style={styles.successIcon}>
            <Ionicons
              name="checkmark"
              size={42}
              color="#111"
            />
          </View>

          <Text style={styles.successTitle}>
            Booking Successful 🎉
          </Text>

          <Text style={styles.successText}>
            Your luxury stay has been successfully
            reserved. We hope you enjoy an
            unforgettable premium experience.
          </Text>

          <View style={styles.bookingIdBox}>
            <Text style={styles.bookingLabel}>
              Booking ID
            </Text>

            <Text style={styles.bookingId}>
              HTL-984532
            </Text>
          </View>
        </LinearGradient>

        {/* RESERVATION DETAILS */}
        <Text style={styles.sectionTitle}>
          Reservation Details
        </Text>

        <View style={styles.detailsCard}>
          <View style={styles.row}>
            <Text style={styles.label}>
              Guest Name
            </Text>

            <Text style={styles.value}>
              Soumya Roy
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Hotel
            </Text>

            <Text style={styles.value}>
              Grand Luxury Resort
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Location
            </Text>

            <Text style={styles.value}>
              Santorini, Greece
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Booking ID
            </Text>

            <Text style={styles.valueGold}>
              HTL-984532
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Check In
            </Text>

            <Text style={styles.value}>
              12 May 2026
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Check Out
            </Text>

            <Text style={styles.value}>
              16 May 2026
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Guests
            </Text>

            <Text style={styles.value}>
              2 Adults, 1 Child
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Room Type
            </Text>

            <Text style={styles.value}>
              Deluxe Suite
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Payment Method
            </Text>

            <Text style={styles.value}>
              Visa Card
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Reservation Status
            </Text>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                Confirmed
              </Text>
            </View>
          </View>
        </View>

        {/* PAYMENT SUMMARY */}
        <Text style={styles.sectionTitle}>
          Payment Summary
        </Text>

        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.paymentCard}
        >
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>
              Room Price
            </Text>

            <Text style={styles.paymentValue}>
              $450
            </Text>
          </View>

          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>
              Service Fee
            </Text>

            <Text style={styles.paymentValue}>
              $25
            </Text>
          </View>

          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>
              Tax
            </Text>

            <Text style={styles.paymentValue}>
              $15
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.paymentRow}>
            <Text style={styles.totalLabel}>
              Total Paid
            </Text>

            <Text style={styles.totalValue}>
              $490
            </Text>
          </View>
        </LinearGradient>

        {/* INFO CARD */}
        <View style={styles.infoCard}>
          <MaterialCommunityIcons
            name="information-outline"
            size={22}
            color="#D4AF37"
          />

          <Text style={styles.infoText}>
            A confirmation email has been sent to
            your registered email address.
          </Text>
        </View>

        {/* BUTTONS */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={styles.secondaryBtn}
          >
            <Ionicons
              name="download-outline"
              size={20}
              color="#fff"
            />

            <Text style={styles.secondaryText}>
              Invoice
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
          >
            <Text style={styles.primaryText}>
              Back To Home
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
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#151821',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyBox: {
    width: 48,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  successCard: {
    marginTop: 30,
    borderRadius: 34,
    padding: 28,
    alignItems: 'center',
  },

  successIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },

  successTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 24,
  },

  successText: {
    color: '#AAA',
    textAlign: 'center',
    lineHeight: 26,
    marginTop: 14,
    fontSize: 15,
  },

  bookingIdBox: {
    backgroundColor: '#151821',
    marginTop: 24,
    width: '100%',
    borderRadius: 22,
    padding: 18,
    alignItems: 'center',
  },

  bookingLabel: {
    color: '#777',
    fontSize: 13,
  },

  bookingId: {
    color: '#D4AF37',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 8,
    letterSpacing: 1,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 32,
    marginBottom: 18,
  },

  detailsCard: {
    backgroundColor: '#151821',
    borderRadius: 28,
    padding: 24,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  label: {
    color: '#777',
    fontSize: 15,
  },

  value: {
    color: '#fff',
    fontWeight: '600',
    width: width * 0.45,
    textAlign: 'right',
  },

  valueGold: {
    color: '#D4AF37',
    fontWeight: '800',
    width: width * 0.45,
    textAlign: 'right',
  },

  statusBadge: {
    backgroundColor: 'rgba(212,175,55,0.18)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
  },

  statusText: {
    color: '#D4AF37',
    fontWeight: '700',
    fontSize: 13,
  },

  paymentCard: {
    borderRadius: 30,
    padding: 24,
  },

  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  paymentLabel: {
    color: '#FFF4CF',
    fontSize: 15,
  },

  paymentValue: {
    color: '#fff',
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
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

  infoCard: {
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 20,
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoText: {
    color: '#AAA',
    marginLeft: 12,
    flex: 1,
    lineHeight: 22,
  },

  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 34,
  },

  secondaryBtn: {
    width: '32%',
    backgroundColor: '#151821',
    borderRadius: 22,
    paddingVertical: 18,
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
    width: '64%',
    backgroundColor: '#D4AF37',
    borderRadius: 22,
    paddingVertical: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  primaryText: {
    color: '#111',
    fontWeight: '800',
    fontSize: 16,
  },
});