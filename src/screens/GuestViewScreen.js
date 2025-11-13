// src/screens/GuestViewScreen.js
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useMenu } from '../context/MenuContext';
import { COLORS } from '../theme/colors';
import MenuItemCard from '../components/MenuItemCard';

const COURSES = ['All', 'Starters', 'Mains', 'Desserts'];

export default function GuestViewScreen() {
  const { menuItems } = useMenu();
  const [activeCourse, setActiveCourse] = useState('All');

  const filteredItems = useMemo(() => {
    if (activeCourse === 'All') {
      return menuItems;
    }
    return menuItems.filter((item) => item.course === activeCourse);
  }, [activeCourse, menuItems]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Today's Menu</Text>
      </View>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterContainer}>
          {COURSES.map((course) => (
            <TouchableOpacity
              key={course}
              style={[
                styles.filterButton,
                activeCourse === course && styles.filterButtonActive,
              ]}
              onPress={() => setActiveCourse(course)}
            >
              <Text style={[
                styles.filterText,
                activeCourse === course && styles.filterTextActive,
              ]}>
                {course}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MenuItemCard item={item} isManagerView={false} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.emptyText}>No dishes found for this course.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  filterContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  filterButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    color: COLORS.textLight,
    fontWeight: '600',
  },
  filterTextActive: {
    color: COLORS.white,
  },
  listContent: { paddingHorizontal: 15, paddingBottom: 20 },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: COLORS.textLight,
  },
});