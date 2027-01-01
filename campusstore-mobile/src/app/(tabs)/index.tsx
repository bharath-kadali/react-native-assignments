import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { CategoryCard } from '@/components/CategoryCard';
import { FloatingCartBar } from '@/components/FloatingCartBar';
import { BottomTabInset } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import { supabase, supabaseConfigError } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const { totalItems, cartItems } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const trimmedQuery = searchQuery.trim();

  useEffect(() => {
    let isMounted = true;

    async function loadCategories() {
      if (supabaseConfigError || !supabase) {
        if (isMounted) {
          setErrorMessage(
            supabaseConfigError ?? 'Supabase client is not configured.'
          );
          setLoading(false);
        }
        return;
      }

      try {
        const { data, error } = await supabase
          .from('category')
          .select('id, name, image')
          .order('id', { ascending: true });

        if (!isMounted) return;

        if (error) {
          setErrorMessage(error.message || 'Unable to load categories.');
          setCategories([]);
          return;
        }

        const normalized: Category[] = (data ?? []).map((row) => ({
          id: String(row.id),
          name: String(row.name),
          image: String(row.image),
        }));

        setCategories(normalized);
        setErrorMessage(null);
      } catch (err) {
        if (!isMounted) return;
        const message =
          err instanceof Error ? err.message : 'Unexpected network error.';
        setErrorMessage(message);
        setCategories([]);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleCategoryPress(category: Category) {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Header with horizontal Flexbox row */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.locationBadge}>
            <Text style={styles.locationLabel}>CAMPUS</Text>
            <Text style={styles.locationText}>North Quad</Text>
          </View>
        </View>
      </View>

      {/* Controlled Search Area */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search notebooks, snacks, bottles, study gear..."
            placeholderTextColor="#64748B"
            returnKeyType="search"
            accessibilityLabel="Search campus essentials"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={({ pressed }) => [
                styles.clearButton,
                pressed && styles.clearButtonPressed,
              ]}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <View style={styles.searchPreview}>
            <Text style={styles.searchPreviewText}>
              Searching for:{' '}
              <Text style={styles.searchPreviewQuery}>{trimmedQuery}</Text>
            </Text>
          </View>
        )}
      </View>

      {/* Scrollable Main Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          totalItems > 0 && styles.scrollContentWithCartBar,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>CAMPUS ESSENTIALS</Text>
          <Text style={styles.heroTitle}>Everything for dorm, lab, and lecture</Text>
          <Text style={styles.heroBody}>
            Explore everyday student supplies—from gel pens and lab notebooks to
            late-night snacks, insulated bottles, and desk organizers.
          </Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>
                Cart: {totalItems} ({cartItems.length}{' '}
                {cartItems.length === 1 ? 'row' : 'rows'})
              </Text>
            </View>
          </View>
          <Text style={styles.sectionIntro}>
            Tap a category below to browse campus essentials for your dorm,
            classes, and study sessions.
          </Text>

          {loading ? (
            <View style={styles.stateCard}>
              <ActivityIndicator size="small" color="#1D4ED8" />
              <Text style={styles.stateText}>Loading campus categories...</Text>
            </View>
          ) : errorMessage ? (
            <View style={[styles.stateCard, styles.errorCard]}>
              <Text style={styles.errorTitle}>Could not load categories</Text>
              <Text style={styles.errorBody}>{errorMessage}</Text>
            </View>
          ) : categories.length === 0 ? (
            <View style={styles.stateCard}>
              <Text style={styles.emptyTitle}>No categories available</Text>
              <Text style={styles.stateText}>
                The campus catalogue is currently empty. Add categories in
                Supabase to see them here.
              </Text>
            </View>
          ) : (
            <View style={styles.categoryGrid}>
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onPress={handleCategoryPress}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <FloatingCartBar bottomOffset={BottomTabInset + 12} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandBlock: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  tagline: {
    marginTop: 4,
    fontSize: 14,
    color: '#CBD5E1',
  },
  locationBadge: {
    backgroundColor: '#334155',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: '#475569',
  },
  locationLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FBBF24',
    letterSpacing: 0.8,
  },
  locationText: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingLeft: 16,
    paddingRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  clearButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    marginLeft: 8,
  },
  clearButtonPressed: {
    opacity: 0.7,
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  searchPreview: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FEF3C7',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  searchPreviewText: {
    fontSize: 13,
    color: '#92400E',
  },
  searchPreviewQuery: {
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: BottomTabInset + 24,
    gap: 20,
  },
  scrollContentWithCartBar: {
    paddingBottom: BottomTabInset + 96,
  },
  heroCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4ED8',
    letterSpacing: 0.9,
  },
  heroTitle: {
    marginTop: 6,
    fontSize: 19,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 25,
  },
  heroBody: {
    marginTop: 8,
    fontSize: 14,
    color: '#334155',
    lineHeight: 21,
  },
  section: {
    gap: 12,
  },
  sectionHeaderRow: {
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionIntro: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 21,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    marginTop: 4,
  },
  stateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  stateText: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B91C1C',
  },
  errorBody: {
    fontSize: 13,
    color: '#991B1B',
    textAlign: 'center',
    lineHeight: 19,
  },
});
