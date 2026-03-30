import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Image,
  KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, ScrollView
} from 'react-native';
import { router } from 'expo-router';
import { api } from '../services/api';
import axios, {AxiosError} from 'axios';

export default function Search() {
  const [cemetery, setCemetery] = useState('');
  const [graveId, setGraveId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = async () => {
    try {
      const res = await api.get('/search', {
        params: { graveId, cemetery }
      });

      setErrorMsg('');

      console.log('Response:', res.data);

      router.push({
        pathname: '/map',
        params: { data: JSON.stringify(res.data) }
      });

    } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.error || 'Greška sa servera';
      setErrorMsg(message);
    } else {
      setErrorMsg('Neočekivana greška');
    }
  };
  }
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.image}>
            <Image
              source={require('../assets/images/flower.png')}
              style={{ width: 100, height: 100 }}
            />
          </View>

          <Text style={styles.title}>Pronađi grobno mesto</Text>

          <TextInput
            style={styles.input}
            placeholder="Unesi naziv groblja"
            value={cemetery}
            onChangeText={setCemetery}
          />

          <TextInput
            style={styles.input}
            placeholder="Unesi id grobnog mesta"
            value={graveId}
            onChangeText={setGraveId}
          />
          {errorMsg && (
            <Text style={{ color: 'red', marginTop: 10 }}>
              {errorMsg}
            </Text>
          )}

          <TouchableOpacity style={styles.button} onPress={handleSearch}>
            <Text style={styles.buttonText}>Pretraži</Text>
          </TouchableOpacity>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  image: {
    marginBottom: 20,
  },
});