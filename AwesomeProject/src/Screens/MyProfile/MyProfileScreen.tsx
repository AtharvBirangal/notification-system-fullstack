import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MyProfileScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>My Profile</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18 },
});

export default MyProfileScreen;
