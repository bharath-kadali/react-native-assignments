import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

type CartItemRowProps = {
  item: CartItem;
  onIncrement: (product: Product) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
};

export function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemRowProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const { product, count } = item;
  const lineTotal = product.price * count;

  return (
    <View style={styles.rowCard}>
      <View style={styles.topSection}>
        {imageFailed ? (
          <View style={styles.imageFallback}>
            <Text style={styles.fallbackLetter}>
              {product.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        )}

        <View style={styles.infoBlock}>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <Text style={styles.quantity}>{product.quantity}</Text>
          <Text style={styles.unitPrice}>
            ₹{product.price.toFixed(2)} each
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.removeButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => onRemove(product.id)}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${product.name} from cart`}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </Pressable>
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.stepper}>
          <Pressable
            style={({ pressed }) => [
              styles.stepperButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => onDecrement(product.id)}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel={`Decrease quantity of ${product.name}`}
          >
            <Text style={styles.stepperSymbol}>−</Text>
          </Pressable>

          <Text
            style={styles.stepperCount}
            accessibilityLabel={`${count} selected`}
          >
            {count}
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.stepperButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => onIncrement(product)}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel={`Increase quantity of ${product.name}`}
          >
            <Text style={styles.stepperSymbol}>+</Text>
          </Pressable>
        </View>

        <View style={styles.lineTotalBlock}>
          <Text style={styles.lineTotalLabel}>Line total</Text>
          <Text style={styles.lineTotalValue}>₹{lineTotal.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rowCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    gap: 12,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  imageFallback: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackLetter: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  infoBlock: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 20,
  },
  quantity: {
    fontSize: 12,
    color: '#64748B',
  },
  unitPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginTop: 2,
  },
  removeButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  removeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B91C1C',
  },
  buttonPressed: {
    opacity: 0.78,
  },
  bottomSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 8,
    overflow: 'hidden',
  },
  stepperButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperSymbol: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 18,
  },
  stepperCount: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  lineTotalBlock: {
    alignItems: 'flex-end',
  },
  lineTotalLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  lineTotalValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
});
