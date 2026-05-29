import { useState } from 'react';
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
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

export default function AddNewRoomScreen() {
  const [wifi, setWifi] = useState(true);
  const [breakfast, setBreakfast] =
    useState(true);
  const [ac, setAc] = useState(true);
  const [tv, setTv] = useState(false);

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
            Add New Room
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="more-vertical"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* TOP CARD */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.topCard}
        >
          <View style={styles.topRow}>
            <View>
              <Text style={styles.topLabel}>
                Hotel Management
              </Text>

              <Text style={styles.topTitle}>
                Create Luxury Room
              </Text>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="bed-outline"
                size={18}
                color="#111"
              />

              <Text style={styles.badgeText}>
                New
              </Text>
            </View>
          </View>

          <Text style={styles.topDescription}>
            Add premium room details, pricing,
            amenities, and availability.
          </Text>
        </LinearGradient>

        {/* ROOM IMAGE */}
        <Text style={styles.sectionTitle}>
          Room Images
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.imageUploadCard}
        >
          <TouchableOpacity
            style={styles.uploadBox}
          >
            <Ionicons
              name="cloud-upload-outline"
              size={38}
              color="#D4AF37"
            />

            <Text style={styles.uploadTitle}>
              Upload Room Photos
            </Text>

            <Text style={styles.uploadText}>
              JPG, PNG • Max 10 Images
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* ROOM DETAILS */}
        <Text style={styles.sectionTitle}>
          Room Details
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.formCard}
        >
          {/* ROOM NAME */}
          <Text style={styles.inputLabel}>
            Room Name
          </Text>

          <View style={styles.inputBox}>
            <Ionicons
              name="business-outline"
              size={20}
              color="#D4AF37"
            />

            <TextInput
              placeholder="Enter room name"
              placeholderTextColor="#777"
              style={styles.input}
            />
          </View>

          {/* ROOM NUMBER */}
          <Text style={styles.inputLabel}>
            Room Number
          </Text>

          <View style={styles.inputBox}>
            <MaterialCommunityIcons
              name="door"
              size={20}
              color="#D4AF37"
            />

            <TextInput
              placeholder="Enter room number"
              placeholderTextColor="#777"
              style={styles.input}
            />
          </View>

          {/* ROOM TYPE */}
          <Text style={styles.inputLabel}>
            Room Type
          </Text>

          <View style={styles.typeRow}>
            <TouchableOpacity
              style={styles.activeType}
            >
              <Text
                style={styles.activeTypeText}
              >
                Deluxe
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.typeBtn}
            >
              <Text style={styles.typeText}>
                Suite
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.typeBtn}
            >
              <Text style={styles.typeText}>
                Executive
              </Text>
            </TouchableOpacity>
          </View>

          {/* PRICE */}
          <View style={styles.doubleRow}>
            <View style={styles.halfBox}>
              <Text style={styles.inputLabel}>
                Price / Night
              </Text>

              <View style={styles.inputBox}>
                <FontAwesome5
                  name="dollar-sign"
                  size={16}
                  color="#D4AF37"
                />

                <TextInput
                  placeholder="220"
                  placeholderTextColor="#777"
                  style={styles.input}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.halfBox}>
              <Text style={styles.inputLabel}>
                Capacity
              </Text>

              <View style={styles.inputBox}>
                <Ionicons
                  name="people-outline"
                  size={20}
                  color="#D4AF37"
                />

                <TextInput
                  placeholder="2 Guests"
                  placeholderTextColor="#777"
                  style={styles.input}
                />
              </View>
            </View>
          </View>

          {/* BED TYPE */}
          <Text style={styles.inputLabel}>
            Bed Type
          </Text>

          <View style={styles.inputBox}>
            <Ionicons
              name="bed-outline"
              size={20}
              color="#D4AF37"
            />

            <TextInput
              placeholder="King Size Bed"
              placeholderTextColor="#777"
              style={styles.input}
            />
          </View>

          {/* DESCRIPTION */}
          <Text style={styles.inputLabel}>
            Description
          </Text>

          <View style={styles.textArea}>
            <TextInput
              multiline
              placeholder="Write room description..."
              placeholderTextColor="#777"
              style={styles.descriptionInput}
            />
          </View>
        </LinearGradient>

        {/* AMENITIES */}
        <Text style={styles.sectionTitle}>
          Amenities
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.formCard}
        >
          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <View style={styles.switchIcon}>
                <Ionicons
                  name="wifi-outline"
                  size={22}
                  color="#D4AF37"
                />
              </View>

              <Text style={styles.switchText}>
                Free WiFi
              </Text>
            </View>

            <Switch
              value={wifi}
              onValueChange={setWifi}
              trackColor={{
                false: '#333',
                true: '#D4AF37',
              }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <View style={styles.switchIcon}>
                <Ionicons
                  name="restaurant-outline"
                  size={22}
                  color="#D4AF37"
                />
              </View>

              <Text style={styles.switchText}>
                Free Breakfast
              </Text>
            </View>

            <Switch
              value={breakfast}
              onValueChange={setBreakfast}
              trackColor={{
                false: '#333',
                true: '#D4AF37',
              }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <View style={styles.switchIcon}>
                <Ionicons
                  name="snow-outline"
                  size={22}
                  color="#D4AF37"
                />
              </View>

              <Text style={styles.switchText}>
                Air Conditioning
              </Text>
            </View>

            <Switch
              value={ac}
              onValueChange={setAc}
              trackColor={{
                false: '#333',
                true: '#D4AF37',
              }}
              thumbColor="#fff"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <View style={styles.switchIcon}>
                <Ionicons
                  name="tv-outline"
                  size={22}
                  color="#D4AF37"
                />
              </View>

              <Text style={styles.switchText}>
                Smart TV
              </Text>
            </View>

            <Switch
              value={tv}
              onValueChange={setTv}
              trackColor={{
                false: '#333',
                true: '#D4AF37',
              }}
              thumbColor="#fff"
            />
          </View>
        </LinearGradient>

        {/* ROOM STATUS */}
        <Text style={styles.sectionTitle}>
          Room Status
        </Text>

        <View style={styles.statusRow}>
          <TouchableOpacity
            style={styles.activeStatus}
          >
            <Ionicons
              name="checkmark-circle"
              size={18}
              color="#111"
            />

            <Text
              style={styles.activeStatusText}
            >
              Available
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.statusBtn}
          >
            <Text style={styles.statusText}>
              Occupied
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.statusBtn}
          >
            <Text style={styles.statusText}>
              Maintenance
            </Text>
          </TouchableOpacity>
        </View>

        {/* SAVE BUTTON */}
        <TouchableOpacity
          style={styles.saveBtn}
        >
          <LinearGradient
            colors={['#D4AF37', '#B8860B']}
            style={styles.saveGradient}
          >
            <Ionicons
              name="save-outline"
              size={22}
              color="#111"
            />

            <Text style={styles.saveText}>
              Save Room
            </Text>
          </LinearGradient>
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

  topTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 10,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  badgeText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 6,
  },

  topDescription: {
    color: '#FFF7DA',
    marginTop: 16,
    lineHeight: 22,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  imageUploadCard: {
    borderRadius: 30,
    padding: 24,
  },

  uploadBox: {
    height: 220,
    borderWidth: 2,
    borderColor:
      'rgba(212,175,55,0.25)',
    borderStyle: 'dashed',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },

  uploadTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
  },

  uploadText: {
    color: '#888',
    marginTop: 8,
  },

  formCard: {
    borderRadius: 30,
    padding: 24,
  },

  inputLabel: {
    color: '#AAA',
    marginBottom: 12,
    marginTop: 18,
    fontSize: 15,
  },

  inputBox: {
    backgroundColor: '#151821',
    borderRadius: 22,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  input: {
    flex: 1,
    color: '#fff',
    marginLeft: 12,
    fontSize: 15,
  },

  typeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },

  activeType: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
    marginBottom: 12,
  },

  activeTypeText: {
    color: '#111',
    fontWeight: '800',
  },

  typeBtn: {
    backgroundColor: '#151821',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
    marginBottom: 12,
  },

  typeText: {
    color: '#AAA',
    fontWeight: '600',
  },

  doubleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  halfBox: {
    width: '48%',
  },

  textArea: {
    backgroundColor: '#151821',
    borderRadius: 24,
    padding: 18,
    minHeight: 150,
    marginTop: 4,
  },

  descriptionInput: {
    color: '#fff',
    fontSize: 15,
    textAlignVertical: 'top',
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
  },

  switchLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  switchIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  switchText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor:
      'rgba(255,255,255,0.08)',
  },

  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  activeStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
    marginBottom: 12,
  },

  activeStatusText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
  },

  statusBtn: {
    backgroundColor: '#151821',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
    marginBottom: 12,
  },

  statusText: {
    color: '#AAA',
    fontWeight: '600',
  },

  saveBtn: {
    marginTop: 40,
    borderRadius: 24,
    overflow: 'hidden',
  },

  saveGradient: {
    height: 72,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  saveText: {
    color: '#111',
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 10,
  },
});