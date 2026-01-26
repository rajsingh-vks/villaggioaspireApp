import React from 'react';
import {
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  View,
} from 'react-native';
import colors from '../../../theme/colors';

const DATA = [
  {
    id: '1',
    title: 'Luxury Resorts',
    description: 'Discover world-class resorts and accommodations',
    emoji: '🏨',
    color: '#FEF3C7',
  },
  {
    id: '2',
    title: 'Fine Dining',
    description: 'Explore culinary experiences and meal bookings',
    emoji: '🍽️',
    color: '#DCFCE7',
  },
];

export interface Hotel {
  id: string | number;
  name: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  discount?: number;
  amenities?: string[];
}

interface CardListProps {
  category?: string;
  data?: Hotel[];
}

export default function CardList({ category, data }: CardListProps) {
  // If data is provided, render hotels; otherwise, render static DATA
  const renderData = data || DATA;
  const isHotelData = !!data;

  return (
    <FlatList
      data={renderData as any}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => {
        if (isHotelData) {
          const hotelItem = item as Hotel;
          // Render hotel card
          return (
            <TouchableOpacity style={styles.hotelCard} activeOpacity={0.8}>
              {hotelItem.image ? (
                <Image source={{ uri: String(hotelItem.image) }} style={styles.image} />
              ) : null}
              <View style={styles.info}>
                <View style={styles.header}>
                  <Text style={styles.title}>{String(hotelItem.name)}</Text>
                  {hotelItem.discount && hotelItem.discount > 0 && (
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>{`${hotelItem.discount}% OFF`}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.location}>
                  <Text>📍 </Text>
                  <Text>{String(hotelItem.location)}</Text>
                </Text>
                {(hotelItem.amenities?.length ?? 0) > 0 && (
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <Text style={styles.amenities}>🏨 </Text>
                    <Text style={styles.amenities}>{hotelItem.amenities?.join(' • ')}</Text>
                  </View>
                )}
                <View style={styles.footer}>
                  <Text style={styles.price}>{`$${hotelItem.price}/night`}</Text>
                  <Text style={styles.rating}>⭐ {String(hotelItem.rating)}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        } else {
          const staticItem = item as { id: string; title: string; description: string; emoji: string; color: string; };
          // Render static card
          return (
            <TouchableOpacity style={[styles.card, { backgroundColor: staticItem.color }]}> 
              <Text style={styles.emoji}>{String(staticItem.emoji)}</Text>
              <Text style={styles.title}>{String(staticItem.title)}</Text>
              <Text style={styles.desc}>{String(staticItem.description)}</Text>
            </TouchableOpacity>
          );
        }
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  emoji: {
    fontSize: 36,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  desc: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 6,
  },
  hotelCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 180,
  },
  info: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  discountBadge: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  location: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 6,
  },
  amenities: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
  },
});
