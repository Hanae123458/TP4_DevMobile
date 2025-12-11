import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { id, nom, saison, ingredients, couleur } = route.params || {};

  // Séparer les ingrédients
  const listeIngredients = ingredients ? ingredients.split(', ') : [];

  return (
    <ScrollView style={[styles.container, { backgroundColor: couleur }]}>
        
      <View style={styles.header}>
        <Text style={styles.emoji}>🍲</Text>
        <Text style={styles.titre}>{nom}</Text>
      </View>

      <View style={styles.contentCard}>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saison</Text>
          <Text style={styles.sectionText}>{saison}</Text>
          <Text style={styles.sectionDescription}>
            {saison.includes('Printemps') && 'Fraîche et légère, idéale pour le renouveau'}
            {saison.includes('Été') && 'Rafraîchissante, parfaite pour les journées chaudes'}
            {saison.includes('Automne') && 'Réconfortante avec des saveurs automnales'}
            {saison.includes('Hiver') && 'Nourrissante et chaude pour affronter le froid'}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingrédients</Text>
          {listeIngredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.ingredientText}>{ingredient}</Text>
            </View>
          ))}
        </View>
        
      </View>

      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.retourBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.retourText}>⬅️ Retour au menu</Text>
        </TouchableOpacity>
      </View>

      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height:180,
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#fff',
    borderRadius: 30,      
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
    marginTop: 20,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 15,
  },
  titre: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ff6f00',
    textAlign: 'center',
    marginBottom: 15,
  },
  badge: {
    backgroundColor: '#ff6f00',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  badgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  contentCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  section: {
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 15,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  bullet: {
    fontSize: 20,
    color: '#ff6f00',
    marginRight: 10,
  },
  ingredientText: {
    fontSize: 16,
    color: '#666',
  },
  actions: {
    padding: 15,
  },
  commanderBtn: {
    backgroundColor: '#ff6f00',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 10,
  },
  commanderText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  retourBtn: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff6f00',
  },
  retourText: {
    color: '#ff6f00',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#fff3e0',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    marginBottom: 30,
  },
  infoText: {
    fontSize: 14,
    color: '#e65100',
    textAlign: 'center',
  },
});