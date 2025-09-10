import React, { useState } from 'react';
import {Text, Pressable } from 'react-native';

import { styles } from './AppButtonStyles';
import { AppTextInput } from '../AppTextInput/AppTextInput';
import generatePassword from '../../services/passwordService';

import * as Clipboard from 'expo-clipboard';


export function AppButton() {
  const[pass, SetPass] = useState('');

  function handleGenerateButton(){
    let generateToken = generatePassword
    SetPass(generateToken)
  }
  function handleCopyButton(){
    Clipboard.setStringAsync(pass)
  }
  return (
    <>
      <AppTextInput pass={pass} />

      <Pressable 
        onPress={handleGenerateButton} 
        style={styles.button}
      >
        <Text style={styles.text}>GENERATE🔐</Text>
      </Pressable>
      
      <Pressable 
        onPress={handleCopyButton}
        style={styles.button}
        >
          <Text style={styles.text}>♾️ COPY</Text>
      </Pressable>

    </>
  );
}