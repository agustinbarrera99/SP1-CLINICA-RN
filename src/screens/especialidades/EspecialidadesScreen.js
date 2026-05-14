import { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { useFocusEffect } from '@react-navigation/native';

const db = SQLite.openDatabaseSync('clinica.db');

export default function EspecialidadesScreen({ navigation }) {
  const [especialidades, setEspecialidades] = useState([]);

  const cargarEspecialidades = () => {
    const resultado = db.getAllSync('SELECT * FROM especialidades ORDER BY nombre');
    setEspecialidades(resultado);
  };

  useFocusEffect(
    useCallback(() => {
      cargarEspecialidades();
    }, [])
  );

  const eliminarEspecialidad = (id) => {
    Alert.alert(
      'Confirmar',
      '¿Querés eliminar esta especialidad?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            db.runSync('DELETE FROM especialidades WHERE id = ?', [id]);
            cargarEspecialidades();
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardInfo}>
        <Text style={styles.cardId}>#{item.id}</Text>
        <Text style={styles.cardNombre}>{item.nombre}</Text>
      </View>
      <TouchableOpacity onPress={() => eliminarEspecialidad(item.id)}>
        <Text style={styles.eliminar}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={especialidades}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay especialidades registradas</Text>
        }
      />
      <TouchableOpacity
        style={styles.botonAgregar}
        onPress={() => navigation.navigate('FormEspecialidad')}
      >
        <Text style={styles.botonAgregarTexto}>+ Nueva Especialidad</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cardId: {
    fontSize: 13,
    color: '#999',
  },
  cardNombre: {
    fontSize: 16,
    color: '#333',
  },
  eliminar: {
    color: '#e53935',
    fontWeight: 'bold',
  },
  vacio: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontSize: 15,
  },
  botonAgregar: {
    backgroundColor: '#2196F3',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  botonAgregarTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});