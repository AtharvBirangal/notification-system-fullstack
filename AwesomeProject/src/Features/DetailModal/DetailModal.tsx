import React from 'react';
import { Modal, View, Text, StyleSheet, Pressable } from 'react-native';

type Action = { label: string; onPress: () => void };

type Props = {
  visible: boolean;
  title?: string;
  body?: string;
  meta?: string | React.ReactNode;
  onClose: () => void;
  primaryAction?: Action;
  animationType?: 'none' | 'slide' | 'fade';
};

const DetailModal = ({ visible, title, body, meta, onClose, primaryAction, animationType = 'slide' }: Props) => {
  return (
    <Modal visible={visible} transparent animationType={animationType} onRequestClose={onClose}>
      <View style={styles.overlay}>
        {/* accessibilityRole='dialog' is invalid on Android and causes runtime errors; rely on accessibilityViewIsModal for modal semantics */}
        <View style={styles.modal} accessibilityViewIsModal={true} accessibilityLabel={title}>
          {title ? <Text style={styles.title}>{title}</Text> : null}
          {body ? <Text style={styles.body}>{body}</Text> : null}
          {meta ? <Text style={styles.meta}>{typeof meta === 'string' ? meta : meta}</Text> : null}

          <View style={styles.actions}>
            <Pressable style={styles.close} onPress={onClose} accessibilityRole="button">
              <Text style={styles.actionText}>Close</Text>
            </Pressable>
            {primaryAction ? (
              <Pressable style={styles.primary} onPress={primaryAction.onPress} accessibilityRole="button">
                <Text style={[styles.actionText, { fontWeight: '700' }]}>{primaryAction.label}</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modal: { backgroundColor: '#fff', borderRadius: 8, padding: 16 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  body: { color: '#333', marginBottom: 10 },
  meta: { color: '#777', marginBottom: 12 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  close: { backgroundColor: '#e2e8f0', padding: 10, borderRadius: 6, marginRight: 8 },
  primary: { backgroundColor: '#2b6cb0', padding: 10, borderRadius: 6 },
  actionText: { color: '#111' },
});

export default DetailModal;
