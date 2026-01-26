import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import colors from '../../theme/colors';
import Button from '../../components/Button';
import Input from '../../components/Input';

interface LoginScreenProps {
  navigation: {
    replace: (screenName: string) => void;
  };
}

// ...existing code...
const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 📤 SEND OTP
  const sendOtp = async () => {
    if (mobile.length !== 10) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile }),
      });

      if (!res.ok) throw new Error();

      setStep('otp');
    } catch {
      setError('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  // ✅ VERIFY OTP
  const verifyOtp = async () => {
    if (otp.length !== 6) {
      setError('Enter valid 6-digit OTP');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile, otp }),
      });

      if (!res.ok) throw new Error();

      // 💾 Save user
      await AsyncStorage.setItem(
        'user',
        JSON.stringify({ mobile })
      );

      // 🚀 Redirect to Home
      // navigation.replace('Home');
      navigation.replace('App');
    } catch {
      setError('OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.emoji}>📱</Text>
            <Text style={styles.title}>
              {step === 'mobile' ? 'Login with Mobile' : 'Verify OTP'}
            </Text>
            <Text style={styles.subtitle}>
              {step === 'mobile'
                ? 'We will send you a one-time password'
                : `OTP sent to +91 ${mobile}`}
            </Text>
          </View>

          {/* FORM */}
          <View style={styles.form}>
            {step === 'mobile' && (
              <Input
                label="Mobile Number"
                placeholder="9876543210"
                keyboardType="phone-pad"
                maxLength={10}
                value={mobile}
                onChangeText={(text: string) => {
                  setMobile(text.replace(/\D/g, ''));
                  setError(null);
                }}
                editable={!loading}
                error={error ?? undefined}
              />
            )}

            {step === 'otp' && (
              <Input
                label="Enter OTP"
                placeholder="123456"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={(text: string) => {
                  setOtp(text.replace(/\D/g, ''));
                  setError(null);
                }}
                editable={!loading}
                error={error ?? undefined}
              />
            )}

            <Button
              title={step === 'mobile' ? 'Send OTP' : 'Verify OTP'}
              onPress={step === 'mobile' ? sendOtp : verifyOtp}
              loading={loading}
              disabled={loading}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  emoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
  },
  form: {
    marginTop: 16,
  },
});
