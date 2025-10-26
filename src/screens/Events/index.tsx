import { Text, View } from 'react-native';
import React from 'react';
import styles from './styles';

const Events = () => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.headerTxt}>{'Events'}</Text>
      </View>
    </View>
  );
};

export default Events;
