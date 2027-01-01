import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
  count: number;
  onAdd: (product: Product) => void;
  onDecrement: (productId: string) => void;
};

export function ProductCard({
  product,
  count,
  onAdd,
  onDecrement,
}: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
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

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity} numberOfLines={1}>
          {product.quantity}
        </Text>

        <View style={styles.footerRow}>
          <Text style={styles.price}>₹{product.price}</Text>

          {count === 0 ? (
            <Pressable
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => onAdd(product)}
              accessibilityRole="button"
              accessibilityLabel={`Add ${product.name}`}
            >
              <Text style={styles.addButtonText}>ADD</Text>
            </Pressable>
          ) : (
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
                accessibilityLabel={`${count} in cart`}
              >
                {count}
              </Text>

              <Pressable
                style={({ pressed }) => [
                  styles.stepperButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => onAdd(product)}
                hitSlop={4}
                accessibilityRole="button"
                accessibilityLabel={`Increase quantity of ${product.name}`}
              >
                <Text style={styles.stepperSymbol}>+</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    maxWidth: '48.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: '#E2E8F0',
  },
  imageFallback: {
    width: '100%',
    height: 120,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackLetter: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  body: {
    flex: 1,
    padding: 12,
    gap: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    lineHeight: 19,
    minHeight: 38,
  },
  quantity: {
    fontSize: 12,
    color: '#64748B',
  },
  footerRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E293B',
  },
  addButton: {
    backgroundColor: '#1D4ED8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonPressed: {
    opacity: 0.78,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.4,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1D4ED8',
    borderRadius: 8,
    overflow: 'hidden',
  },
  stepperButton: {
    paddingHorizontal: 9,
    paddingVertical: 5,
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
    minWidth: 20,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
