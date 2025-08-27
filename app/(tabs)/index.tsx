import { searchBook } from '@/api/books';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router'; // Use useRouter instead of useNavigation for Expo Router
import { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// Helper function to generate cover URL
const coverUrl = (coverId) => {
  const fallbackImage = 'https://via.placeholder.com/60x90?text=No+Cover';
  if (!coverId) {
    return fallbackImage;
  }
  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`; // Medium size for Open Library
};

export default function HomeScreen() {
  const [q, setQ] = useState('harry potter');
  const [isFocused, setIsFocused] = useState(false); // Track input focus state
  const { data = [], isFetching, error , isLoading , isError} = useQuery({
    queryKey: ['books', q],
    queryFn: () => searchBook(q),
  });

  

  if (error) {
    console.error('Query error:', error);
  }
  const router = useRouter(); 

  if (isError) return <Text style={styles.errorText}>there was an error...</Text>
  if (isLoading) return <Text style={styles.loadingText}>Loading...</Text>

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.innerContainer}>
          <TextInput
            value={q}
            placeholder="Search books"
            onChangeText={setQ}
            style={[styles.inputText, isFocused && styles.inputTextFocused]}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholderTextColor="#9ca3af" // Gray placeholder
          />
          {isFetching ? (
            <Text style={styles.loadingText}>Loading...</Text>
          ) : error ? (
            <Text style={styles.errorText}>Error: {error.message}</Text>
          ) : (
            <FlatList
              data={data}
              keyExtractor={(item, index) => `${item.key || index}`}
              renderItem={({ item }) => {
               
               
                return (
                  <TouchableOpacity
                    onPress={() => router.push(`/book/${item.key}`)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.bookItem}>
                      <Image
                        source={{ uri: coverUrl(item.cover_i) }}
                        style={styles.bookCover}
                        resizeMode="cover"
                        onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
                      />
                      <View style={styles.bookDetails}>
                        <Text style={styles.bookTitle}>{item.title}</Text>
                        <Text style={styles.bookAuthor}>
                          {item.author_name || 'Unknown Author'}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              }}
              ListEmptyComponent={<Text style={styles.emptyText}>No books found</Text>}
              contentContainerStyle={styles.listContent}
            />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 50,
  },
  inputText: {
    backgroundColor: '#ffffff',
    marginBottom: 20,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#d1d5db',
    fontSize: 16,
    fontFamily: 'SpaceMono',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    color: '#1f2937',
  },
  inputTextFocused: {
    borderColor: '#3b82f6',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  loadingText: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 16,
    marginTop: 20,
  },
  errorText: {
    textAlign: 'center',
    color: '#ef4444',
    fontSize: 16,
    marginTop: 20,
  },
  bookItem: {
    flexDirection: 'column', // Stack cover + details
    alignItems: 'center',
    padding: 16,
    marginBottom: 24,
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  bookCover: {
    width: '100%',
    height: 300, // Taller like a reel
    borderRadius: 12,
    marginBottom: 16,
  },
  bookDetails: {
    width: '100%',
    alignItems: 'flex-start',
    paddingHorizontal: 8,
  },
  bookTitle: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'SpaceMono',
    marginBottom: 6,
    color: '#111827',
  },
  bookAuthor: {
    color: '#6b7280',
    fontSize: 15,
    fontFamily: 'SpaceMono',
  },
  emptyText: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 16,
    marginTop: 20,
  },
  listContent: {
    paddingBottom: 40,
  },
});