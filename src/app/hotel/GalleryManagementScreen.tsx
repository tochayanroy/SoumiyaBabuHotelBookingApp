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
  Feather,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const galleryImages = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200',
    title: 'Luxury Suite',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200',
    title: 'Hotel Lobby',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200',
    title: 'Premium Room',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200',
    title: 'Swimming Pool',
  },
  {
    id: 5,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200',
    title: 'Restaurant',
  },
  {
    id: 6,
    image:
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1200',
    title: 'Rooftop Lounge',
  },
];

export default function HotelGalleryManagement() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
          >
            <Ionicons
              name="menu-outline"
              size={26}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Gallery Management
          </Text>

          <TouchableOpacity
            style={styles.iconBtn}
          >
            <Feather
              name="upload"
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
                Total Media Files
              </Text>

              <Text style={styles.topValue}>
                248 Photos
              </Text>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="images-outline"
                size={18}
                color="#111"
              />

              <Text style={styles.badgeText}>
                Gallery
              </Text>
            </View>
          </View>

          <Text style={styles.topDescription}>
            Manage hotel photos, room
            images, promotional banners,
            and gallery visibility.
          </Text>

          {/* STATS */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                248
              </Text>

              <Text style={styles.statLabel}>
                Images
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                12
              </Text>

              <Text style={styles.statLabel}>
                Videos
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                4.8★
              </Text>

              <Text style={styles.statLabel}>
                Rating
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* ACTION BUTTONS */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionBtn}
          >
            <Ionicons
              name="cloud-upload-outline"
              size={22}
              color="#D4AF37"
            />

            <Text style={styles.actionText}>
              Upload
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
          >
            <Ionicons
              name="create-outline"
              size={22}
              color="#D4AF37"
            />

            <Text style={styles.actionText}>
              Edit
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
          >
            <Ionicons
              name="trash-outline"
              size={22}
              color="#FF5C5C"
            />

            <Text style={styles.actionText}>
              Delete
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
          >
            <Ionicons
              name="eye-outline"
              size={22}
              color="#D4AF37"
            />

            <Text style={styles.actionText}>
              Preview
            </Text>
          </TouchableOpacity>
        </View>

        {/* SECTION TITLE */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Hotel Gallery
          </Text>

          <TouchableOpacity>
            <Text style={styles.viewAllText}>
              View All
            </Text>
          </TouchableOpacity>
        </View>

        {/* GALLERY GRID */}
        <View style={styles.galleryGrid}>
          {galleryImages.map((item) => (
            <View
              key={item.id}
              style={styles.galleryCard}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.galleryImage}
              />

              <LinearGradient
                colors={[
                  'transparent',
                  'rgba(0,0,0,0.85)',
                ]}
                style={styles.imageOverlay}
              >
                <View style={styles.imageTop}>
                  <TouchableOpacity
                    style={styles.smallIconBtn}
                  >
                    <Feather
                      name="edit-2"
                      size={16}
                      color="#fff"
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.smallIconBtn}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={16}
                      color="#FF5C5C"
                    />
                  </TouchableOpacity>
                </View>

                <View>
                  <Text style={styles.imageTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.imageSubtitle}>
                    Premium Collection
                  </Text>
                </View>
              </LinearGradient>
            </View>
          ))}
        </View>

        {/* STORAGE INFO */}
        <Text style={styles.sectionTitle}>
          Storage Analytics
        </Text>

        <LinearGradient
          colors={['#1A1D24', '#111318']}
          style={styles.storageCard}
        >
          <View style={styles.storageRow}>
            <View style={styles.storageLeft}>
              <MaterialCommunityIcons
                name="harddisk"
                size={30}
                color="#D4AF37"
              />

              <View style={{ marginLeft: 16 }}>
                <Text style={styles.storageTitle}>
                  Used Storage
                </Text>

                <Text style={styles.storageSub}>
                  48.5 GB of 100 GB
                </Text>
              </View>
            </View>

            <Text style={styles.storagePercent}>
              48%
            </Text>
          </View>

          {/* PROGRESS */}
          <View style={styles.progressBar}>
            <View
              style={styles.progressFill}
            />
          </View>

          <View style={styles.storageStats}>
            <View style={styles.storageMini}>
              <Text style={styles.storageMiniValue}>
                248
              </Text>

              <Text style={styles.storageMiniLabel}>
                Images
              </Text>
            </View>

            <View style={styles.storageMini}>
              <Text style={styles.storageMiniValue}>
                12
              </Text>

              <Text style={styles.storageMiniLabel}>
                Videos
              </Text>
            </View>

            <View style={styles.storageMini}>
              <Text style={styles.storageMiniValue}>
                4K
              </Text>

              <Text style={styles.storageMiniLabel}>
                Quality
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* CATEGORY SECTION */}
        <Text style={styles.sectionTitle}>
          Gallery Categories
        </Text>

        <View style={styles.categoryRow}>
          <View style={styles.categoryCard}>
            <Ionicons
              name="bed-outline"
              size={26}
              color="#D4AF37"
            />

            <Text style={styles.categoryTitle}>
              Rooms
            </Text>

            <Text style={styles.categoryCount}>
              84 Photos
            </Text>
          </View>

          <View style={styles.categoryCard}>
            <Ionicons
              name="restaurant-outline"
              size={26}
              color="#D4AF37"
            />

            <Text style={styles.categoryTitle}>
              Dining
            </Text>

            <Text style={styles.categoryCount}>
              42 Photos
            </Text>
          </View>
        </View>

        <View style={styles.categoryRow}>
          <View style={styles.categoryCard}>
            <MaterialCommunityIcons
              name="pool"
              size={26}
              color="#D4AF37"
            />

            <Text style={styles.categoryTitle}>
              Pool
            </Text>

            <Text style={styles.categoryCount}>
              18 Photos
            </Text>
          </View>

          <View style={styles.categoryCard}>
            <Ionicons
              name="business-outline"
              size={26}
              color="#D4AF37"
            />

            <Text style={styles.categoryTitle}>
              Lobby
            </Text>

            <Text style={styles.categoryCount}>
              26 Photos
            </Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* FLOAT BUTTON */}
      <TouchableOpacity
        style={styles.floatingBtn}
      >
        <Ionicons
          name="add"
          size={30}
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

  topCard: {
    marginTop: 30,
    borderRadius: 34,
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
    fontSize: 36,
    fontWeight: '800',
    marginTop: 10,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.28)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  badgeText: {
    color: '#111',
    fontWeight: '800',
    marginLeft: 8,
  },

  topDescription: {
    color: '#FFF7DA',
    marginTop: 18,
    lineHeight: 22,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  statCard: {
    width: width * 0.24,
    backgroundColor:
      'rgba(255,255,255,0.18)',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
  },

  statValue: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },

  statLabel: {
    color: '#FFF7DA',
    marginTop: 8,
    fontSize: 12,
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
    flexWrap: 'wrap',
  },

  actionBtn: {
    width: '23%',
    backgroundColor: '#151821',
    borderRadius: 24,
    paddingVertical: 20,
    alignItems: 'center',
  },

  actionText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 12,
    fontWeight: '600',
  },

  sectionHeader: {
    marginTop: 38,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 36,
    marginBottom: 18,
  },

  viewAllText: {
    color: '#D4AF37',
    fontWeight: '700',
  },

  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  galleryCard: {
    width: '48%',
    height: 240,
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 18,
    backgroundColor: '#151821',
  },

  galleryImage: {
    width: '100%',
    height: '100%',
  },

  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    height: '100%',
    justifyContent: 'space-between',
  },

  imageTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  smallIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor:
      'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  imageSubtitle: {
    color: '#DDD',
    marginTop: 6,
    fontSize: 12,
  },

  storageCard: {
    borderRadius: 30,
    padding: 24,
  },

  storageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  storageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  storageTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  storageSub: {
    color: '#777',
    marginTop: 6,
  },

  storagePercent: {
    color: '#D4AF37',
    fontSize: 24,
    fontWeight: '800',
  },

  progressBar: {
    width: '100%',
    height: 10,
    backgroundColor: '#232731',
    borderRadius: 10,
    marginTop: 24,
    overflow: 'hidden',
  },

  progressFill: {
    width: '48%',
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 10,
  },

  storageStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
  },

  storageMini: {
    width: width * 0.23,
    backgroundColor: '#151821',
    borderRadius: 22,
    paddingVertical: 18,
    alignItems: 'center',
  },

  storageMiniValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },

  storageMiniLabel: {
    color: '#777',
    marginTop: 8,
    fontSize: 12,
  },

  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  categoryCard: {
    width: '48%',
    backgroundColor: '#151821',
    borderRadius: 28,
    paddingVertical: 30,
    alignItems: 'center',
  },

  categoryTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 14,
  },

  categoryCount: {
    color: '#777',
    marginTop: 8,
  },

  floatingBtn: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 12,
  },
});