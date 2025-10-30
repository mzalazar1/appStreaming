import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import AudioPlayer from '../components/AudioPlayer';
import VideoPlayer from '../components/VideoPlayer';
import BottomBar from '../components/BottomBar';

const PlayerScreen = ({ route }) => {
  const { content } = route.params || {}; // contenido recibido desde HomeScreen
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);

  // Simula fetch al backend (cuando integres el backend, lo reemplazás)
  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      await new Promise(res => setTimeout(res, 1000)); // simula delay
      setLoading(false);
    };
    fetchContent();
  }, []);

  const handlePlayPause = () => setIsPlaying(prev => !prev);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1db954" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{content?.title || 'Reproduciendo...'}</Text>
      <Text style={styles.subtitle}>
        {content?.description || 'Descripción del contenido'}
      </Text>

      {content?.type === 'video' ? (
        <VideoPlayer source={content.url} isPlaying={isPlaying} />
      ) : (
        <AudioPlayer source={content.url} isPlaying={isPlaying} />
      )}

      {/* Banner publicitario */}
      <Image
        source={{
          uri:
            content?.bannerUrl ||
            'https://placehold.co/350x100/1db954/ffffff?text=Publicidad',
        }}
        style={styles.banner}
        resizeMode="cover"
      />

      {/* Barra inferior */}
      <BottomBar
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onExtraPress={() => console.log('Botón extra presionado')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#1db954',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 10,
  },
  subtitle: {
    color: '#000',
    fontSize: 16,
    marginBottom: 15,
  },
  banner: {
    width: '100%',
    height: 100,
    marginTop: 20,
    borderRadius: 10,
  },
});

export default PlayerScreen;
