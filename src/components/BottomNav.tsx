import Ionicons from '@expo/vector-icons/Ionicons';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { THEME } from '../styles/Theme';

export const BottomNav = () => {
  const router = useRouter();
  const pathname = usePathname();

  type NavItem = {
    id: string;
    label: string;
    href: string;
    iconName: string;
  };

  const items: NavItem[] = [
    { id: "dashboard", label: "Inicio", href: "/main/Home", iconName: "home-outline" },
    { id: "children", label: "Filhos", href: "/main/Children", iconName: "people-circle-outline" },
    { id: "apps", label: "Comunidade", href: "/main/Community", iconName: "apps-outline" },
    { id: "reports", label: "Relatorios", href: "/main/Reports", iconName: "analytics-outline" },
    { id: "profile", label: "Perfil", href: "/main/Profile", iconName: "person-circle-outline" },
  ];

  return (
    <View style={styles.container}>
      {items.map((item) => {
        const isActive = pathname === item.href;
        
        return (
          <TouchableOpacity 
            key={item.id} 
            onPress={() => router.push(item.href)}
            style={styles.navItem}
          >
            <Ionicons 
              name={(isActive ? item.iconName.replace('-outline', '') : item.iconName) as any} 
              size={22} 
              color={isActive ? THEME.colors.secondary : '#A0A0A0'} 
            />
            <Text style={[styles.label, { color: isActive ? THEME.colors.secondary : '#A0A0A0' }]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 65,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 10,
  },
  navItem: { alignItems: 'center' },
  label: { fontSize: 12, marginTop: 4, fontFamily: THEME.fonts.medium }
});