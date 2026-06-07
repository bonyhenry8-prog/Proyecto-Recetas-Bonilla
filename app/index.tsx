import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Inicio() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>RECETAS DE COCINA</Text>

      {/* Tarjeta Encebollado */}
      <View style={styles.card}>
        <Text style={styles.nombreReceta}>Encebollado</Text>
        <Image source={require('../assets/encebollado.jpg')} style={styles.imagen} />
        <Pressable onPress={() => router.push('/encebollado')} style={styles.boton}>
          <Text style={styles.textoBoton}>Ver Receta</Text>
        </Pressable>
      </View>

      {/* Tarjeta Lasaña */}
      <View style={styles.card}>
        <Text style={styles.nombreReceta}>Lasana</Text>
        <Image source={require('../assets/lasana.jpg')} style={styles.imagen} />
        <Pressable onPress={() => router.push('/lasana')} style={styles.boton}>
          <Text style={styles.textoBoton}>Ver Receta</Text>
        </Pressable>
      </View>

      {/* Tarjeta Arroz con Pollo */}
      <View style={styles.card}>
        <Text style={styles.nombreReceta}>Arroz con Pollo</Text>
        <Image source={require('../assets/arroz.jpg')} style={styles.imagen} />
        <Pressable onPress={() => router.push('/arroz')} style={styles.boton}>
          <Text style={styles.textoBoton}>Ver Receta</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f5f5f5' },
  titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 20 },
  imagen: { width: '100%', height: 150, borderRadius: 5, marginVertical: 10 },
  nombreReceta: { fontSize: 20, fontWeight: 'bold' },
  boton: { backgroundColor: '#007AFF', padding: 10, borderRadius: 5, alignItems: 'center' },
  textoBoton: { color: '#fff', fontWeight: 'bold' }
});