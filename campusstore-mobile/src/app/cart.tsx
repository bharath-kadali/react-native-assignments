import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useCart } from '@/context/CartContext';

export default function CartScreenPlaceholder() {
  const router = useRouter();
  const { totalItems, totalAmount } = useCart();

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>CART PREVIEW</Text>
          <Text style={styles.title}>Your Cart</Text>
          <Text style={styles.summary}>
            {totalItems} {totalItems === 1 ? 'item' : 'items'} • ₹
            {totalAmount.toFixed(2)}
          </Text>
          <Text style={styles.note}>
            Full interactive cart items, removal, and clear controls will be
            added in Assignment 14.
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Continue browsing"
          >
            <Text style={styles.buttonText}>Continue Browsing</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    gap: 10,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4ED8',
    letterSpacing: 0.9,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  summary: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  note: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    marginTop: 8,
    backgroundColor: '#1E293B',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
