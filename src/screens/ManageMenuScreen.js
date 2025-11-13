// src/screens/ManageMenuScreen.js
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, FlatList, Alert,
  SafeAreaView, TouchableOpacity, ScrollView, Animated
} from 'react-native';
import { Picker } from '@react-native-picker/picker'; // You may need to install this: npx expo install @react-native-picker/picker
import { useMenu } from '../context/MenuContext';
import { COLORS } from '../theme/colors';
import MenuItemCard from '../components/MenuItemCard';

const COURSES = ['Starters', 'Mains', 'Desserts'];

// Custom Toast Component
const CustomToast = ({ visible, message }) => {
  if (!visible) return null;
  return (
    <View style={styles.toastContainer}>
      <Text style={styles.toastText}>{message}</Text>
    </View>
  );
};

export default function ManageMenuScreen() {
  const { menuItems, addMenuItem, removeMenuItem } = useMenu();
  
  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [course, setCourse] = useState(COURSES[0]);

  // Toast State
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleAddDish = () => {
    // Call the validation logic from the context
    const result = addMenuItem({ name, description, price, course });

    if (result.success) {
      // Show success toast
      setToastMessage('Dish added successfully!');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);

      // Clear the form
      setName('');
      setDescription('');
      setPrice('');
      setCourse(COURSES[0]);
    } else {
      // Show error alert
      Alert.alert('Validation Error', result.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <CustomToast visible={showToast} message={toastMessage} />
      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Manage Menu</Text>
            </View>

            <View style={styles.formContainer}>
              <Text style={styles.formTitle}>Add New Dish</Text>
              <TextInput style={styles.input} placeholder="Dish Name" value={name} onChangeText={setName} />
              <TextInput style={[styles.input, styles.textArea]} placeholder="Description" value={description} onChangeText={setDescription} multiline />
              <TextInput style={styles.input} placeholder="Price (e.g., 25.50)" value={price} onChangeText={setPrice} keyboardType="numeric" />
              
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={course}
                  onValueChange={(itemValue) => setCourse(itemValue)}
                  style={styles.picker}
                >
                  {COURSES.map(c => <Picker.Item key={c} label={c} value={c} />)}
                </Picker>
              </View>

              <TouchableOpacity style={styles.addButton} onPress={handleAddDish}>
                <Text style={styles.addButtonText}>Add Dish</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.listHeader}>Current Menu ({menuItems.length})</Text>
          </>
        }
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuItemCard 
            item={item} 
            isManagerView={true} 
            onRemove={removeMenuItem} 
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  formContainer: {
    margin: 15,
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  formTitle: { fontSize: 20, fontWeight: '600', color: COLORS.text, marginBottom: 15 },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },
  textArea: { height: 80, textAlignVertical: 'top' },
  pickerWrapper: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    marginBottom: 10,
  },
  picker: { height: 50, width: '100%' },
  addButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  listHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    paddingHorizontal: 20,
    marginTop: 15,
  },
  listContent: { paddingBottom: 20 },
  toastContainer: {
    position: 'absolute',
    top: 60, // Positioned below header
    left: '10%',
    right: '10%',
    backgroundColor: COLORS.success,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    zIndex: 1000,
  },
  toastText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
});