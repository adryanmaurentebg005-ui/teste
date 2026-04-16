import { Roboto_400Regular, Roboto_500Medium, Roboto_700Bold, useFonts } from '@expo-google-fonts/roboto';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CustomInput } from '../../components/CustomInput';
import { useAuthStore } from '../../store/useAuthStore';
import { THEME } from '../../styles/Theme';
import { validateLoginFields } from '../../utils/apiErrorHandler';

export const LoginScreenTest = () => {
  const router = useRouter();
  const { login, loading, error, clearError } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const handleLogin = async () => {
    const validationError = validateLoginFields(email, password);
    if (validationError) {
      setLocalError(validationError);
      return;
    }

    setLocalError('');

    try {
      await login({ email, senha: password });
      router.replace('/main/Home' as any);
    } catch {
      // Store already updates error state.
    }
  };

  const displayedError = localError || error;

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <View style={styles.loginCard}>
        <Text style={styles.loginTitle}>LOGIN</Text>

        {displayedError ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{displayedError}</Text>
          </View>
        ) : null}

        <CustomInput
          iconName="mail"
          placeholder="Email"
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            if (localError) setLocalError('');
            if (error) clearError();
          }}
          editable={!loading}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <CustomInput
          iconName="lock-closed"
          placeholder="Senha"
          secureTextEntry
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            if (localError) setLocalError('');
            if (error) clearError();
          }}
          editable={!loading}
        />

        <TouchableOpacity style={[styles.mainButton, loading && styles.mainButtonDisabled]} onPress={handleLogin} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'CARREGANDO...' : 'LOGIN'}</Text>
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <Text style={styles.footerText}>Nao possui registro ainda? </Text>
          <TouchableOpacity onPress={() => router.push('/auth/Register')} disabled={loading}>
            <Text style={styles.linkText}>Registre-se</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: THEME.colors.primary,
    paddingHorizontal: 24,
  },
  loginCard: {
    width: '100%',
    backgroundColor: THEME.colors.background,
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  loginTitle: {
    fontFamily: THEME.fonts.bold,
    fontSize: 32,
    color: THEME.colors.secondary,
    marginBottom: 24,
    textAlign: 'center',
  },
  mainButton: {
    backgroundColor: THEME.colors.secondary,
    height: 48,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  mainButtonDisabled: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },
  buttonText: {
    fontFamily: THEME.fonts.medium,
    fontSize: 16,
    color: THEME.colors.background,
  },
  errorContainer: {
    backgroundColor: '#FFE5E5',
    borderLeftWidth: 4,
    borderLeftColor: '#FF0000',
    padding: 12,
    borderRadius: 5,
    marginBottom: 20,
  },
  errorText: {
    fontFamily: THEME.fonts.medium,
    fontSize: 13,
    color: '#C41E3A',
  },
  registerContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    fontFamily: THEME.fonts.medium,
    fontSize: 12,
    color: THEME.colors.primary,
  },
  linkText: {
    fontFamily: THEME.fonts.bold,
    fontSize: 12,
    color: THEME.colors.primary,
  },
});
