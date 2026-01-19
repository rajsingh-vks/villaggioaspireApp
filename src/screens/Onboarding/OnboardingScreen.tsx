import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import colors from '../../theme/colors';
import Button from '../../components/Button';

interface OnboardingScreenProps {
  navigation: {
    replace: (screenName: string) => void;
  };
}

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const handleGetStarted = () => {
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Text style={styles.emoji}>🏖️</Text>
        </View>

        <Text style={styles.title}>Discover Your Perfect Stay</Text>
        <Text style={styles.subtitle}>
          Book resorts, meals, and experiences in one place. Your ultimate travel companion.
        </Text>

        <View style={styles.featuresContainer}>
          <View style={styles.feature}>
            <Text style={styles.featureEmoji}>🏨</Text>
            <Text style={styles.featureText}>Luxury Resorts</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureEmoji}>🍽️</Text>
            <Text style={styles.featureText}>Dining Options</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureEmoji}>🎯</Text>
            <Text style={styles.featureText}>Experiences</Text>
          </View>
        </View>
      </View>

      <Button
        title="Get Started"
        onPress={handleGetStarted}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  emoji: {
    fontSize: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: 40,
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 32,
  },
  feature: {
    alignItems: 'center',
  },
  featureEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  featureText: {
    fontSize: 12,
    color: colors.text,
    fontWeight: '600',
  },
});
