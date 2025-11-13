// src/screens/HomeScreen.js
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { useMenu } from '../context/MenuContext';
import { COLORS } from '../theme/colors';
import MenuItemCard from '../components/MenuItemCard';

const calculateAverages = (items) => {
  const stats = {
    Starters: { total: 0, count: 0 },
    Mains: { total: 0, count: 0 },
    Desserts: { total: 0, count: 0 },
  };

  items.forEach((item) => {
    if (stats[item.course]) {
      stats[item.course].total += item.price;
      stats[item.course].count++;
    }
  });

  const getAvg = (course) => {
    const stat = stats[course];
    return stat.count > 0 ? (stat.total / stat.count).toFixed(2) : '0.00';
  };

  return {
    Starters: getAvg('Starters'),
    Mains: getAvg('Mains'),
    Desserts: getAvg('Desserts'),
  };
};

export default function HomeScreen() {
  const { menuItems } = useMenu();

  // useMemo prevents recalculating this on every render
  const averages = useMemo(() => calculateAverages(menuItems), [menuItems]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Christoffel's Kitchen</Text>
        <Text style={styles.headerSubtitle}>Top Class Food</Text>
      </View>

      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.statsContainer}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{menuItems.length}</Text>
                <Text style={styles.statLabel}>Total Dishes</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>R {averages.Starters}</Text>
                <Text style={styles.statLabel}>Avg. Starter</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>R {averages.Mains}</Text>
                <Text style={styles.statLabel}>Avg. Main</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>R {averages.Desserts}</Text>
                <Text style={styles.statLabel}>Avg. Dessert</Text>
              </View>
            </View>

            <Text style={styles.listHeader}>Full Menu</Text>
          </>
        }
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MenuItemCard item={item} isManagerView={false} />}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: {
    padding: 20,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  headerSubtitle: { fontSize: 20, color: COLORS.primary, fontWeight: '600' },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: COLORS.white,
    margin: 15,
    borderRadius: 12,
  },
  statBox: {
    width: '45%',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
  },
  statValue: { fontSize: 22, fontWeight: 'bold', color: COLORS.primary },
  statLabel: { fontSize: 14, color: COLORS.textLight, marginTop: 4 },
  listHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    paddingHorizontal: 20,
    marginTop: 15,
  },
  listContent: { paddingBottom: 20 },
});