import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { THEME } from '../../styles/Theme';

type PostCardProps = {
  author: string;
  content: string;
  time: string;
  category: string;
};

export const PostCard: React.FC<PostCardProps> = ({ author, content, time, category }) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <Text style={styles.author}>{author}</Text>
      <View style={styles.tag}>
        <Text style={styles.tagText}>{category}</Text>
      </View>
    </View>
    <Text style={styles.content}>{content}</Text>
    <Text style={styles.time}>{time}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  author: {
    fontFamily: THEME.fonts.bold,
    color: THEME.colors.text,
    fontSize: 14,
  },
  tag: {
    backgroundColor: THEME.colors.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagText: {
    color: THEME.colors.secondary,
    fontSize: 12,
  },
  content: {
    fontSize: 14,
    color: THEME.colors.text,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  actionText: {
    color: THEME.colors.primary,
    marginLeft: 4,
    fontSize: 12,
  },
  time: {
    color: THEME.colors.placeholder,
    fontSize: 11,
  },
});