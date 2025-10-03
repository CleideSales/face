import React, { useState, useEffect } from 'react';
import { FlatList, View, Text, Image, Button, TextInput, StyleSheet } from 'react-native';

const unsplashImages = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=80',
];

const avatarImages = [
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/54.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
  'https://randomuser.me/api/portraits/men/65.jpg',
];

const Post = ({ post, onComment }) => {
  const [comment, setComment] = useState('');

  return (
    <View style={styles.postContainer}>
      <View style={styles.headerRow}>
        <Image source={{ uri: post.avatar }} style={styles.avatar} />
        <Text style={styles.postTitle}>{post.title}</Text>
      </View>
      <Image source={{ uri: post.image }} style={styles.postImage} />
      <Text style={styles.postSummary}>{post.summary}</Text>
      <FlatList
        data={post.comments}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.commentText}>{item}</Text>}
      />
      <TextInput
        style={styles.input}
        placeholder="Adicionar comentário..."
        value={comment}
        onChangeText={setComment}
      />
      <Button
        title="Comentar"
        onPress={() => {
          if (comment.trim()) {
            onComment(post.id, comment.trim());
            setComment('');
          }
        }}
      />
    </View>
  );
};

const initialPosts = Array.from({ length: 500 }, (_, i) => ({
  id: i,
  title: `Post #${i + 1}`,
  image: unsplashImages[i % unsplashImages.length],
  avatar: avatarImages[i % avatarImages.length],
  summary: 'Confira esta imagem inspiradora e compartilhe seu comentário!',
  comments: [],
}));

export default function App() {
  const [posts, setPosts] = useState(initialPosts);

  useEffect(() => {}, []);

  const handleComment = (postId, comment) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === postId
          ? { ...p, comments: [...p.comments, comment] }
          : p
      )
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <Post post={item} onComment={handleComment} />
        )}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={21}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7fafd' },
  postContainer: {
    margin: 12,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#444',
    shadowOpacity: 0.09,
    shadowRadius: 8,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderColor: '#cce',
    borderWidth: 2,
    marginRight: 12,
  },
  postTitle: { fontWeight: 'bold', fontSize: 18, color: '#415a77', flex: 1, flexWrap: 'wrap' },
  postImage: { width: '100%', height: 180, marginVertical: 10, borderRadius: 8 },
  postSummary: { marginBottom: 10, color: '#6b778d', fontSize: 15 },
  commentText: { fontSize: 14, marginLeft: 8, color: '#444', marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#b0c4de',
    borderRadius: 6,
    padding: 8,
    marginBottom: 6,
    marginTop: 8,
    backgroundColor: '#f0f4fa',
  },
});
