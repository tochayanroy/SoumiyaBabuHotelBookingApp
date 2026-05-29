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

export default function CheckOutScreen() {
  const [extraCharge, setExtraCharge] =
    useState('40');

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
            Guest Check-Out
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
          style={styles.topCard}
        >
          <View style={styles.topRow}>
            <View>
              <Text style={styles.topLabel}>
                Stay Status
              </Text>

              <Text style={styles.topValue}>
                Check-Out Today
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <Ionicons
                name="log-out-outline"
                size={18}
                color="#111"
              />

              <Text style={styles.statusText}>
                Ready
              </Text>
            </View>
          </View>

          <Text style={styles.bookingId}>
            Booking ID: HTL-984532
          </Text>
        </LinearGradient>

        {/* GUEST PROFILE */}
        <Text style={styles.sectionTitle}>
          Guest Information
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
                Room 504 • Deluxe Suite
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

        {/* STAY SUMMARY */}
        <Text style={styles.sectionTitle}>
          Stay Summary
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
                Total Nights
              </Text>

              <Text style={styles.detailValue}>
                4 Nights
              </Text>
            </View>

            <View style={styles.detailCard}>
              <Ionicons
                name="restaurant-outline"
                size={22}
                color="#D4AF37"
              />

              <Text style={styles.detailTitle}>
                Room Service
              </Text>

              <Text style={styles.detailValue}>
                5 Orders
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* BILLING */}
        <Text style={styles.sectionTitle}>
          Final Billing
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.billRow}>
            <Text style={styles.billLabel}>
              Room Charges
            </Text>

            <Text style={styles.billValue}>
              $450
            </Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>
              Food & Beverage
            </Text>

            <Text style={styles.billValue}>
              $65
            </Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>
              Laundry Service
            </Text>

            <Text style={styles.billValue}>
              $25
            </Text>
          </View>

          <Text style={styles.inputLabel}>
            Additional Charges
          </Text>

          <View style={styles.inputContainer}>
            <MaterialCommunityIcons
              name="cash-plus"
              size={22}
              color="#D4AF37"
            />

            <TextInput
              value={extraCharge}
              onChangeText={setExtraCharge}
              placeholder="Extra Charges"
              placeholderTextColor="#777"
              style={styles.input}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>
              Grand Total
            </Text>

            <Text style={styles.totalValue}>
              $580
            </Text>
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
          <View style={styles.paymentCard}>
            <View style={styles.paymentLeft}>
              <View style={styles.paymentIcon}>
                <Ionicons
                  name="card-outline"
                  size={24}
                  color="#D4AF37"
                />
              </View>

              <View>
                <Text style={styles.paymentTitle}>
                  Visa Card
                </Text>

                <Text style={styles.paymentSub}>
                  **** **** **** 4589
                </Text>
              </View>
            </View>

            <View style={styles.paidBadge}>
              <Text style={styles.paidText}>
                PAID
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* ROOM INSPECTION */}
        <Text style={styles.sectionTitle}>
          Room Inspection
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.card}
        >
          <View style={styles.inspectRow}>
            <View style={styles.inspectItem}>
              <Ionicons
                name="checkmark-circle"
                size={22}
                color="#00D26A"
              />

              <Text style={styles.inspectText}>
                Mini Bar Checked
              </Text>
            </View>

            <View style={styles.inspectItem}>
              <Ionicons
                name="checkmark-circle"
                size={22}
                color="#00D26A"
              />

              <Text style={styles.inspectText}>
                No Damage Found
              </Text>
            </View>

            <View style={styles.inspectItem}>
              <Ionicons
                name="checkmark-circle"
                size={22}
                color="#00D26A"
              />

              <Text style={styles.inspectText}>
                Key Card Returned
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* FEEDBACK */}
        <Text style={styles.sectionTitle}>
          Guest Feedback
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.feedbackCard}
        >
          <View style={styles.ratingRow}>
            <Ionicons
              name="star"
              size={24}
              color="#D4AF37"
            />
            <Ionicons
              name="star"
              size={24}
              color="#D4AF37"
            />
            <Ionicons
              name="star"
              size={24}
              color="#D4AF37"
            />
            <Ionicons
              name="star"
              size={24}
              color="#D4AF37"
            />
            <Ionicons
              name="star-half"
              size={24}
              color="#D4AF37"
            />
          </View>

          <Text style={styles.feedbackText}>
            “Amazing stay experience. Staff was
            professional and room quality was
            excellent.”
          </Text>
        </LinearGradient>

        {/* ACTION BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.invoiceBtn}
          >
            <Ionicons
              name="document-text-outline"
              size={20}
              color="#D4AF37"
            />

            <Text style={styles.invoiceText}>
              Invoice
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.checkoutBtn}
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color="#111"
            />

            <Text style={styles.checkoutText}>
              Complete Check-Out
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
    fontSize: 34,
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

  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  billLabel: {
    color: '#888',
    fontSize: 15,
  },

  billValue: {
    color: '#fff',
    fontWeight: '700',
  },

  inputLabel: {
    color: '#AAA',
    marginTop: 10,
    marginBottom: 12,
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

  divider: {
    height: 1,
    backgroundColor:
      'rgba(255,255,255,0.08)',
    marginVertical: 24,
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  totalLabel: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },

  totalValue: {
    color: '#D4AF37',
    fontSize: 28,
    fontWeight: '800',
  },

  paymentCard: {
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  paymentTitle: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  paymentSub: {
    color: '#888',
    marginTop: 6,
  },

  paidBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  paidText: {
    color: '#00D26A',
    fontWeight: '800',
  },

  inspectRow: {
    gap: 18,
  },

  inspectItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  inspectText: {
    color: '#fff',
    marginLeft: 12,
    fontSize: 15,
  },

  feedbackCard: {
    borderRadius: 30,
    padding: 24,
  },

  ratingRow: {
    flexDirection: 'row',
  },

  feedbackText: {
    color: '#DDD',
    lineHeight: 24,
    marginTop: 18,
    fontSize: 15,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 34,
  },

  invoiceBtn: {
    width: '32%',
    backgroundColor: '#222833',
    paddingVertical: 18,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  invoiceText: {
    color: '#D4AF37',
    fontWeight: '700',
    marginLeft: 8,
  },

  checkoutBtn: {
    width: '64%',
    backgroundColor: '#D4AF37',
    paddingVertical: 18,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  checkoutText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
    fontSize: 15,
  },
});