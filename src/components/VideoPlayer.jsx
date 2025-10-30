import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Video from 'react-native-video';

const { width } = Dimensions.get('window');

const VideoPlayer = ({ source, isPlaying }) => {
  return (
    <View style={styles.container}>
      <Video
        source={{ uri: source }}
        style={styles.video}
        paused={!isPlaying}
        resizeMode="contain"
        controls
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: (width * 9) / 16,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 20,
  },
  video: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
});

export default VideoPlayer;
