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
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function HotelBookingDetailsScreen() {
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
            <Feather
              name="more-vertical"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* STATUS CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.statusCard}
        >
          <View style={styles.statusTop}>
            <View>
              <Text style={styles.statusLabel}>
                Booking Status
              </Text>

              <Text style={styles.statusValue}>
                Confirmed
              </Text>
            </View>

            <View style={styles.confirmBadge}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color="#111"
              />

              <Text style={styles.confirmText}>
                Active
              </Text>
            </View>
          </View>

          <Text style={styles.bookingId}>
            Booking ID: HTL-984532
          </Text>
        </LinearGradient>

        {/* GUEST INFO */}
        <Text style={styles.sectionTitle}>
          Guest Information
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.guestRow}>
            <View style={styles.avatar}>
              <FontAwesome5
                name="user"
                size={22}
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

          <View style={styles.infoGrid}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>
                Phone
              </Text>

              <Text style={styles.infoValue}>
                +91 9876543210
              </Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>
                Guests
              </Text>

              <Text style={styles.infoValue}>
                2 Adults
              </Text>
            </View>
          </View>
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
                name="bed-outline"
                size={22}
                color="#D4AF37"
              />

              <Text style={styles.detailTitle}>
                Room Type
              </Text>

              <Text style={styles.detailValue}>
                Deluxe Suite
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* PAYMENT INFO */}
        <Text style={styles.sectionTitle}>
          Payment Information
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.paymentRow}>
            <Text style={styles.paymentLabel}>
              Room Charges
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
              Tax & VAT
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

          <View style={styles.paymentMethod}>
            <MaterialCommunityIcons
              name="credit-card-outline"
              size={22}
              color="#D4AF37"
            />

            <Text style={styles.paymentMethodText}>
              Visa Card •••• 4589
            </Text>
          </View>
        </LinearGradient>

        {/* SPECIAL REQUEST */}
        <Text style={styles.sectionTitle}>
          Special Request
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.requestCard}
        >
          <MaterialCommunityIcons
            name="message-text-outline"
            size={24}
            color="#D4AF37"
          />

          <Text style={styles.requestText}>
            Guest requested early check-in and
            airport pickup service.
          </Text>
        </LinearGradient>

        {/* QR SECTION */}
        <Text style={styles.sectionTitle}>
          Booking QR Verification
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.qrCard}
        >
          <View style={styles.fakeQr}>
            <View style={styles.qrRow}>
              <View style={styles.qrBox} />
              <View style={styles.qrSmall} />
              <View style={styles.qrBox} />
              <View style={styles.qrSmall} />
            </View>

            <View style={styles.qrRow}>
              <View style={styles.qrSmall} />
              <View style={styles.qrBox} />
              <View style={styles.qrSmall} />
              <View style={styles.qrBox} />
            </View>

            <View style={styles.qrRow}>
              <View style={styles.qrBox} />
              <View style={styles.qrSmall} />
              <View style={styles.qrBox} />
              <View style={styles.qrSmall} />
            </View>

            <View style={styles.qrRow}>
              <View style={styles.qrSmall} />
              <View style={styles.qrBox} />
              <View style={styles.qrSmall} />
              <View style={styles.qrBox} />
            </View>
          </View>

          <Text style={styles.qrText}>
            Scan this QR during check-in
          </Text>
        </LinearGradient>

        {/* ACTION BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.rejectBtn}
          >
            <Text style={styles.rejectText}>
              Cancel Booking
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.approveBtn}
          >
            <Ionicons
              name="checkmark-circle"
              size={20}
              color="#111"
            />

            <Text style={styles.approveText}>
              Check In Guest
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

  statusCard: {
    marginTop: 30,
    borderRadius: 32,
    padding: 28,
  },

  statusTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusLabel: {
    color: '#FFF7DA',
    fontSize: 15,
  },

  statusValue: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '800',
    marginTop: 10,
  },

  confirmBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  confirmText: {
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

  guestRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 62,
    height: 62,
    borderRadius: 22,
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

  callBtn: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },

  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  infoBox: {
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
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },

  divider: {
    height: 1,
    backgroundColor:
      'rgba(255,255,255,0.08)',
    marginVertical: 14,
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

  paymentMethod: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151821',
    borderRadius: 20,
    padding: 16,
  },

  paymentMethodText: {
    color: '#fff',
    marginLeft: 10,
    fontWeight: '600',
  },

  requestCard: {
    borderRadius: 28,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  requestText: {
    color: '#DDD',
    marginLeft: 14,
    flex: 1,
    lineHeight: 24,
  },

  qrCard: {
    borderRadius: 32,
    paddingVertical: 34,
    alignItems: 'center',
  },

  fakeQr: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 20,
  },

  qrRow: {
    flexDirection: 'row',
  },

  qrBox: {
    width: 28,
    height: 28,
    backgroundColor: '#111',
    margin: 4,
  },

  qrSmall: {
    width: 14,
    height: 14,
    backgroundColor: '#111',
    margin: 11,
  },

  qrText: {
    color: '#AAA',
    marginTop: 18,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 34,
  },

  rejectBtn: {
    width: '36%',
    backgroundColor: '#222833',
    paddingVertical: 18,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },

  rejectText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  approveBtn: {
    width: '60%',
    backgroundColor: '#D4AF37',
    paddingVertical: 18,
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  approveText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
    fontSize: 15,
  },
});