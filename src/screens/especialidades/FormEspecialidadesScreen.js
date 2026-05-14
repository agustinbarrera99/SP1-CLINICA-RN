import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('clinica.db');

export default function FormEspecialidadScreen({ navigation }) {
  const [id, setId] = useState('');
  const [nombre, setNombre] = useState('');

  const handleGuardar = () => {
    if (!id || !nombre) {
      Alert.alert('Error', 'Completá todos los campos');
      return;
    }

    if (isNaN(id) || parseInt(id) <= 0) {
      Alert.alert('Error', 'El número de especialidad debe ser un entero positivo');
      return;
    }

    const existe = db.getFirstSync('SELECT * FROM especialidades WHERE id = ?', [parseInt(id)]);
    if (existe) {
      Alert.alert('Error', `Ya existe una especialidad con el número ${id}`);
      return;
    }

    db.runSync('INSERT INTO especialidades (id, nombre) VALUES (?, ?)', [parseInt(id), nombre.trim()]);
    Alert.alert('Éxito', 'Especialidad registrada correctamente', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Número de especialidad</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: 1"
        value={id}
        onChangeText={setId}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: Cardiología"
        value={nombre}
        onChangeText={setNombre}
      />

      <TouchableOpacity style={styles.button} onPress={handleGuardar}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});