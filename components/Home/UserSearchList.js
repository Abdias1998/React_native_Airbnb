import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import userData from '../../assets/datas/users.json';

const UserSearchList = () => {
  const handleContactPress = (contact) => {
    Linking.openURL(`mailto:${contact.email}`);
  };

  const renderUserItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.description}>{item.description}</Text>
      
      <View style={styles.criteriaContainer}>
        <Text style={styles.criteriaTitle}>Critères de recherche:</Text>
        <Text style={styles.criteria}>Budget: {item.searchCriteria.budget}€</Text>
        <Text style={styles.criteria}>Pièces: {item.searchCriteria.rooms}</Text>
        <Text style={styles.criteria}>Lieu: {item.searchCriteria.location}</Text>
        <Text style={styles.criteria}>Date d'emménagement: {item.searchCriteria.moveInDate}</Text>
      </View>

      <TouchableOpacity 
        style={styles.contactButton}
        onPress={() => handleContactPress(item.contact)}
      >
        <Text style={styles.contactButtonText}>Contacter</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recherches d'appartements</Text>
      <FlatList
        data={userData.users}
        renderItem={renderUserItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2c3e50',
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  criteriaContainer: {
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  criteriaTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2c3e50',
  },
  criteria: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  contactButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default UserSearchList;
