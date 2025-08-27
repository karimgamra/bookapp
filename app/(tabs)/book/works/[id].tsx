import { coverUrl, getBookByWorkId } from '@/api/books';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Helper function to generate cover URL


const Details = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['book', id],
    queryFn: () => getBookByWorkId(id),
    
  });
console.log(data);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loadingText}>Loading data details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.errorText}>❌ Could not load this data</Text>
        </View>
      </SafeAreaView>
    );
  }

  const coverUrlValue = coverUrl(data.covers?.[0]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back to Search</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>data Details</Text>
        </View>

        {/* Cover Image */}
        <Image
          source={{ uri: coverUrlValue }}
          style={styles.dataCover}
          resizeMode="cover"
        />

        {/* Content Section */}
        <View style={styles.content}>
          {/* Title & Author */}
          <View style={styles.headerSection}>
            <Text style={styles.title} numberOfLines={2}>
              {data.title}
            </Text>
            {data.subtitle && (
              <Text style={styles.subtitle} numberOfLines={1}>
                {data.subtitle}
              </Text>
            )}
            {data.authors && (
              <Text style={styles.authors}>
                By {data.authors.map((a: any) => a.name).join(', ')}
              </Text>
            )}
          </View>

          {/* Description Card */}
          {data.description && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>📖 About This data</Text>
              <Text style={styles.description}>
                {typeof data.description === 'string'
                  ? data.description
                  : data.description.value}
              </Text>
            </View>
          )}

          {/* Details Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>ℹ️ Additional Details</Text>
            {data.first_publish_date && (
              <Text style={styles.infoText}>
                Published: {data.first_publish_date}
              </Text>
            )}
            {data.subjects && (
              <Text style={styles.infoText}>
                Subjects: {data.subjects.slice(0, 6).join(', ')}
              </Text>
            )}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Powered by Open Library | © {new Date().getFullYear()}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Details;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6', // Light gray background like web pages
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6b7280',
    fontFamily: 'SpaceMono', // Consistent font
  },
  errorText: {
    fontSize: 18,
    color: '#ef4444',
    fontFamily: 'SpaceMono',
    textAlign: 'center',
    marginTop: 10,
  },
  backButton: {
    padding: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 8,
  },
  backText: {
    fontSize: 16,
    color: '#2563eb',
    fontFamily: 'SpaceMono',
    fontWeight: '500',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    fontFamily: 'SpaceMono',
  },
  dataCover: {
    width: Dimensions.get('window').width - 100, // Full width minus padding
    height: (Dimensions.get('window').width - 100) * 1.5, // Aspect ratio for web-like cover
    borderRadius: 12,
    marginBottom: 24,
    backgroundColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 8,
  },
  content: {
    paddingHorizontal: 4,
  },
  headerSection: {
    marginBottom: 24,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1e293b',
    textAlign: 'center',
    lineHeight: 34,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  authors: {
    fontSize: 16,
    color: '#2563eb',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: '#1e293b',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
    textAlign: 'left',
  },
  infoText: {
    fontSize: 15,
    color: '#64748b',
    marginBottom: 8,
    lineHeight: 20,
  },
  footer: {
    paddingVertical: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    marginTop: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'SpaceMono',
  },
});