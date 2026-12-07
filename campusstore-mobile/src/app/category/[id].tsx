import { useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const categoryId = Array.isArray(id) ? id[0] : id;
  const category = categories.find((item) => item.id === categoryId);
  const categoryProducts = products.filter(
    (product) => product.categoryId === categoryId
  );
  const [imageFailed, setImageFailed] = useState(false);

  function handleAdd(product: Product) {
    Alert.alert(
      'Cart Coming Soon',
      `${product.name} (₹${product.price}) — cart functionality is coming soon!`
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {!category ? (
        <View style={styles.notFoundContainer}>
          <View style={styles.notFoundCard}>
            <Text style={styles.notFoundBadge}>404</Text>
            <Text style={styles.notFoundTitle}>Category not found</Text>
            <Text style={styles.notFoundBody}>
              We could not find a campus category matching &ldquo;{categoryId ?? 'unknown'}&rdquo;.
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.backButtonPressed,
              ]}
              onPress={() => {
                if (router.canGoBack()) {
                  router.back();
                } else {
                  router.replace('/');
                }
              }}
              accessibilityRole="button"
              accessibilityLabel="Back to Home"
            >
              <Text style={styles.backButtonText}>Back to Home</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ProductCard product={item} onAdd={handleAdd} />
          )}
          ListHeaderComponent={
            <View style={styles.bannerCard}>
              {imageFailed ? (
                <View style={styles.imageFallback}>
                  <Text style={styles.fallbackLetter}>
                    {category.name.charAt(0).toUpperCase()}
                  </Text>
                </View>
              ) : (
                <Image
                  source={{ uri: category.image }}
                  style={styles.bannerImage}
                  resizeMode="cover"
                  onError={() => setImageFailed(true)}
                />
              )}
              <View style={styles.bannerText}>
                <Text style={styles.categoryEyebrow}>CATEGORY</Text>
                <Text style={styles.categoryTitle}>{category.name}</Text>
                <Text style={styles.itemCount}>
                  {categoryProducts.length}{' '}
                  {categoryProducts.length === 1 ? 'item' : 'items'} available
                </Text>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.emptyBody}>
                {category.name} currently has zero items in stock. Check back
                soon for new campus essentials.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  bannerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
    marginBottom: 16,
  },
  bannerImage: {
    width: '100%',
    height: 150,
    backgroundColor: '#E2E8F0',
  },
  imageFallback: {
    width: '100%',
    height: 150,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackLetter: {
    fontSize: 48,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  bannerText: {
    padding: 16,
    gap: 4,
  },
  categoryEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4ED8',
    letterSpacing: 0.9,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  itemCount: {
    fontSize: 13,
    color: '#64748B',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptyBody: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
  },
  notFoundContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  notFoundCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    gap: 10,
  },
  notFoundBadge: {
    fontSize: 13,
    fontWeight: '700',
    color: '#B91C1C',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  notFoundBody: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
  },
  backButton: {
    marginTop: 8,
    backgroundColor: '#1E293B',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
  },
  backButtonPressed: {
    opacity: 0.8,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
