import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { useCart } from '@/context/CartContext';

type FloatingCartBarProps = {
  bottomOffset?: number;
};

export function FloatingCartBar({ bottomOffset = 16 }: FloatingCartBarProps) {
  const router = useRouter();
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) {
    return null;
  }

  const itemLabel = totalItems === 1 ? '1 item' : `${totalItems} items`;
  const formattedTotal = `₹${totalAmount.toFixed(2)}`;

  return (
    <View style={[styles.wrapper, { bottom: bottomOffset }]} pointerEvents="box-none">
      <Pressable
        style={({ pressed }) => [styles.bar, pressed && styles.barPressed]}
        onPress={() => router.push('/cart')}
        accessibilityRole="button"
        accessibilityLabel={`View cart, ${itemLabel}, total ${formattedTotal}`}
      >
        <View style={styles.summaryBlock}>
          <Text style={styles.countText}>{itemLabel}</Text>
          <Text style={styles.totalText}>{formattedTotal}</Text>
        </View>
        <View style={styles.ctaBadge}>
          <Text style={styles.ctaText}>View Cart</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  barPressed: {
    opacity: 0.9,
  },
  summaryBlock: {
    gap: 2,
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  totalText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  ctaBadge: {
    backgroundColor: '#1D4ED8',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  ctaText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
