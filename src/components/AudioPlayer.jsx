import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Sound from 'react-native-sound';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const soundRef = useRef(null);
  const progressInterval = useRef(null);

  // Cargar el audio al montar
  useEffect(() => {
    Sound.setCategory('Playback');
    const sound = new Sound(
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      null,
      error => {
        if (error) {
          console.log('❌ Error al cargar el audio', error);
          return;
        }
        setDuration(sound.getDuration());
      },
    );

    soundRef.current = sound;
    return () => {
      clearInterval(progressInterval.current);
      sound.release();
    };
  }, []);

  const togglePlayPause = () => {
    const sound = soundRef.current;
    if (!sound) return;

    if (isPlaying) {
      sound.pause();
      clearInterval(progressInterval.current);
      setIsPlaying(false);
    } else {
      sound.play(success => {
        if (!success) {
          console.log('⚠️ Error durante la reproducción');
        }
        setIsPlaying(false);
        clearInterval(progressInterval.current);
        setProgress(0);
      });

      progressInterval.current = setInterval(() => {
        sound.getCurrentTime(seconds => setProgress(seconds));
      }, 500);

      setIsPlaying(true);
    }
  };

  const handleSliderChange = value => {
    const sound = soundRef.current;
    if (sound) {
      sound.setCurrentTime(value);
      setProgress(value);
    }
  };

  return (
    <View style={styles.container}>
      {/* Contenido superior */}
      <View style={styles.topSection}>
        <Text style={styles.title}>Reproductor de Audio</Text>
        <Text style={styles.subtitle}>Programa: Música Chill Relax</Text>
      </View>

      {/* Slider de progreso */}
      <View style={styles.sliderContainer}>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration}
          value={progress}
          minimumTrackTintColor="#1db954"
          maximumTrackTintColor="#ccc"
          thumbTintColor="#1db954"
          onSlidingComplete={handleSliderChange}
        />
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(progress)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      {/* Espacio para el banner publicitario */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>[Espacio publicitario]</Text>
      </View>

      {/* Barra inferior con botones */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="menu" size={28} color="#1db954" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.playButton} onPress={togglePlayPause}>
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={30}
            color="#fff"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="settings-outline" size={28} color="#1db954" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const formatTime = seconds => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    paddingTop: 60,
  },
  topSection: {
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    color: '#1db954',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    marginTop: 6,
  },
  sliderContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  slider: {
    width: '90%',
    height: 40,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  timeText: {
    color: '#555',
    fontSize: 12,
  },
  banner: {
    height: 100,
    width: '100%',
    backgroundColor: '#eaeaea',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerText: {
    color: '#666',
    fontSize: 14,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 15,
    backgroundColor: '#f9f9f9',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  iconButton: {
    padding: 10,
  },
  playButton: {
    backgroundColor: '#1db954',
    borderRadius: 40,
    padding: 15,
  },
});

export default AudioPlayer;
