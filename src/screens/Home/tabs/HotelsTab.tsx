import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, Platform } from 'react-native';
import CardList from '../components/CardList';
import colors from '../../../theme/colors';

//const API_BASE_URL = 'http://localhost:3000';
const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

export default function HotelsTab() {
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      console.log('Fetching hotels from:', `${API_BASE_URL}/api/hotels`);
      const res = await fetch(`${API_BASE_URL}/api/hotels`);
      console.log('Response status:', res.status);

      if (!res.ok) {
        throw new Error('Failed to fetch hotels');
      }

      const data = await res.json();
      console.log('Fetched data:', data);

      // Transform the API data to match the expected Hotel interface
      const transformedHotels = data.data.map((hotel: any, index: number) => ({
        id: hotel._id || index + 1, // Use _id if available, otherwise index + 1
        name: hotel.title,
        location: hotel.address,
        price: hotel.pricePerNight,
        rating: hotel.rating,
        image: hotel.image,
        discount: hotel.discount,
        amenities: hotel.amenities,
      }));

      setHotels(transformedHotels);
    } catch (err) {
      console.error('Error fetching hotels:', err);
      setError('Unable to load hotels');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <Text style={{ color: '#000', fontSize: 16 }}>Unable to load hotels. Please check your connection.</Text>
      </View>
    );
  }

  if (hotels.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <Text style={{ color: '#000', fontSize: 16 }}>No hotels available at the moment.</Text>
      </View>
    );
  }

  return <CardList data={hotels} category="hotels" />;
}
