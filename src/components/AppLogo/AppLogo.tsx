import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './AppLogoStyles';
import appLogo from '../../../assets/logo-app.png';


export function AppLogo() {
  return (
    <View>
        <Text style={styles.title}>Infinit Pass App</Text>
        <Image source={appLogo}
        style={{
            resizeMode: 'contain',
            height:350,
        }} 
        />
    </View>
  );
}