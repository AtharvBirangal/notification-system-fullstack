import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NotificationType } from '../../utils/mockNotifications';

const COLOR_MAP: Record<NotificationType, string> = {
  transactional: '#2b6cb0', // blue
  marketing: '#6b46c1', // purple
  alerts: '#c53030', // red
  updates: '#2f855a', // green
};

const Badge = ({ type }: { type: NotificationType }) => {
  const bg = COLOR_MAP[type] || '#666';
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={styles.text}>{type.charAt(0).toUpperCase()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: 'white', fontWeight: '700' },
});

export default Badge;
