import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { FloatingCartBar } from '@/components/FloatingCartBar';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

type EmptyGridCell = {
  id: string;
  isEmptyPlaceholder: true;
};

type GridItem = Product | EmptyGridCell;

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const categoryId = Array.isArray(id) ? id[0] : id;
  const { addToCart, decrementQuantity, getProductCount, totalItems, cartItems } =
    useCart();

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadCategoryAndProducts() {
      setLoading(true);
      setCategory(null);
      setProducts([]);
      setErrorMessage(null);
      setImageFailed(false);

      if (!categoryId || !/^\d+$/.test(categoryId)) {
        if (isMounted) {
          setLoading(false);
        }
        return;
      }

      if (supabaseConfigError || !supabase) {
        if (isMounted) {
          setErrorMessage(
            supabaseConfigError ?? 'Supabase client is not configured.'
          );
          setLoading(false);
        }
        return;
      }

      const numericId = Number(categoryId);

      try {
        const [categoryRes, productsRes] = await Promise.all([
          supabase
            .from('category')
            .select('id, name, image')
            .eq('id', numericId)
            .maybeSingle(),
          supabase
            .from('products')
            .select('id, name, image, category_id, quantity, price')
            .eq('category_id', numericId)
            .order('id', { ascending: true }),
        ]);

        if (!isMounted) return;

        if (categoryRes.error) {
          setErrorMessage(
            categoryRes.error.message || 'Unable to load category details.'
          );
          return;
        }

        if (productsRes.error) {
          setErrorMessage(
            productsRes.error.message || 'Unable to load category products.'
          );
          return;
        }

        if (!categoryRes.data) {
          setCategory(null);
          setProducts([]);
          return;
        }

        const normalizedCategory: Category = {
          id: String(categoryRes.data.id),
          name: String(categoryRes.data.name),
          image: String(categoryRes.data.image),
        };

        const normalizedProducts: Product[] = (productsRes.data ?? []).map(
          (row) => ({
            id: String(row.id),
            category_id: String(row.category_id),
            name: String(row.name),
            price: Number(row.price),
            quantity: String(row.quantity),
            image: String(row.image),
          })
        );

        setCategory(normalizedCategory);
        setProducts(normalizedProducts);
      } catch (err) {
        if (!isMounted) return;
        const message =
          err instanceof Error ? err.message : 'Unexpected network error.';
        setErrorMessage(message);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCategoryAndProducts();

    return () => {
      isMounted = false;
    };
  }, [categoryId]);

  function handleBackHome() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  const gridData: GridItem[] =
    products.length % 2 === 1
      ? [...products, { id: '__empty-cell__', isEmptyPlaceholder: true }]
      : products;

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#1D4ED8" />
          <Text style={styles.loadingText}>Loading category products...</Text>
        </View>
      ) : errorMessage ? (
        <View style={styles.centerContainer}>
          <View style={[styles.statusCard, styles.errorCard]}>
            <Text style={styles.errorTitle}>Could not load category</Text>
            <Text style={styles.errorBody}>{errorMessage}</Text>
            <Pressable
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.backButtonPressed,
              ]}
              onPress={handleBackHome}
              accessibilityRole="button"
              accessibilityLabel="Back to Home"
            >
              <Text style={styles.backButtonText}>Back to Home</Text>
            </Pressable>
          </View>
        </View>
      ) : !category ? (
        <View style={styles.centerContainer}>
          <View style={styles.statusCard}>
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
              onPress={handleBackHome}
              accessibilityRole="button"
              accessibilityLabel="Back to Home"
            >
              <Text style={styles.backButtonText}>Back to Home</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <FlatList
          data={gridData}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={[
            styles.listContent,
            totalItems > 0 && styles.listContentWithCartBar,
          ]}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            if ('isEmptyPlaceholder' in item) {
              return <View style={styles.emptyGridCell} />;
            }
            return (
              <ProductCard
                product={item}
                count={getProductCount(item.id)}
                onAdd={addToCart}
                onDecrement={decrementQuantity}
              />
            );
          }}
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
                <View style={styles.metaRow}>
                  <Text style={styles.itemCount}>
                    {products.length}{' '}
                    {products.length === 1 ? 'item' : 'items'} available
                  </Text>
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>
                      Cart: {totalItems} ({cartItems.length}{' '}
                      {cartItems.length === 1 ? 'row' : 'rows'})
                    </Text>
                  </View>
                </View>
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

      <FloatingCartBar bottomOffset={16} />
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
  listContentWithCartBar: {
    paddingBottom: 104,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  emptyGridCell: {
    flex: 1,
    maxWidth: '48.5%',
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
  metaRow: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cartBadge: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  cartBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4ED8',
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
  centerContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: '#475569',
  },
  statusCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    gap: 10,
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#B91C1C',
  },
  errorBody: {
    fontSize: 14,
    color: '#991B1B',
    textAlign: 'center',
    lineHeight: 20,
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
