import { Image, ScrollView, StyleSheet, Text } from 'react-native';

export default function DetalleLasana() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>LASAÑA</Text>
      <Image source={require('../assets/lasana.jpg')} style={styles.imagenGrande} />
      
      <Text style={styles.subtitulo}>INGREDIENTES</Text>
      <Text>• Pasta para lasaña</Text>
      <Text>• Carne molida</Text>
      <Text>• Queso mozzarella</Text>

      <Text style={styles.subtitulo}>PREPARACIÓN</Text>
      <Text>1. Cocinar la pasta</Text>
      <Text>2. Sofreír la carne</Text>
      <Text>3. Armar capas con queso</Text>
      <Text>4. Hornear hasta gratinar</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  imagenGrande: { width: '100%', height: 250, borderRadius: 10, marginBottom: 15 },
  titulo: { fontSize: 28, fontWeight: 'bold', marginVertical: 15, textAlign: 'center' },
  subtitulo: { fontSize: 20, fontWeight: 'bold', marginTop: 15, marginBottom: 5 }
});