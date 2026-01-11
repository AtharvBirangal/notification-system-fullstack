import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const HomeScreen = () => {
  return (
    <View style={styles.container}>
        <Text style={styles.text}> Task 3: React Native Mobile App</Text>
        <Text style={styles.secondText}> Please Navigate to Notification Screen </Text>
    </View>
  )
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center' ,
    backgroundColor: 'lightblue',
    margin: 20,
    borderRadius: 20,
  },
  text:{
    fontSize: 20,
    color:'blue',
    fontWeight: '600',
  },
  secondText:{
    fontSize: 16,
    color:'black',
    marginTop: 10,
    fontWeight: '400',
  }
})
