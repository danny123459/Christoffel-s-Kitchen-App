// src/components/MenuItemCard.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export default function MenuItemCard({ item, isManagerView, onRemove }) {
  // Ensure price is treated as a number before calling toFixed
  const displayPrice = typeof item.price === 'number' ? item.price.toFixed(2) : parseFloat(item.price).toFixed(2);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>R {displayPrice}</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
      
      <View style={styles.footer}>
        <Text style={styles.course}>{item.course}</Text>
        {isManagerView && (
          // Use a simple alert for confirmation before removal
          <TouchableOpacity 
            onPress={() => onRemove(item.id)} 
            style={styles.removeButton}
          >
            <Ionicons name="trash-outline" size={22} color={COLORS.error} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card, // White
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1, 
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary, // Saffron Gold
    marginLeft: 10,
  },
  description: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  course: {
    fontSize: 14,
    color: COLORS.textLight,
    fontStyle: 'italic',
  },
  removeButton: {
    padding: 5,
  },
});