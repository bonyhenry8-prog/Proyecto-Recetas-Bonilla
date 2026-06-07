import { Image, ScrollView, StyleSheet, Text } from 'react-native';

export default function DetalleArroz() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>ARROZ CON POLLO</Text>
      <Image source={require('../assets/arroz.jpg')} style={styles.imagenGrande} />
      
      <Text style={styles.subtitulo}>INGREDIENTES</Text>
      <Text>• Arroz</Text>
      <Text>• Pollo desmenuzado</Text>
      <Text>• Verduras mixtas</Text>

      <Text style={styles.subtitulo}>PREPARACIÓN</Text>
      <Text>1. Cocinar el arroz</Text>
      <Text>2. Saltear las verduras</Text>
      <Text>3. Mezclar con el pollo</Text>
      <Text>4. Integrar todo y servir</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  imagenGrande: { width: '100%', height: 250, borderRadius: 10, marginBottom: 15 },
  titulo: { fontSize: 28, fontWeight: 'bold', marginVertical: 15, textAlign: 'center' },
  subtitulo: { fontSize: 20, fontWeight: 'bold', marginTop: 15, marginBottom: 5 }
});