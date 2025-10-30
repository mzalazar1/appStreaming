import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const BottomBar = ({ isPlaying, onPlayPause, onExtraPress }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Botón Menú */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Ionicons name="menu" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Botón Play / Pause */}
      <TouchableOpacity style={styles.playButton} onPress={onPlayPause}>
        <Ionicons name={isPlaying ? 'pause' : 'play'} size={32} color="#fff" />
      </TouchableOpacity>

      {/* Botón Extra (por ejemplo, “favoritos” o “configuración”) */}
      <TouchableOpacity style={styles.button} onPress={onExtraPress}>
        <Ionicons name="ellipsis-horizontal" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#1db954',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 10,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: -2 },
    elevation: 8,
  },
  button: {
    padding: 10,
  },
  playButton: {
    backgroundColor: '#1ed760',
    borderRadius: 50,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
});

export default BottomBar;
