import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Button } from 'react-native';
import { fetchNotifications, Notification } from '../../utils/mockNotifications';
import DetailModal from '../../Features/DetailModal/DetailModal';
import NotificationItem from '../../Components/Notification/NotificationItem';
import SearchBar from '../../Components/SearchBar';
import useDebouncedValue from '../../hooks/useDebouncedValue';
import socketService from '../../Socket/socketService';
import useSocket from '../../Socket/useSocket';
import { handleInAppMessage } from '../../Socket/actions';

const PAGE_SIZE = 20;

const NotificationsScreen = () => {
  const [items, setItems] = useState<Notification[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 400);
  const [selected, setSelected] = useState<Notification | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (reset = false) => {
    const nextPage = reset ? 1 : page;
    setLoading(true);
    try {
      const res = await fetchNotifications({ page: nextPage, pageSize: PAGE_SIZE, query: debouncedQuery });
      if (reset) {
        setItems(res.items);
        setPage(2);
      } else {
        setItems((p) => [...p, ...res.items]);
        setPage((p) => p + 1);
      }
      setHasMore(res.hasMore);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedQuery]);

  useEffect(() => {
    // When query changes (debounced), reset list
    load(true);
  }, [debouncedQuery]);

  useEffect(() => {
    // initial load
    load(true);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await load(true);
    setRefreshing(false);
  };

  // Hook into socket in-app messages (no auto-connect by default in this example)
  useSocket({
    onInAppMessage: (payload) => {
      // Call a dummy action for received in-app messages (replace with app-specific behavior)
      handleInAppMessage(payload);

      // Optionally, prepend the incoming message to the notification list so the UI reflects it
      setItems((prev) => [{ id: payload.id, type: payload.type as any, title: payload.title, body: payload.body ?? '', timestamp: payload.timestamp ?? Date.now(), read: false }, ...prev]);
    },
  });

  const open = (n: Notification) => {
    // mark read optimistically
    setItems((prev) => prev.map((it) => (it.id === n.id ? { ...it, read: true } : it)));
    setSelected(n);
  };

  const close = () => setSelected(null);

  const renderFooter = () => {
    if (!hasMore) return <View style={{ padding: 20 }}><Text style={{ textAlign: 'center', color: '#666' }}>No more notifications</Text></View>;
    if (loading) return <ActivityIndicator style={{ padding: 12 }} />;
    return (
      <View style={{ padding: 12 }}>
        <Button title="Load more" onPress={() => load(false)} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChange={setQuery} />
      <View style={{ paddingHorizontal: 12, paddingBottom: 6 }}>
        <Button title="Simulate incoming message" onPress={() => socketService.simulateInAppMessage()} />
      </View>
      <FlatList
        data={items}
        renderItem={({ item }) => <NotificationItem item={item} onPress={open} />}
        keyExtractor={(i) => i.id}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        refreshing={refreshing}
        onRefresh={onRefresh}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        removeClippedSubviews
        getItemLayout={(data, index) => ({ length: 84, offset: 84 * index, index })}
      />

      <DetailModal
        visible={!!selected}
        onClose={close}
        title={selected?.title}
        body={selected?.body}
        meta={`Type: ${selected?.type} • ${selected ? new Date(selected.timestamp).toLocaleString() : ''}`}
      />
    </View>
  );
};

const modalStyles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modal: { backgroundColor: '#fff', borderRadius: 8, padding: 16 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  body: { color: '#333', marginBottom: 10 },
  meta: { color: '#777', marginBottom: 12 },
  close: { backgroundColor: '#2b6cb0', padding: 10, borderRadius: 6, alignItems: 'center' },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
});

export default NotificationsScreen;
