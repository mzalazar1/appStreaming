import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  SafeAreaView,
  Image,
  ScrollView,
} from 'react-native';
import { IconButton } from 'react-native-paper';
import Video from 'react-native-video';

const { width, height } = Dimensions.get('window');

const VideoScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* 🎥 Reproductor */}
        <View style={styles.videoContainer}>
          <Video
            source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
            style={styles.video}
            resizeMode="cover"
            controls
          />
        </View>

        {/* 🟢 Encabezado */}
        <View style={styles.header}>
          <Text style={styles.title}>Canal de Stream</Text>
          <Text style={styles.subtitle}>
            Programa destacado: Explorando el mundo
          </Text>
        </View>

        {/* 📢 Banner publicitario */}
        <View style={styles.bannerContainer}>
          <Image
            source={{
              uri: 'https://picsum.photos/700/150', // Imagen de ejemplo (HTTPS válida)
            }}
            style={styles.banner}
            resizeMode="cover"
          />
        </View>
      </ScrollView>

      {/* 🔘 Barra inferior */}
      <View style={styles.bottomBar}>
        <IconButton icon="menu" size={30} onPress={() => console.log('Menú')} />
        <IconButton
          icon="play-circle-outline"
          size={45}
          onPress={() => console.log('Reproducir')}
        />
        <IconButton
          icon="cog-outline"
          size={30}
          onPress={() => console.log('Configuración')}
        />
      </View>
    </SafeAreaView>
  );
};

export default VideoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    paddingBottom: 80,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00C853',
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    marginTop: 4,
  },
  videoContainer: {
    width: '100%',
    height: height * 0.35,
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  bannerContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  banner: {
    width: width * 0.9,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
});
