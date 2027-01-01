import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { CartItemRow } from '@/components/CartItemRow';
import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const router = useRouter();
  const {
    cartItems,
    totalItems,
    totalAmount,
    addToCart,
    decrementQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  function handleConfirmClear() {
    if (Platform.OS === 'web') {
      const confirmed =
        typeof window !== 'undefined' &&
        window.confirm('Remove all items from your cart?');
      if (confirmed) {
        clearCart();
      }
      return;
    }

    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: clearCart },
      ]
    );
  }

  function handleStartShopping() {
    if (router.canDismiss()) {
      router.dismissAll();
    }
    router.replace('/');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEyebrow}>BASKET EMPTY</Text>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptyBody}>
              Browse campus essentials across categories and tap ADD to build
              your basket.
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.startButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleStartShopping}
              accessibilityRole="button"
              accessibilityLabel="Start Shopping"
            >
              <Text style={styles.startButtonText}>Start Shopping</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <View style={styles.content}>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.product.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <CartItemRow
                item={item}
                onIncrement={addToCart}
                onDecrement={decrementQuantity}
                onRemove={removeFromCart}
              />
            )}
            ListHeaderComponent={
              <View style={styles.listHeader}>
                <Text style={styles.headerCount}>
                  {cartItems.length}{' '}
                  {cartItems.length === 1 ? 'product' : 'products'} ({totalItems}{' '}
                  {totalItems === 1 ? 'unit' : 'units'})
                </Text>
                <Pressable
                  style={({ pressed }) => [
                    styles.clearButton,
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={handleConfirmClear}
                  accessibilityRole="button"
                  accessibilityLabel="Clear Cart"
                >
                  <Text style={styles.clearButtonText}>Clear Cart</Text>
                </Pressable>
              </View>
            }
          />

          <View style={styles.footer}>
            <View style={styles.footerRow}>
              <View>
                <Text style={styles.footerLabel}>
                  Total ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </Text>
                <Text style={styles.footerTotal}>
                  ₹{totalAmount.toFixed(2)}
                </Text>
              </View>

              <Pressable
                style={({ pressed }) => [
                  styles.continueButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => router.back()}
                accessibilityRole="button"
                accessibilityLabel="Continue Shopping"
              >
                <Text style={styles.continueButtonText}>Add More Items</Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    gap: 12,
    paddingBottom: 24,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  headerCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  clearButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B91C1C',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  footerLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  footerTotal: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 2,
  },
  continueButton: {
    backgroundColor: '#1D4ED8',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
  },
  continueButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    gap: 10,
  },
  emptyEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4ED8',
    letterSpacing: 0.9,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  emptyBody: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
  },
  startButton: {
    marginTop: 8,
    backgroundColor: '#1E293B',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  startButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  buttonPressed: {
    opacity: 0.8,
  },
});
