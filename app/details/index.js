import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

const DetailAppartement = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const appartement = params.appartement ? JSON.parse(params.appartement) : null;

  const handleContact = () => {
    if (appartement?.propriétaire?.tel) {
      Linking.openURL(`tel:${appartement.propriétaire.tel}`);
    }
  };

  if (!appartement) {
    return (
      <View style={styles.container}>
        <Text>Aucune information sur l'appartement n'est disponible.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={24} color="black" />
      </TouchableOpacity>

      <ScrollView>
        <Image 
          source={{ uri: appartement.cover_image_url }} 
          style={styles.image}
        />

        <View style={styles.content}>
          <Text style={styles.price}>{appartement.month_price}€/mois</Text>
          <Text style={styles.title}>{appartement.name}</Text>
          
          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <Ionicons name="home-outline" size={24} color="#666" />
              <Text style={styles.infoText}>{appartement.location_city}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{appartement.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Adresse</Text>
            <Text style={styles.address}>{appartement.location_adresse}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Commodités</Text>
            {appartement.commodities.map((item, index) => (
              <View key={index} style={styles.equipementItem}>
                <Ionicons name="checkmark-circle-outline" size={20} color="#4CAF50" />
                <Text style={styles.equipementText}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Propriétaire</Text>
            <View style={styles.proprietaireInfo}>
              <Text style={styles.proprietaireName}>{appartement.propriétaire.firstname} {appartement.propriétaire.lastname}</Text>
              <Text style={styles.proprietaireContact}>Tél: {appartement.propriétaire.tel}</Text>
              <Text style={styles.proprietaireContact}>Email: {appartement.propriétaire.email}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={styles.contactButton} 
        onPress={handleContact}
      >
        <Text style={styles.contactButtonText}>Contacter le propriétaire</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 8,
  },
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 20,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  infoContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  infoText: {
    marginLeft: 8,
    color: '#666',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  description: {
    lineHeight: 22,
    color: '#444',
  },
  address: {
    color: '#666',
  },
  equipementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  equipementText: {
    marginLeft: 8,
    color: '#444',
  },
  proprietaireInfo: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
  },
  proprietaireName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  proprietaireContact: {
    color: '#666',
    marginBottom: 4,
  },
  contactButton: {
    backgroundColor: '#2196F3',
    padding: 16,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  contactButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DetailAppartement;
