import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Sound from 'react-native-sound';

Sound.setCategory('Playback');

const AudioPlayer = ({ source, isPlaying }) => {
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [audio, setAudio] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!source) return;

    const sound = new Sound(source, '', error => {
      if (error) {
        console.log('Error al cargar el audio:', error);
        return;
      }
      setDuration(sound.getDuration());
      setAudio(sound);
    });

    return () => {
      if (audio) {
        audio.release();
        clearInterval(intervalRef.current);
      }
    };
  }, [source]);

  useEffect(() => {
    if (!audio) return;

    if (isPlaying) {
      audio.play(() => setPosition(0));
      intervalRef.current = setInterval(() => {
        audio.getCurrentTime(setPosition);
      }, 500);
    } else {
      audio.pause();
      clearInterval(intervalRef.current);
    }
  }, [isPlaying]);

  const handleSeek = value => {
    if (audio) {
      audio.setCurrentTime(value);
      setPosition(value);
    }
  };

  return (
    <View style={styles.container}>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={duration}
        value={position}
        onValueChange={handleSeek}
        minimumTrackTintColor="#1db954"
        maximumTrackTintColor="#ccc"
        thumbTintColor="#1db954"
      />
      <Text style={styles.time}>
        {Math.floor(position)}s / {Math.floor(duration)}s
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    marginTop: 30,
  },
  slider: {
    width: '90%',
    height: 40,
  },
  time: {
    color: '#333',
    fontSize: 14,
    marginTop: 8,
  },
});

export default AudioPlayer;
