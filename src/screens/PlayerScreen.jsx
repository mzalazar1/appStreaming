import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import AudioPlayer from '../components/AudioPlayer';
import VideoPlayer from '../components/VideoPlayer';

const PlayerScreen = ({ route }) => {
  const { contentId, contentType } = route.params || {}; // "audio" o "video"
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simulación de fetch al backend
  useEffect(() => {
    const fetchContent = async () => {
      try {
        // 🔥 Reemplazá esta URL con la de tu backend
        const response = await fetch(
          `https://tu-backend.com/api/stream/${contentId}`,
        );
        const data = await response.json();

        // Ejemplo de respuesta esperada:
        // {
        //   "id": 1,
        //   "type": "audio",
        //   "title": "Programa Relax",
        //   "description": "Música tranquila para relajarse",
        //   "url": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        // }

        setContent(data);
      } catch (err) {
        console.error('Error al obtener el contenido:', err);
        setError('No se pudo cargar el contenido.');
      } finally {
        setLoading(false);
      }
    };

    // Simulación de carga (por si todavía no está conectado el backend)
    setTimeout(() => {
      setContent({
        id: 1,
        type: contentType || 'audio',
        title: 'Programa Relax',
        description: 'Música tranquila para relajarse.',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      });
      setLoading(false);
    }, 1500);
  }, [contentId, contentType]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#1db954" />
        <Text style={styles.loadingText}>Cargando contenido...</Text>
      </View>
    );
  }

  if (error || !content) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          {error || 'Contenido no disponible.'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{content.title}</Text>
      <Text style={styles.description}>{content.description}</Text>

      {content.type === 'video' ? (
        <VideoPlayer source={{ uri: content.url }} />
      ) : (
        <AudioPlayer source={{ uri: content.url }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 22,
    color: '#1db954',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  loadingText: {
    marginTop: 10,
    color: '#1db954',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
});

export default PlayerScreen;
