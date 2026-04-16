import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { THEME } from '../../styles/Theme';
import { PostCard } from './PostCard'; // Componente que criamos antes

export const CommunityScreen = () => {
  // Exemplo de dados (isso viria do seu banco futuramente)
  const posts = [
    { id: '1', author: 'Ana Silva', content: 'Alguém conhece o jogo Roblox? É seguro para 8 anos?', category: 'Jogos', time: '1h atrás' },
    { id: '2', author: 'Carlos Pai', content: 'Dica: O documentário O Dilema das Redes é ótimo para ver com os filhos.', category: 'Dica', time: '2h atrás' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Comunidade Global</Text>
        <Text style={styles.subtitle}>Conecte-se com outros pais</Text>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard {...item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Botão de Nova Pergunta */}
      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons name="plus" size={30} color={THEME.colors.background} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.colors.background },
  header: { 
    padding: 20, 
    paddingTop: 60, 
    backgroundColor: THEME.colors.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30
  },
  title: { fontFamily: THEME.fonts.bold, fontSize: 24, color: THEME.colors.background },
  subtitle: { fontFamily: THEME.fonts.regular, fontSize: 14, color: THEME.colors.background, opacity: 0.8 },
  listContent: { padding: 16, paddingBottom: 100 },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: THEME.colors.secondary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  }
});