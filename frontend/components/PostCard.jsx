import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export default function PostCard ({ post }) {
  const navigation = useNavigation();
  const [expanded, setExpanded] = useState(false);
  const shouldTruncate = post.content?.length > 140;
  const [posts, setPosts] = useState(post.posts || []); // Initialize posts state with post.posts or an empty array


  const handleLike = async (postId) => {
    const savedUser = await  AsyncStorage.getItem('user');
    const currentUserId = savedUser ? JSON.parse(savedUser)._id : null;

    console.log(`Attempting to like/unlike post with ID: ${postId}`);
    if (!currentUserId) {
      Alert.alert('Not logged in', 'You must be logged in to like posts.');
      return;
    }

    const post = posts.find((item) => { 
        return item._id === postId;
    });
    if (!post) return;

    const alreadyLiked = post.likes?.some(
      (like) => String(like?._id ?? like) === String(currentUserId)
    ) ?? false;

    const likeOrUnlike = alreadyLiked ? 'unlike' : 'like';

    try {
      const response = await fetch(
        `${API_URL}/api/posts/${postId}/${likeOrUnlike}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ userId: currentUserId }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const updatedpost = await response.json();
      console.log(`post ${likeOrUnlike}d:`, updatedpost); // Log the updated post for debugging

      setPosts((prevPosts) =>
        prevPosts.map((item) =>
          item._id === postId
            ? {
                ...item,
                likes: updatedpost.likes,
              }
            : item
        )
      );
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };


  return (
    <View style={styles.card}>

      {/* User information */}
      <View style={styles.userRow}>
        <View style={styles.avatar}>
          {post.user.profileImage ? 
            (<Image source={{ uri: post.user.profileImage }} style={styles.avatarImage} />) : 
            (<Text style={styles.avatarText}>{post.user.name?.charAt(0) ?? '?'}</Text>)
          }
        </View>
      
        <View>
          <Text style={styles.userName}>
            {post.user.name}
          </Text>

          <Text style={styles.time}>
            {post.time}
          </Text>
          
        </View>
      </View>

      {/* Post content */}
      <Text
        style={styles.content}
        numberOfLines={expanded ? 0 : 4} // if expanded is true (0 means show all), show all lines; otherwise, show only 4 lines
      >
        {post.content}
      </Text>

      {shouldTruncate && (
        <Pressable 
             onPress={() => setExpanded(!expanded)} 
             style={styles.readMoreButton}
        >
          <Text style={styles.readMoreText}>
            {expanded ? 'Read less' : 'Read more'}
          </Text>
        </Pressable>
      )}

      {post.image && (
        <Image
            source={post.image}
            style={styles.postImage}
        />
      )}

      {/* Actions */}
      <View style={styles.actions}>

        <Pressable style={styles.action}
          onPress={() => {
            handleLike(post._id);
          }}
        >
          <Ionicons
            name="heart-outline"
            size={22}
            color="#010101"
          />
          <Text style={styles.actionText}>
            {post.likes? post.likes.length : 0}
          </Text>
        </Pressable>

        <Pressable
          style={styles.action}
          onPress={() => navigation.navigate('Comments', { postId: post._id })}
        >
          <Ionicons
            name="chatbubble-outline"
            size={21}
            color="#010101"
          />
          <Text style={styles.actionText}>
            {post.comments}
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    borderColor: '#D6DE D7'.replace(' ', ''),
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    }
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EAF7EC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  avatarText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#35AA47',
  },

  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },

  time: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },

  content: {
    fontSize: 16,
    lineHeight: 23,
    color: '#222',
    marginBottom: 16,
  },

  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
    gap: 25,
  },

  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  actionText: {
    fontSize: 14,
    color: '#010101',
  },

  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    resizeMode: 'cover',
    marginBottom: 14,
  },

  readMoreButton: {
    marginBottom: 16,
  },

  readMoreText: {
    color: '#35AA47',
    fontWeight: '600',
  },
});