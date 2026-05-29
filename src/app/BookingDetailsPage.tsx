import {
  Dimensions,
  Image,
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

export default function BookingDetailsScreen() {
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
            Booking Details
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons
              name="share-social-outline"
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
          <View style={styles.topRow}>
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

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                Confirmed
              </Text>
            </View>
          </View>

          {/* BOOKING ID */}
          <View style={styles.bookingIdCard}>
            <Text style={styles.bookingIdLabel}>
              Booking ID
            </Text>

            <Text style={styles.bookingId}>
              HTL-984532
            </Text>
          </View>
        </LinearGradient>

        {/* QR CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.qrCard}
        >
          <Text style={styles.qrTitle}>
            Smart Check-In QR
          </Text>

          <Text style={styles.qrSubtitle}>
            Show this QR at hotel reception
          </Text>

          <View style={styles.qrContainer}>
            <Image
              source={{
                uri: 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=HTL-984532',
              }}
              style={styles.qrImage}
            />
          </View>

          <Text style={styles.scanText}>
            Scan for reservation verification
          </Text>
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

            <Text style={styles.goldValue}>
              Confirmed
            </Text>
          </View>
        </View>

        {/* PAYMENT SUMMARY */}
        <Text style={styles.sectionTitle}>
          Payment Summary
        </Text>

        <View style={styles.paymentCard}>
          <View style={styles.row}>
            <Text style={styles.label}>
              Room Price
            </Text>

            <Text style={styles.value}>
              $450
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Service Fee
            </Text>

            <Text style={styles.value}>
              $25
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Tax
            </Text>

            <Text style={styles.value}>
              $15
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.totalLabel}>
              Total Paid
            </Text>

            <Text style={styles.totalValue}>
              $490
            </Text>
          </View>
        </View>

        {/* ACTION BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.secondaryBtn}
          >
            <MaterialCommunityIcons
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
              Contact Hotel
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

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  hotelCard: {
    marginTop: 28,
    borderRadius: 30,
    padding: 24,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
    color: '#AAA',
    marginLeft: 6,
  },

  statusBadge: {
    backgroundColor:
      'rgba(212,175,55,0.18)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  statusText: {
    color: '#D4AF37',
    fontWeight: '700',
  },

  bookingIdCard: {
    backgroundColor: '#151821',
    borderRadius: 22,
    padding: 18,
    marginTop: 24,
    alignItems: 'center',
  },

  bookingIdLabel: {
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

  qrCard: {
    marginTop: 30,
    borderRadius: 34,
    padding: 28,
    alignItems: 'center',
  },

  qrTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
  },

  qrSubtitle: {
    color: '#FFF5D1',
    marginTop: 10,
    fontSize: 14,
  },

  qrContainer: {
    width: 240,
    height: 240,
    backgroundColor: '#fff',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  qrImage: {
    width: 200,
    height: 200,
  },

  scanText: {
    color: '#fff',
    marginTop: 18,
    fontWeight: '600',
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 34,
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

  goldValue: {
    color: '#D4AF37',
    fontWeight: '800',
    width: width * 0.45,
    textAlign: 'right',
  },

  paymentCard: {
    backgroundColor: '#151821',
    borderRadius: 28,
    padding: 24,
  },

  divider: {
    height: 1,
    backgroundColor:
      'rgba(255,255,255,0.08)',
    marginVertical: 16,
  },

  totalLabel: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },

  totalValue: {
    color: '#D4AF37',
    fontSize: 24,
    fontWeight: '800',
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 34,
  },

  secondaryBtn: {
    width: '38%',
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
    width: '58%',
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