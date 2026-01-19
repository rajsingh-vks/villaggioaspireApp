import React from 'react';
import {
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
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

export default function CardList({ category }: { category: string }) {
  return (
    <FlatList
      data={DATA}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <TouchableOpacity style={[styles.card, { backgroundColor: item.color }]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.desc}>{item.description}</Text>
        </TouchableOpacity>
      )}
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
});
