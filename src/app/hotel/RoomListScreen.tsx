import { useState } from 'react';
import {
  Dimensions,
  Image,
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
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function RoomsListScreen() {
  const [search, setSearch] = useState('');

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
              name="menu-outline"
              size={26}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Hotel Rooms
          </Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Feather
              name="sliders"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* TOP SUMMARY */}
        <LinearGradient
          colors={['#D4AF37', '#B8860B']}
          style={styles.summaryCard}
        >
          <View style={styles.summaryTop}>
            <View>
              <Text style={styles.summaryLabel}>
                Available Rooms
              </Text>

              <Text style={styles.summaryValue}>
                128
              </Text>
            </View>

            <View style={styles.summaryBadge}>
              <Ionicons
                name="bed-outline"
                size={18}
                color="#111"
              />

              <Text style={styles.summaryBadgeText}>
                Live Status
              </Text>
            </View>
          </View>

          <Text style={styles.summaryText}>
            Manage all hotel rooms, room types,
            pricing, and availability.
          </Text>
        </LinearGradient>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons
            name="search"
            size={20}
            color="#777"
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search room number or type..."
            placeholderTextColor="#777"
            style={styles.searchInput}
          />
        </View>

        {/* FILTERS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 22 }}
        >
          <TouchableOpacity
            style={styles.activeFilter}
          >
            <Text style={styles.activeFilterText}>
              All Rooms
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Deluxe
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Suite
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Occupied
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>
              Available
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* ROOM CARD 1 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.roomCard}
        >
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200',
            }}
            style={styles.roomImage}
          />

          <View style={styles.roomContent}>
            <View style={styles.roomTop}>
              <View>
                <Text style={styles.roomName}>
                  Deluxe Suite
                </Text>

                <Text style={styles.roomNumber}>
                  Room 504
                </Text>
              </View>

              <View style={styles.availableBadge}>
                <Text style={styles.availableText}>
                  Available
                </Text>
              </View>
            </View>

            {/* FEATURES */}
            <View style={styles.featuresRow}>
              <View style={styles.featureItem}>
                <Ionicons
                  name="people-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  2 Guests
                </Text>
              </View>

              <View style={styles.featureItem}>
                <Ionicons
                  name="bed-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  King Bed
                </Text>
              </View>

              <View style={styles.featureItem}>
                <Ionicons
                  name="wifi-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  WiFi
                </Text>
              </View>
            </View>

            {/* PRICE */}
            <View style={styles.bottomRow}>
              <View>
                <Text style={styles.priceLabel}>
                  Per Night
                </Text>

                <Text style={styles.priceValue}>
                  $220
                </Text>
              </View>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.editBtn}
                >
                  <Feather
                    name="edit-2"
                    size={18}
                    color="#D4AF37"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.viewBtn}
                >
                  <Text style={styles.viewBtnText}>
                    View Details
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* ROOM CARD 2 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.roomCard}
        >
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200',
            }}
            style={styles.roomImage}
          />

          <View style={styles.roomContent}>
            <View style={styles.roomTop}>
              <View>
                <Text style={styles.roomName}>
                  Executive Room
                </Text>

                <Text style={styles.roomNumber}>
                  Room 302
                </Text>
              </View>

              <View style={styles.occupiedBadge}>
                <Text style={styles.occupiedText}>
                  Occupied
                </Text>
              </View>
            </View>

            {/* FEATURES */}
            <View style={styles.featuresRow}>
              <View style={styles.featureItem}>
                <Ionicons
                  name="people-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  3 Guests
                </Text>
              </View>

              <View style={styles.featureItem}>
                <Ionicons
                  name="bed-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  Queen Bed
                </Text>
              </View>

              <View style={styles.featureItem}>
                <Ionicons
                  name="tv-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  Smart TV
                </Text>
              </View>
            </View>

            {/* PRICE */}
            <View style={styles.bottomRow}>
              <View>
                <Text style={styles.priceLabel}>
                  Per Night
                </Text>

                <Text style={styles.priceValue}>
                  $180
                </Text>
              </View>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.editBtn}
                >
                  <Feather
                    name="edit-2"
                    size={18}
                    color="#D4AF37"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.viewBtn}
                >
                  <Text style={styles.viewBtnText}>
                    View Details
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* ROOM CARD 3 */}
        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.roomCard}
        >
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200',
            }}
            style={styles.roomImage}
          />

          <View style={styles.roomContent}>
            <View style={styles.roomTop}>
              <View>
                <Text style={styles.roomName}>
                  Presidential Suite
                </Text>

                <Text style={styles.roomNumber}>
                  Room 801
                </Text>
              </View>

              <View style={styles.cleaningBadge}>
                <Text style={styles.cleaningText}>
                  Cleaning
                </Text>
              </View>
            </View>

            {/* FEATURES */}
            <View style={styles.featuresRow}>
              <View style={styles.featureItem}>
                <Ionicons
                  name="people-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  5 Guests
                </Text>
              </View>

              <View style={styles.featureItem}>
                <Ionicons
                  name="bed-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  2 King Beds
                </Text>
              </View>

              <View style={styles.featureItem}>
                <Ionicons
                  name="wine-outline"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.featureText}>
                  Mini Bar
                </Text>
              </View>
            </View>

            {/* PRICE */}
            <View style={styles.bottomRow}>
              <View>
                <Text style={styles.priceLabel}>
                  Per Night
                </Text>

                <Text style={styles.priceValue}>
                  $450
                </Text>
              </View>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.editBtn}
                >
                  <Feather
                    name="edit-2"
                    size={18}
                    color="#D4AF37"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.viewBtn}
                >
                  <Text style={styles.viewBtnText}>
                    View Details
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* QUICK ANALYTICS */}
        <Text style={styles.sectionTitle}>
          Room Analytics
        </Text>

        <View style={styles.analyticsRow}>
          <View style={styles.analyticsCard}>
            <Ionicons
              name="checkmark-circle-outline"
              size={28}
              color="#00D26A"
            />

            <Text style={styles.analyticsValue}>
              92
            </Text>

            <Text style={styles.analyticsLabel}>
              Available
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <Ionicons
              name="people-outline"
              size={28}
              color="#FFB020"
            />

            <Text style={styles.analyticsValue}>
              28
            </Text>

            <Text style={styles.analyticsLabel}>
              Occupied
            </Text>
          </View>

          <View style={styles.analyticsCard}>
            <MaterialCommunityIcons
              name="broom"
              size={28}
              color="#FF5C5C"
            />

            <Text style={styles.analyticsValue}>
              8
            </Text>

            <Text style={styles.analyticsLabel}>
              Cleaning
            </Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* FLOATING BUTTON */}
      <TouchableOpacity style={styles.floatingBtn}>
        <Ionicons
          name="add"
          size={28}
          color="#111"
        />
      </TouchableOpacity>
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

  summaryCard: {
    marginTop: 30,
    borderRadius: 32,
    padding: 28,
  },

  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  summaryLabel: {
    color: '#FFF7DA',
    fontSize: 15,
  },

  summaryValue: {
    color: '#fff',
    fontSize: 42,
    fontWeight: '800',
    marginTop: 10,
  },

  summaryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  summaryBadgeText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 6,
  },

  summaryText: {
    color: '#FFF7DA',
    marginTop: 16,
    lineHeight: 22,
  },

  searchBox: {
    marginTop: 26,
    backgroundColor: '#151821',
    height: 64,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  searchInput: {
    flex: 1,
    color: '#fff',
    marginLeft: 12,
    fontSize: 15,
  },

  activeFilter: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
  },

  activeFilterText: {
    color: '#111',
    fontWeight: '800',
  },

  filterBtn: {
    backgroundColor: '#151821',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 18,
    marginRight: 12,
  },

  filterText: {
    color: '#AAA',
    fontWeight: '600',
  },

  roomCard: {
    marginTop: 26,
    borderRadius: 30,
    overflow: 'hidden',
  },

  roomImage: {
    width: '100%',
    height: 220,
  },

  roomContent: {
    padding: 22,
  },

  roomTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  roomName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  roomNumber: {
    color: '#888',
    marginTop: 6,
  },

  availableBadge: {
    backgroundColor:
      'rgba(0,210,106,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  availableText: {
    color: '#00D26A',
    fontWeight: '700',
  },

  occupiedBadge: {
    backgroundColor:
      'rgba(255,176,32,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  occupiedText: {
    color: '#FFB020',
    fontWeight: '700',
  },

  cleaningBadge: {
    backgroundColor:
      'rgba(255,92,92,0.14)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  cleaningText: {
    color: '#FF5C5C',
    fontWeight: '700',
  },

  featuresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 22,
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151821',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    marginRight: 10,
    marginBottom: 10,
  },

  featureText: {
    color: '#DDD',
    marginLeft: 6,
    fontSize: 13,
  },

  bottomRow: {
    marginTop: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  priceLabel: {
    color: '#777',
    fontSize: 13,
  },

  priceValue: {
    color: '#D4AF37',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 6,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  editBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor:
      'rgba(212,175,55,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  viewBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 18,
  },

  viewBtnText: {
    color: '#111',
    fontWeight: '800',
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 34,
    marginBottom: 18,
  },

  analyticsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  analyticsCard: {
    width: width * 0.27,
    backgroundColor: '#151821',
    borderRadius: 24,
    paddingVertical: 24,
    alignItems: 'center',
  },

  analyticsValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 14,
  },

  analyticsLabel: {
    color: '#888',
    marginTop: 8,
    fontSize: 13,
  },

  floatingBtn: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },
});