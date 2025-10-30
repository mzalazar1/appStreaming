import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';

const HomeScreen = ({ navigation }) => {
  // 📦 Datos simulados — luego los reemplazás con un fetch() al backend
  const contents = [
    {
      id: '1',
      title: 'Podcast semanal',
      description: 'Episodio 23: Tecnología y futuro',
      type: 'audio',
      url: 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3',
      bannerUrl: 'https://placehold.co/350x100/1db954/ffffff?text=Podcast',
    },
    {
      id: '2',
      title: 'Noticiero diario',
      description: 'Resumen de las noticias más importantes',
      type: 'video',
      url: 'https://www.w3schools.com/html/mov_bbb.mp4',
      bannerUrl: 'https://placehold.co/350x100/1db954/ffffff?text=Noticias',
    },
    {
      id: '3',
      title: 'Música en vivo',
      description: 'Concierto acústico exclusivo',
      type: 'audio',
      url: 'https://samplelib.com/lib/preview/mp3/sample-6s.mp3',
      bannerUrl: 'https://placehold.co/350x100/1db954/ffffff?text=Música',
    },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Player', { content: item })}
    >
      <Image source={{ uri: item.bannerUrl }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎧 AppStreaming</Text>
      <FlatList
        data={contents}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1db954',
    textAlign: 'center',
    marginBottom: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    elevation: 3,
  },
  image: {
    width: 100,
    height: 70,
    borderRadius: 10,
  },
  textContainer: {
    marginLeft: 15,
    flex: 1,
  },
  title: {
    color: '#1db954',
    fontWeight: 'bold',
    fontSize: 16,
  },
  description: {
    color: '#333',
    fontSize: 13,
    marginTop: 4,
  },
});

export default HomeScreen;
