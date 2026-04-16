import { Roboto_400Regular, Roboto_500Medium, Roboto_700Bold, useFonts } from '@expo-google-fonts/roboto';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import api from '../../service/api';
import { THEME } from '../../styles/Theme';
import { handleApiError, validateRegisterFields } from '../../utils/apiErrorHandler';

const { width, height } = Dimensions.get('window');

export const RegisterScreen: React.FC = () => {
  const router = useRouter();
  const translateY = useRef(new Animated.Value(60)).current;

  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async () => {
    // Validações básicas
    const validationError = validateRegisterFields(name, email, password, confirmPassword);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/createRegister', {
        nome: name,
        email,
        senha: password,
        confirmacaoSenha: confirmPassword,
      });
      console.log(response.data);

      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      alert('Usuário criado com sucesso! Faça login agora.');
      router.replace('/auth/Login');
    } catch (error) {
      const apiError = handleApiError(error);
      setError(apiError.message);
      console.error('Erro ao criar usuário:', apiError);
    } finally {
      setLoading(false);
    }
  };

  let [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  if (!fontsLoaded) {
    return <ActivityIndicator size="large" color={THEME.colors.secondary} style={{ flex: 1 }} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <View style={styles.headerBackground}>
        <View style={[styles.intersect, styles.intersectLarge, { backgroundColor: THEME.colors.accent, zIndex: 1 }]} />
        <View style={[styles.intersect, styles.intersectMedium, { backgroundColor: THEME.colors.secondary, zIndex: 2 }]} />
        <View style={[styles.intersect, styles.intersectSmall, { backgroundColor: THEME.colors.primary, zIndex: 3 }]} />
      </View>

      <Animated.View style={[styles.loginCard, { zIndex: 5, transform: [{ translateY }] }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={20} color={THEME.colors.secondary} />
          <Text style={styles.backButtonText}>Voltar ao Login</Text>
        </TouchableOpacity>

        <Text style={styles.loginTitle}>REGISTRAR-SE</Text>

        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="account-outline" size={20} color={THEME.colors.primary} style={styles.inputIcon} />
          <TextInput
            textContentType="name"
            placeholder="Nome"
            placeholderTextColor={THEME.colors.placeholder}
            style={styles.inputField}
            value={name}
            onChangeText={setName}
            editable={!loading}
          />
        </View>

        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="email-outline" size={20} color={THEME.colors.primary} style={styles.inputIcon} />
          <TextInput
            textContentType="emailAddress"
            placeholder="Email"
            placeholderTextColor={THEME.colors.placeholder}
            style={styles.inputField}
            value={email}
            onChangeText={setEmail}
            editable={!loading}
          />
        </View>

        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="lock-outline" size={20} color={THEME.colors.primary} style={styles.inputIcon} />
          <TextInput
            textContentType="password"
            placeholder="Senha"
            placeholderTextColor={THEME.colors.placeholder}
            secureTextEntry
            style={styles.inputField}
            value={password}
            onChangeText={setPassword}
            editable={!loading}
          />
        </View>

        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="lock-check-outline" size={20} color={THEME.colors.primary} style={styles.inputIcon} />
          <TextInput
            textContentType="password"
            placeholder="Confirmar Senha"
            placeholderTextColor={THEME.colors.placeholder}
            secureTextEntry
            style={styles.inputField}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            editable={!loading}
          />
        </View>

        <TouchableOpacity style={[styles.loginButton, loading && styles.loginButtonDisabled]} onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator size="small" color={THEME.colors.background} />
          ) : (
            <Text style={styles.loginButtonText}>REGISTRAR</Text>
          )}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.primary,
  },
  headerBackground: { 
    flex: 0.4, // Ocupa exatamente 40% da altura da tela
    position: 'relative',
    justifyContent: 'center'
  },
  intersect: { 
    position: 'absolute', 
    width: '100%', 
    top: 0,
    borderRadius: 50
  },
  intersectLarge: {
    height: 140,
  },
  intersectMedium: {
    height: 105,
  },
  intersectSmall: {
    height: 70,
  },
  loginCard: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    paddingHorizontal: 24,
    paddingTop: 24,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButtonText: {
    fontFamily: THEME.fonts.medium,
    fontSize: 16,
    color: THEME.colors.secondary,
    marginLeft: 8,
  },
  loginTitle: {
    fontFamily: THEME.fonts.bold,
    fontSize: 32,
    color: THEME.colors.secondary,
    marginBottom: 30,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.white,
    height: 42,
    borderRadius: 80,
    marginBottom: 14,
    paddingHorizontal: 16,
    elevation: 2,
  },
  inputIcon: { marginRight: 10 },
  inputField: {
    flex: 1,
    fontFamily: THEME.fonts.medium,
    fontSize: 15,
    color: THEME.colors.primary,
  },
  loginButton: {
    backgroundColor: THEME.colors.secondary,
    height: 42,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  loginButtonDisabled: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },
  loginButtonText: {
    fontFamily: THEME.fonts.medium,
    fontSize: 15,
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
    marginTop: 30,
    alignItems: 'center',
  },
  registerText: {
    fontFamily: THEME.fonts.medium,
    fontSize: 12,
    color: THEME.colors.primary,
  },
});
