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
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

export default function PaymentScreen() {
  const [selectedMethod, setSelectedMethod] =
    useState('card');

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
            Payment
          </Text>

          <View style={styles.emptyBox} />
        </View>

        {/* HOTEL SUMMARY */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.hotelCard}
        >
          <View style={styles.hotelTop}>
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
                size={13}
                color="#FFD700"
              />

              <Text style={styles.ratingText}>
                4.9
              </Text>
            </View>
          </View>

          <View style={styles.bookingInfo}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>
                Check In
              </Text>

              <Text style={styles.infoValue}>
                12 May
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>
                Check Out
              </Text>

              <Text style={styles.infoValue}>
                16 May
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>
                Guests
              </Text>

              <Text style={styles.infoValue}>
                2 Adults
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* PAYMENT METHODS */}
        <Text style={styles.sectionTitle}>
          Payment Method
        </Text>

        {/* CARD */}
        <TouchableOpacity
          style={[
            styles.methodCard,
            selectedMethod === 'card' &&
              styles.activeMethod,
          ]}
          onPress={() =>
            setSelectedMethod('card')
          }
        >
          <View style={styles.methodLeft}>
            <View style={styles.methodIcon}>
              <FontAwesome5
                name="credit-card"
                size={18}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.methodTitle}>
                Credit / Debit Card
              </Text>

              <Text style={styles.methodSubtitle}>
                Visa, Mastercard, Amex
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.radioCircle,
              selectedMethod === 'card' &&
                styles.activeRadio,
            ]}
          />
        </TouchableOpacity>

        {/* UPI */}
        <TouchableOpacity
          style={[
            styles.methodCard,
            selectedMethod === 'upi' &&
              styles.activeMethod,
          ]}
          onPress={() =>
            setSelectedMethod('upi')
          }
        >
          <View style={styles.methodLeft}>
            <View style={styles.methodIcon}>
              <MaterialCommunityIcons
                name="qrcode-scan"
                size={22}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.methodTitle}>
                UPI Payment
              </Text>

              <Text style={styles.methodSubtitle}>
                Google Pay, PhonePe, Paytm
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.radioCircle,
              selectedMethod === 'upi' &&
                styles.activeRadio,
            ]}
          />
        </TouchableOpacity>

        {/* WALLET */}
        <TouchableOpacity
          style={[
            styles.methodCard,
            selectedMethod === 'wallet' &&
              styles.activeMethod,
          ]}
          onPress={() =>
            setSelectedMethod('wallet')
          }
        >
          <View style={styles.methodLeft}>
            <View style={styles.methodIcon}>
              <Ionicons
                name="wallet-outline"
                size={22}
                color="#D4AF37"
              />
            </View>

            <View>
              <Text style={styles.methodTitle}>
                Wallet Balance
              </Text>

              <Text style={styles.methodSubtitle}>
                Use app wallet credits
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.radioCircle,
              selectedMethod === 'wallet' &&
                styles.activeRadio,
            ]}
          />
        </TouchableOpacity>

        {/* CARD DETAILS */}
        <Text style={styles.sectionTitle}>
          Card Details
        </Text>

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>
            Card Holder Name
          </Text>

          <TextInput
            placeholder="Soumya Roy"
            placeholderTextColor="#666"
            style={styles.input}
          />
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>
            Card Number
          </Text>

          <TextInput
            placeholder="**** **** **** 4589"
            placeholderTextColor="#666"
            keyboardType="numeric"
            style={styles.input}
          />
        </View>

        <View style={styles.row}>
          <View
            style={[
              styles.inputCard,
              { width: '48%' },
            ]}
          >
            <Text style={styles.inputLabel}>
              Expiry Date
            </Text>

            <TextInput
              placeholder="12/28"
              placeholderTextColor="#666"
              style={styles.input}
            />
          </View>

          <View
            style={[
              styles.inputCard,
              { width: '48%' },
            ]}
          >
            <Text style={styles.inputLabel}>
              CVV
            </Text>

            <TextInput
              placeholder="***"
              placeholderTextColor="#666"
              secureTextEntry
              keyboardType="numeric"
              style={styles.input}
            />
          </View>
        </View>

        {/* COUPON */}
        <Text style={styles.sectionTitle}>
          Coupon Code
        </Text>

        <View style={styles.couponCard}>
          <TextInput
            placeholder="Enter promo code"
            placeholderTextColor="#777"
            style={styles.couponInput}
          />

          <TouchableOpacity
            style={styles.applyBtn}
          >
            <Text style={styles.applyText}>
              Apply
            </Text>
          </TouchableOpacity>
        </View>

        {/* PAYMENT SUMMARY */}
        <Text style={styles.sectionTitle}>
          Payment Summary
        </Text>

        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.summaryCard}
        >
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

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>
              Tax
            </Text>

            <Text style={styles.summaryValue}>
              $15
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>
              Total Payment
            </Text>

            <Text style={styles.totalValue}>
              $490
            </Text>
          </View>
        </LinearGradient>

        {/* SECURITY */}
        <View style={styles.securityCard}>
          <MaterialCommunityIcons
            name="shield-check-outline"
            size={24}
            color="#00D26A"
          />

          <Text style={styles.securityText}>
            Your payment is secured with
            256-bit SSL encryption.
          </Text>
        </View>

        {/* PAY BUTTON */}
        <TouchableOpacity
          style={styles.payBtn}
        >
          <Text style={styles.payBtnText}>
            Confirm & Pay $490
          </Text>
        </TouchableOpacity>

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

  hotelCard: {
    marginTop: 28,
    borderRadius: 30,
    padding: 24,
  },

  hotelTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  hotelName: {
    color: '#fff',
    fontSize: 26,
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

  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(212,175,55,0.18)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    height: 38,
  },

  ratingText: {
    color: '#fff',
    marginLeft: 5,
    fontWeight: '700',
  },

  bookingInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
  },

  infoItem: {
    backgroundColor: '#151821',
    width: '31%',
    borderRadius: 18,
    padding: 14,
  },

  infoLabel: {
    color: '#777',
    fontSize: 12,
  },

  infoValue: {
    color: '#fff',
    fontWeight: '700',
    marginTop: 8,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  methodCard: {
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  activeMethod: {
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },

  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  methodIcon: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  methodTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  methodSubtitle: {
    color: '#777',
    marginTop: 6,
  },

  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#666',
  },

  activeRadio: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },

  inputCard: {
    backgroundColor: '#151821',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingTop: 14,
    marginBottom: 16,
  },

  inputLabel: {
    color: '#777',
    fontSize: 13,
  },

  input: {
    color: '#fff',
    height: 50,
    marginTop: 6,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  couponCard: {
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  couponInput: {
    flex: 1,
    color: '#fff',
    paddingHorizontal: 12,
  },

  applyBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
  },

  applyText: {
    color: '#111',
    fontWeight: '800',
  },

  summaryCard: {
    borderRadius: 30,
    padding: 24,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  summaryLabel: {
    color: '#FFF5D1',
    fontSize: 15,
  },

  summaryValue: {
    color: '#fff',
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor:
      'rgba(255,255,255,0.3)',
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

  securityCard: {
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 20,
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },

  securityText: {
    color: '#AAA',
    marginLeft: 14,
    flex: 1,
    lineHeight: 22,
  },

  payBtn: {
    backgroundColor: '#D4AF37',
    borderRadius: 24,
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 34,
  },

  payBtnText: {
    color: '#111',
    fontWeight: '800',
    fontSize: 17,
  },
});