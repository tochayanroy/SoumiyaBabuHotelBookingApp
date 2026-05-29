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

export default function CancelBookingScreen() {
  const [selectedReason, setSelectedReason] =
    useState('Change of plans');

  const reasons = [
    'Change of plans',
    'Found better price',
    'Travel issue',
    'Booking mistake',
    'Other',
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
            Cancel Booking
          </Text>

          <View style={styles.emptyBox} />
        </View>

        {/* WARNING CARD */}
        <LinearGradient
          colors={['#2A1717', '#1A1010']}
          style={styles.warningCard}
        >
          <View style={styles.warningIcon}>
            <Ionicons
              name="warning-outline"
              size={34}
              color="#FFB800"
            />
          </View>

          <Text style={styles.warningTitle}>
            Cancellation Warning
          </Text>

          <Text style={styles.warningText}>
            Cancelling this reservation may result
            in partial refund charges according to
            hotel cancellation policy.
          </Text>
        </LinearGradient>

        {/* BOOKING SUMMARY */}
        <Text style={styles.sectionTitle}>
          Booking Summary
        </Text>

        <View style={styles.summaryCard}>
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
              Booking ID
            </Text>

            <Text style={styles.goldValue}>
              HTL-984532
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
              Total Paid
            </Text>

            <Text style={styles.priceValue}>
              $490
            </Text>
          </View>
        </View>

        {/* REFUND CARD */}
        <Text style={styles.sectionTitle}>
          Refund Details
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.refundCard}
        >
          <View style={styles.refundRow}>
            <Text style={styles.refundLabel}>
              Refund Amount
            </Text>

            <Text style={styles.refundAmount}>
              $420
            </Text>
          </View>

          <View style={styles.refundRow}>
            <Text style={styles.refundLabel}>
              Cancellation Fee
            </Text>

            <Text style={styles.refundValue}>
              $70
            </Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.refundInfo}>
            Refund will be processed within 5-7
            business days to your original payment
            method.
          </Text>
        </LinearGradient>

        {/* REASONS */}
        <Text style={styles.sectionTitle}>
          Reason For Cancellation
        </Text>

        {reasons.map((reason) => (
          <TouchableOpacity
            key={reason}
            style={[
              styles.reasonCard,
              selectedReason === reason &&
                styles.activeReason,
            ]}
            onPress={() =>
              setSelectedReason(reason)
            }
          >
            <View style={styles.reasonLeft}>
              <View
                style={[
                  styles.radioCircle,
                  selectedReason === reason &&
                    styles.activeRadio,
                ]}
              />

              <Text
                style={[
                  styles.reasonText,
                  selectedReason === reason &&
                    styles.activeReasonText,
                ]}
              >
                {reason}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* EXTRA NOTE */}
        <Text style={styles.sectionTitle}>
          Additional Note
        </Text>

        <View style={styles.noteCard}>
          <TextInput
            placeholder="Write your reason here..."
            placeholderTextColor="#777"
            multiline
            style={styles.noteInput}
          />
        </View>

        {/* POLICY CARD */}
        <View style={styles.policyCard}>
          <MaterialCommunityIcons
            name="shield-check-outline"
            size={24}
            color="#D4AF37"
          />

          <Text style={styles.policyText}>
            By cancelling this booking, you agree
            to the hotel cancellation and refund
            policy.
          </Text>
        </View>

        {/* BUTTONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.keepBtn}
          >
            <Text style={styles.keepBtnText}>
              Keep Booking
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelBtn}
          >
            <Text style={styles.cancelBtnText}>
              Confirm Cancel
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

  warningCard: {
    marginTop: 30,
    borderRadius: 32,
    padding: 28,
    alignItems: 'center',
  },

  warningIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor:
      'rgba(255,184,0,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  warningTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 22,
  },

  warningText: {
    color: '#C5C5C5',
    textAlign: 'center',
    lineHeight: 26,
    marginTop: 14,
    fontSize: 15,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  summaryCard: {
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
  },

  goldValue: {
    color: '#D4AF37',
    fontWeight: '800',
  },

  priceValue: {
    color: '#D4AF37',
    fontWeight: '800',
    fontSize: 22,
  },

  refundCard: {
    borderRadius: 30,
    padding: 24,
  },

  refundRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  refundLabel: {
    color: '#AAA',
    fontSize: 15,
  },

  refundValue: {
    color: '#fff',
    fontWeight: '700',
  },

  refundAmount: {
    color: '#00D26A',
    fontWeight: '800',
    fontSize: 26,
  },

  divider: {
    height: 1,
    backgroundColor:
      'rgba(255,255,255,0.08)',
    marginVertical: 16,
  },

  refundInfo: {
    color: '#AAA',
    lineHeight: 24,
    fontSize: 14,
  },

  reasonCard: {
    backgroundColor: '#151821',
    borderRadius: 22,
    padding: 20,
    marginBottom: 14,
  },

  activeReason: {
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },

  reasonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#666',
  },

  activeRadio: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },

  reasonText: {
    color: '#DDD',
    marginLeft: 14,
    fontSize: 15,
  },

  activeReasonText: {
    color: '#fff',
    fontWeight: '700',
  },

  noteCard: {
    backgroundColor: '#151821',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 16,
  },

  noteInput: {
    color: '#fff',
    minHeight: 120,
    textAlignVertical: 'top',
  },

  policyCard: {
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 20,
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },

  policyText: {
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

  keepBtn: {
    width: '42%',
    backgroundColor: '#151821',
    borderRadius: 22,
    paddingVertical: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  keepBtnText: {
    color: '#fff',
    fontWeight: '700',
  },

  cancelBtn: {
    width: '54%',
    backgroundColor: '#D94141',
    borderRadius: 22,
    paddingVertical: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cancelBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
  },
});