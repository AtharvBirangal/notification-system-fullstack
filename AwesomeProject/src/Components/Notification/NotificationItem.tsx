import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Notification } from '../../utils/mockNotifications';
import Badge from './Badge';
import { relativeTime } from '../../utils/time';

type Props = {
  item: Notification;
  onPress: (item: Notification) => void;
};

const NotificationItem = ({ item, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={() => onPress(item)} style={[styles.row, item.read ? styles.read : styles.unread]}
      accessibilityRole="button">
      <Badge type={item.type} />
      <View style={styles.content}>
        <Text numberOfLines={1} style={[styles.title, item.read ? styles.titleRead : null]}>{item.title}</Text>
        <Text numberOfLines={2} style={styles.body}>{item.body}</Text>
      </View>
      <View style={styles.meta}>
        <Text style={styles.time}>{relativeTime(item.timestamp)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', padding: 12, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee' },
  content: { flex: 1, marginLeft: 12 },
  title: { fontWeight: '700', fontSize: 14 },
  titleRead: { color: '#888' },
  body: { color: '#555', marginTop: 2 },
  meta: { marginLeft: 8, alignItems: 'flex-end' },
  time: { color: '#999', fontSize: 12 },
  unread: { backgroundColor: '#fff' },
read:   { backgroundColor: '#e6e6e6' },

});

export default React.memo(NotificationItem);
