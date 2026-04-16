import { Roboto_400Regular, Roboto_500Medium, Roboto_700Bold, useFonts } from '@expo-google-fonts/roboto';
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Keyboard, Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CustomInput } from '../../components/CustomInput';
import api from '../../service/api';
import { THEME } from '../../styles/Theme';
import { handleApiError, validateLoginFields } from '../../utils/apiErrorHandler';


const { width } = Dimensions.get('window');

export const LoginScraurteen = () => {
  const router = useRouter();
  const fadeOpacity = useRef(new Animated.Value(0)).current;
  // Referência para o deslizamento lateral
  const slideX = useRef(new Animated.Value(0)).current;

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleLogin = async () => {
    // Validação básica
    const validationError = validateLoginFields(email, password);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/login', {
        email,
        senha: password
      });
      console.log(response.data);
      router.replace('/main/Home' as any)
    } catch (error) {
      const apiError = handleApiError(error);
      setError(apiError.message);
      console.error('Erro ao fazer login:', apiError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    
    // Entrada inicial
    Animated.timing(fadeOpacity, {
      toValue: 1,
      duration: 450,
      useNativeDriver: true,
    }).start();

    // Listeners do Teclado
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, () => {
      Animated.timing(slideX, {
        toValue: width, // Desliza para fora (direita)
        duration: 300,
        useNativeDriver: true,
      }).start();
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      Animated.spring(slideX, {
        toValue: 0, // Volta para a posição original
        useNativeDriver: true,
        bounciness: 4,
      }).start();
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleRegister = () => {
    Animated.timing(fadeOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => router.push('/auth/Register'));
  };

  let [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* HEADER */}
      <View style={styles.headerBackground}>
        <View style={[styles.intersect, styles.intersectLarge, { backgroundColor: THEME.colors.accent, zIndex: 1 }]} />
        <View style={[styles.intersect, styles.intersectMedium, { backgroundColor: THEME.colors.secondary, zIndex: 2 }]} />
        <View style={[styles.intersect, styles.intersectSmall, { backgroundColor: THEME.colors.primary, zIndex: 3 }]} />

        {/* Grupo de boas vindas com Fade e Slide */}
        <Animated.View style={[
          styles.welcomeGroup, 
          { 
            opacity: fadeOpacity,
            transform: [{ translateX: slideX }]
          }
        ]}> 
          <Text style={styles.welcomeText}>BEM-VINDO</Text>
          <Text style={styles.subtitle}>ao Familia Segura</Text>
        </Animated.View>

        {/* Imagem com Fade e Slide */}
        <Animated.Image 
          source={require('../../../assets/images/undraw_family.png')} 
          style={[
            styles.familyImage, 
            { 
              opacity: fadeOpacity,
              transform: [{ translateX: slideX }]
            }
          ]}
          resizeMode="contain"
        />
      </View>

      {/* CARD */}
      <View style={styles.loginCard}>
        <Text style={styles.loginTitle}>LOGIN</Text>

        {error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <CustomInput iconName="mail" placeholder="Email" value={email} onChangeText={setEmail} editable={!loading} />
        <CustomInput iconName="lock-closed" placeholder="Senha" secureTextEntry value={password} onChangeText={setPassword} editable={!loading} />

        <TouchableOpacity>
          <Text style={styles.forgotText}>Esqueceu a senha</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.mainButton, loading && styles.mainButtonDisabled]} onPress={handleLogin} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'CARREGANDO...' : 'LOGIN'}</Text>
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <Text style={styles.footerText}>Nao possui registro ainda? </Text>
          <TouchableOpacity onPress={handleRegister} disabled={loading}>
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
    backgroundColor: THEME.colors.primary 
  },
  headerBackground: { 
    flex: 0.4, 
    position: 'relative',
    justifyContent: 'center',
    // Adicionado overflow hidden para a imagem não aparecer fora da tela ao deslizar
    overflow: 'hidden' 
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
  welcomeGroup: { 
    paddingLeft: 20,
    marginTop: 90, 
    zIndex: 10 
  },
  welcomeText: { 
    fontFamily: THEME.fonts.bold, 
    fontSize: 32, 
    color: THEME.colors.background 
  },
  subtitle: { 
    fontFamily: THEME.fonts.regular, 
    fontSize: 14, 
    color: THEME.colors.background 
  },
  familyImage: { 
    position: 'absolute', 
    bottom: 0, 
    right: 20, 
    zIndex: 15, 
    width: '55%', 
    height: '70%' 
  },
  loginCard: { 
    flex: 0.6, 
    backgroundColor: THEME.colors.background, 
    borderTopLeftRadius: 50, 
    borderTopRightRadius: 50, 
    paddingHorizontal: 24, 
    paddingTop: 32,
    zIndex: 5 
  },
  loginTitle: { 
    fontFamily: THEME.fonts.bold, 
    fontSize: 32, 
    color: THEME.colors.secondary, 
    marginBottom: 30 
  },
  forgotText: { 
    fontFamily: THEME.fonts.medium, 
    fontSize: 12, 
    color: THEME.colors.primary, 
    textAlign: 'right' 
  },
  mainButton: { 
    backgroundColor: THEME.colors.secondary, 
    height: 48, 
    borderRadius: 80, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 30 
  },
  mainButtonDisabled: {
    backgroundColor: '#CCCCCC',
    opacity: 0.6,
  },
  buttonText: { 
    fontFamily: THEME.fonts.medium, 
    fontSize: 16, 
    color: THEME.colors.background 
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
    marginTop: '20%', 
    marginBottom: 20,
    flexDirection: 'row', 
    justifyContent: 'center' 
  },
  footerText: { 
    fontFamily: THEME.fonts.medium, 
    fontSize: 12, 
    color: THEME.colors.primary 
  },
  linkText: { 
    fontFamily: THEME.fonts.bold, 
    fontSize: 12, 
    color: THEME.colors.primary 
  },
});