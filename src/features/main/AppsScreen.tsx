import { Roboto_400Regular, Roboto_500Medium, Roboto_700Bold, useFonts } from '@expo-google-fonts/roboto';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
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
import { THEME } from '../../styles/Theme';

const { width, height } = Dimensions.get('window');

export const AppsScreen: React.FC = () => {
  const router = useRouter();
  const translateY = useRef(new Animated.Value(60)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 450,
      useNativeDriver: false,
    }).start();
  }, []);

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

      {/* HEADER - Seguindo o padr�o de arcos, mas sem a fam�lia para dar foco ao formul�rio */}
           <View style={styles.headerBackground}>
             <View style={[styles.intersect, styles.intersectLarge, { backgroundColor: THEME.colors.accent, zIndex: 1 }]} />
             <View style={[styles.intersect, styles.intersectMedium, { backgroundColor: THEME.colors.secondary, zIndex: 2 }]} />
             <View style={[styles.intersect, styles.intersectSmall, { backgroundColor: THEME.colors.primary, zIndex: 3 }]} />
     
           </View>

      {/* CARD DE REGISTRO */}
      <Animated.View style={[styles.loginCard, { zIndex: 5, transform: [{ translateY }] }]}> 
        {/* Bot�o Voltar ao Login */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={20} color={THEME.colors.secondary} />
          <Text style={styles.backButtonText}>Voltar ao Login</Text>
        </TouchableOpacity>

        <Text style={styles.loginTitle}>REGISTRAR-SE</Text>

        {/* Campo Email */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="email-outline" size={20} color={THEME.colors.primary} style={styles.inputIcon} />
          <TextInput placeholder="Email" placeholderTextColor={THEME.colors.placeholder} style={styles.inputField} />
        </View>

        {/* Campo Senha */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="lock-outline" size={20} color={THEME.colors.primary} style={styles.inputIcon} />
          <TextInput placeholder="Senha" placeholderTextColor={THEME.colors.placeholder} secureTextEntry style={styles.inputField} />
        </View>

        {/* NOVO: Campo Confirmar Senha */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="lock-check-outline" size={20} color={THEME.colors.primary} style={styles.inputIcon} />
          <TextInput placeholder="Confirmar Senha" placeholderTextColor={THEME.colors.placeholder} secureTextEntry style={styles.inputField} />
        </View>

        {/* Bot�o de A��o - Agora corrigido para REGISTRAR */}
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginButtonText}>REGISTRAR</Text>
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
  loginButtonText: {
    fontFamily: THEME.fonts.medium,
    fontSize: 15,
    color: THEME.colors.background,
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
