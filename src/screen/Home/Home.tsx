import React from 'react';
import { Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import styles from './styles';
import { AppLogo } from '../../components/AppLogo/AppLogo';
import { AppTextInput } from '../../components/AppTextInput/AppTextInput';
import { AppButton } from '../../components/AppButton/AppButton';

export default function Home() {
  return (
    <View style={styles.appContainer}>

      <View style={styles.logoContainer}>
      <AppLogo />
      </View>
      <View style={styles.inputContainer} >
      
      <AppButton/>
      </View>
      
      <StatusBar style="light" />
    </View>
  )
}

