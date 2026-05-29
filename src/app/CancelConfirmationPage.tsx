import {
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

export default function CancelConfirmationScreen() {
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
            Cancellation Complete
          </Text>

          <View style={styles.emptyBox} />
        </View>

        {/* SUCCESS CARD */}
        <LinearGradient
          colors={['#1F1414', '#140D0D']}
          style={styles.successCard}
        >
          <View style={styles.successIcon}>
            <Ionicons
              name="close"
              size={42}
              color="#fff"
            />
          </View>

          <Text style={styles.successTitle}>
            Booking Cancelled
          </Text>

          <Text style={styles.successText}>
            Your reservation has been successfully
            cancelled. Refund processing has been
            initiated according to the hotel
            cancellation policy.
          </Text>

          <View style={styles.bookingBox}>
            <Text style={styles.bookingLabel}>
              Cancelled Booking ID
            </Text>

            <Text style={styles.bookingId}>
              HTL-984532
            </Text>
          </View>
        </LinearGradient>

        {/* REFUND STATUS */}
        <Text style={styles.sectionTitle}>
          Refund Status
        </Text>

        <View style={styles.refundCard}>
          <View style={styles.refundTop}>
            <View>
              <Text style={styles.refundLabel}>
                Refund Amount
              </Text>

              <Text style={styles.refundAmount}>
                $420
              </Text>
            </View>

            <View style={styles.processingBadge}>
              <Text style={styles.processingText}>
                Processing
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>
              Original Payment
            </Text>

            <Text style={styles.infoValue}>
              Visa Card
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>
              Refund Time
            </Text>

            <Text style={styles.infoValue}>
              5-7 Business Days
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>
              Cancellation Fee
            </Text>

            <Text style={styles.warningValue}>
              $70
            </Text>
          </View>
        </View>

        {/* CANCELLATION DETAILS */}
        <Text style={styles.sectionTitle}>
          Cancellation Details
        </Text>

        <View style={styles.detailsCard}>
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
              Stay Date
            </Text>

            <Text style={styles.value}>
              12 - 16 May 2026
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Guests
            </Text>

            <Text style={styles.value}>
              2 Adults
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Cancellation Reason
            </Text>

            <Text style={styles.value}>
              Change of plans
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Cancelled On
            </Text>

            <Text style={styles.value}>
              22 May 2026
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Status
            </Text>

            <Text style={styles.cancelledText}>
              Cancelled
            </Text>
          </View>
        </View>

        {/* INFO CARD */}
        <View style={styles.infoCard}>
          <MaterialCommunityIcons
            name="information-outline"
            size={24}
            color="#D4AF37"
          />

          <Text style={styles.infoText}>
            A cancellation confirmation email has
            been sent to your registered email
            address.
          </Text>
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
              Receipt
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

        {/* EXTRA SPACE */}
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
    fontSize: 21,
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
    backgroundColor: '#D94141',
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
    color: '#CFCFCF',
    textAlign: 'center',
    lineHeight: 26,
    marginTop: 14,
    fontSize: 15,
  },

  bookingBox: {
    backgroundColor: '#151821',
    width: '100%',
    borderRadius: 22,
    padding: 18,
    alignItems: 'center',
    marginTop: 24,
  },

  bookingLabel: {
    color: '#777',
    fontSize: 13,
  },

  bookingId: {
    color: '#FF7070',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 8,
    letterSpacing: 1,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  refundCard: {
    backgroundColor: '#151821',
    borderRadius: 28,
    padding: 24,
  },

  refundTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  refundLabel: {
    color: '#777',
    fontSize: 14,
  },

  refundAmount: {
    color: '#00D26A',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 8,
  },

  processingBadge: {
    backgroundColor:
      'rgba(212,175,55,0.18)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
  },

  processingText: {
    color: '#D4AF37',
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor:
      'rgba(255,255,255,0.08)',
    marginVertical: 22,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  infoLabel: {
    color: '#777',
    fontSize: 15,
  },

  infoValue: {
    color: '#fff',
    fontWeight: '600',
  },

  warningValue: {
    color: '#FF7070',
    fontWeight: '700',
  },

  detailsCard: {
    backgroundColor: '#151821',
    borderRadius: 28,
    padding: 24,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  label: {
    color: '#777',
    fontSize: 15,
  },

  value: {
    color: '#fff',
    fontWeight: '600',
    width: '50%',
    textAlign: 'right',
  },

  cancelledText: {
    color: '#FF7070',
    fontWeight: '800',
  },

  infoCard: {
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 20,
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoText: {
    color: '#AAA',
    marginLeft: 14,
    flex: 1,
    lineHeight: 22,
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