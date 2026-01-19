// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   SafeAreaView,
//   TouchableOpacity,
//   Image,
// } from 'react-native';
// import colors from '../../theme/colors';

// interface Card {
//   id: string;
//   title: string;
//   description: string;
//   emoji: string;
//   color: string;
// }

// const DATA: Card[] = [
//   {
//     id: '1',
//     title: 'Luxury Resorts',
//     description: 'Discover world-class resorts and accommodations',
//     emoji: '🏨',
//     color: '#FEF3C7',
//   },
//   {
//     id: '2',
//     title: 'Fine Dining',
//     description: 'Explore culinary experiences and meal bookings',
//     emoji: '🍽️',
//     color: '#DCFCE7',
//   },
//   {
//     id: '3',
//     title: 'Adventures',
//     description: 'Book exciting activities and experiences',
//     emoji: '🎯',
//     color: '#E0E7FF',
//   },
//   {
//     id: '4',
//     title: 'Wellness',
//     description: 'Spa treatments and relaxation packages',
//     emoji: '🧘',
//     color: '#F3E8FF',
//   },
// ];

// interface HomeScreenProps {
//   navigation: {
//     navigate: (screenName: string) => void;
//   };
// }

// export default function HomeScreen({ navigation }: HomeScreenProps) {
//   const [refreshing, setRefreshing] = useState(false);

//   const handleRefresh = () => {
//     setRefreshing(true);
//     setTimeout(() => setRefreshing(false), 1500);
//   };

//   const renderCard = ({ item }: { item: Card }) => (
//     <TouchableOpacity
//       style={[styles.card, { backgroundColor: item.color }]}
//       activeOpacity={0.7}
//       onPress={() => {
//         /* Handle card press */
//       }}
//     >
//       <Text style={styles.cardEmoji}>{item.emoji}</Text>
//       <Text style={styles.cardTitle}>{item.title}</Text>
//       <Text style={styles.cardDescription}>{item.description}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.headerContainer}>
//         <View>
//           <Text style={styles.greeting}>Hello, Guest! 👋</Text>
//           <Text style={styles.headerSubtitle}>What would you like to explore?</Text>
//         </View>
//         <TouchableOpacity
//           style={styles.profileButton}
//           onPress={() => {
//             /* Handle profile */
//           }}
//         >
//           <Text style={styles.profileText}>👤</Text>
//         </TouchableOpacity>
//       </View>

//       <FlatList
//         data={DATA}
//         keyExtractor={(item) => item.id}
//         renderItem={renderCard}
//         scrollEnabled={true}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         refreshing={refreshing}
//         onRefresh={handleRefresh}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: colors.background,
//   },
//   headerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 24,
//     paddingVertical: 16,
//     backgroundColor: colors.primary,
//   },
//   greeting: {
//     fontSize: 22,
//     fontWeight: '800',
//     color: '#fff',
//   },
//   headerSubtitle: {
//     fontSize: 14,
//     color: '#E0E7FF',
//     marginTop: 4,
//   },
//   profileButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     backgroundColor: 'rgba(255, 255, 255, 0.2)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   profileText: {
//     fontSize: 24,
//   },
//   listContent: {
//     padding: 16,
//     paddingBottom: 24,
//   },
//   card: {
//     padding: 20,
//     borderRadius: 16,
//     marginBottom: 16,
//     justifyContent: 'center',
//   },
//   cardEmoji: {
//     fontSize: 40,
//     marginBottom: 12,
//   },
//   cardTitle: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: colors.text,
//     marginBottom: 6,
//   },
//   cardDescription: {
//     fontSize: 14,
//     color: colors.gray,
//     lineHeight: 20,
//   },
// });



import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import colors from '../../theme/colors';
import HomeTopTabs from '../../navigation/HomeTopTabs';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <View>
          <Text style={styles.greeting}>Welcome back 👋</Text>
          <Text style={styles.headerSubtitle}>What would you like to explore?</Text>
        </View>

        <TouchableOpacity style={styles.profileButton}>
          <Text style={styles.profileText}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Top Tabs */}
      <HomeTopTabs />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: colors.primary,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E0E7FF',
    marginTop: 4,
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    fontSize: 24,
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  card: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    justifyContent: 'center',
  },
  cardEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
  },
});