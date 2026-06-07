import { Image, ScrollView, StyleSheet, Text } from 'react-native';

export default function DetalleEncebollado() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>ENCEBOLLADO</Text>
      <Image source={require('../assets/encebollado.jpg')} style={styles.imagenGrande} />
      
      <Text style={styles.subtitulo}>INGREDIENTES</Text>
      <Text>• Atún</Text>
      <Text>• Yuca</Text>
      <Text>• Cebolla</Text>

      <Text style={styles.subtitulo}>PREPARACIÓN</Text>
      <Text>1. Cocinar la yuca</Text>
      <Text>2. Preparar el refrito</Text>
      <Text>3. Agregar el atún</Text>
      <Text>4. Servir caliente</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  imagenGrande: { width: '100%', height: 250, borderRadius: 10, marginBottom: 15 },
  titulo: { fontSize: 28, fontWeight: 'bold', marginVertical: 15, textAlign: 'center' },
  subtitulo: { fontSize: 20, fontWeight: 'bold', marginTop: 15, marginBottom: 5 }
});