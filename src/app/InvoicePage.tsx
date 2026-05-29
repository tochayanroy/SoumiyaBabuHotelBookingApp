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
  Feather,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function InvoiceScreen() {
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
            Invoice
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="share-2"
              size={20}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* INVOICE CARD */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.invoiceCard}
        >
          {/* TOP */}
          <View style={styles.invoiceTop}>
            <View>
              <Text style={styles.hotelName}>
                Grand Luxury Resort
              </Text>

              <Text style={styles.hotelLocation}>
                Santorini, Greece
              </Text>
            </View>

            <View style={styles.paidBadge}>
              <Text style={styles.paidText}>
                PAID
              </Text>
            </View>
          </View>

          {/* INVOICE INFO */}
          <View style={styles.invoiceInfo}>
            <View>
              <Text style={styles.infoLabel}>
                Invoice No
              </Text>

              <Text style={styles.infoValue}>
                INV-984532
              </Text>
            </View>

            <View>
              <Text style={styles.infoLabel}>
                Date
              </Text>

              <Text style={styles.infoValue}>
                22 May 2026
              </Text>
            </View>
          </View>

          {/* GUEST INFO */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Guest Details
            </Text>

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
                Booking ID
              </Text>

              <Text style={styles.goldValue}>
                HTL-984532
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
          </View>

          {/* STAY DETAILS */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Stay Details
            </Text>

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
                2 Adults
              </Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>
                Nights
              </Text>

              <Text style={styles.value}>
                4 Nights
              </Text>
            </View>
          </View>

          {/* PAYMENT BREAKDOWN */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Payment Breakdown
            </Text>

            <View style={styles.row}>
              <Text style={styles.label}>
                Room Charges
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
                Tax & VAT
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

          {/* PAYMENT METHOD */}
          <View style={styles.paymentMethod}>
            <MaterialCommunityIcons
              name="credit-card-outline"
              size={24}
              color="#D4AF37"
            />

            <View style={{ marginLeft: 14 }}>
              <Text style={styles.paymentTitle}>
                Payment Method
              </Text>

              <Text style={styles.paymentSubtitle}>
                Visa Card •••• 4589
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* INFO CARD */}
        <View style={styles.infoCard}>
          <Ionicons
            name="document-text-outline"
            size={24}
            color="#D4AF37"
          />

          <Text style={styles.infoText}>
            This invoice serves as proof of payment
            and reservation confirmation.
          </Text>
        </View>

        {/* BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.secondaryBtn}
          >
            <Ionicons
              name="print-outline"
              size={20}
              color="#fff"
            />

            <Text style={styles.secondaryText}>
              Print
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
          >
            <Ionicons
              name="download-outline"
              size={20}
              color="#111"
            />

            <Text style={styles.primaryText}>
              Download PDF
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

  invoiceCard: {
    marginTop: 30,
    borderRadius: 34,
    padding: 28,
  },

  invoiceTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  hotelName: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },

  hotelLocation: {
    color: '#AAA',
    marginTop: 8,
  },

  paidBadge: {
    backgroundColor:
      'rgba(0,210,106,0.16)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
  },

  paidText: {
    color: '#00D26A',
    fontWeight: '800',
    letterSpacing: 1,
  },

  invoiceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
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

  section: {
    marginTop: 30,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 18,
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
  },

  goldValue: {
    color: '#D4AF37',
    fontWeight: '800',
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

  paymentMethod: {
    marginTop: 30,
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentTitle: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  paymentSubtitle: {
    color: '#AAA',
    marginTop: 6,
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
    width: '34%',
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
    width: '62%',
    backgroundColor: '#D4AF37',
    borderRadius: 22,
    paddingVertical: 18,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  primaryText: {
    color: '#111',
    fontWeight: '800',
    fontSize: 15,
    marginLeft: 8,
  },
});