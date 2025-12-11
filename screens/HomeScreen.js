import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [saisonSelectionnee, setSaisonSelectionnee] = useState('Toutes');

  const soupes = [
    // Printemps
    { 
      id: 1, 
      nom: 'Soupe de Petits Pois', 
      saison: 'Printemps', 
      emoji: '🥣',
      ingredients: 'Petits pois, Menthe, Oignon, Bouillon',
      couleur: '#c8e6c9'
    },
    { 
      id: 2, 
      nom: 'Soupe d\'Asperges', 
      saison: 'Printemps', 
      emoji: '🥣',
      ingredients: 'Asperges, Crème, Ail, Persil',
      couleur: '#c8e6c9'
    },
    
    // Été
    { 
      id: 3, 
      nom: 'Gaspacho', 
      saison: 'Été', 
      emoji: '🥣',
      ingredients: 'Tomates, Concombre, Poivron, Ail',
      couleur: '#fff9c4'
    },
    { 
      id: 4, 
      nom: 'Soupe de Courgettes', 
      saison: 'Été', 
      emoji: '🥣',
      ingredients: 'Courgettes, Basilic, Fromage, Bouillon',
      couleur: '#fff9c4'
    },
    
    // Automne
    { 
      id: 5, 
      nom: 'Soupe de Potiron', 
      saison: 'Automne', 
      emoji: '🥣',
      ingredients: 'Potiron, Crème, Muscade, Gingembre',
      couleur: '#b57b23ff'
    },
    { 
      id: 6, 
      nom: 'Soupe aux Champignons', 
      saison: 'Automne', 
      emoji: '🥣',
      ingredients: 'Champignons, Crème, Thym, Ail',
      couleur: '#b57b23ff'
    },
    
    // Hiver
    { 
      id: 7, 
      nom: 'Harira', 
      saison: 'Hiver', 
      emoji: '🥣',
      ingredients: 'Lentilles, Pois chiches, Tomates, Viande',
      couleur: '#bbdefb'
    },
    { 
      id: 8, 
      nom: 'Soupe de Légumes', 
      saison: 'Hiver', 
      emoji: '🥣',
      ingredients: 'Carottes, Navets, Pommes de terre, Céleri',
      couleur: '#bbdefb'
    },
  ];

  // Filtrer les soupes selon la saison sélectionnée
  const soupesAffichees = saisonSelectionnee === 'Toutes' 
    ? soupes 
    : soupes.filter(soupe => soupe.saison === saisonSelectionnee);

  // Bouton de filtre
  const FiltreButton = ({ saison, emoji }) => (
    <TouchableOpacity
      style={[
        styles.filtreBtn,
        saisonSelectionnee === saison && styles.filtreBtnActif
      ]}
      onPress={() => setSaisonSelectionnee(saison)}
    >
      <Text style={[
        styles.filtreBtnText,
        saisonSelectionnee === saison && styles.filtreBtnTextActif
      ]}>
        {emoji} {saison}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      

      {/* Filtres par saison */}
      <View style={styles.filtresContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtresScroll}
        >
          <FiltreButton saison="Toutes" emoji="🍲" />
          <FiltreButton saison="Printemps" emoji="🌸" />
          <FiltreButton saison="Été" emoji="☀️" />
          <FiltreButton saison="Automne" emoji="🍂" />
          <FiltreButton saison="Hiver" emoji="❄️" />
        </ScrollView>
      </View>

      {/* Compteur de résultats */}
      <View style={styles.compteur}>
        <Text style={styles.compteurText}>
          {soupesAffichees.length} soupe{soupesAffichees.length > 1 ? 's' : ''} trouvée{soupesAffichees.length > 1 ? 's' : ''}
        </Text>
      </View>

      {/* Liste des soupes filtrées */}
      <ScrollView style={styles.soupesList}>
        {soupesAffichees.length > 0 ? (
          soupesAffichees.map((soupe) => (
            <TouchableOpacity
              key={soupe.id}
              style={[styles.soupeCard, { backgroundColor: soupe.couleur }]}
              onPress={() => navigation.navigate('Details', { 
                id: soupe.id,
                nom: soupe.nom,
                saison: soupe.saison,
                ingredients: soupe.ingredients,
                couleur: soupe.couleur
              })}
            >
              <View style={styles.soupeHeader}>
                <Text style={styles.soupeEmoji}>{soupe.emoji}</Text>
                <View style={styles.soupeInfo}>
                  <Text style={styles.soupeNom}>{soupe.nom}</Text>
                  
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>Aucune soupe trouvée</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 15,
  },
  emoji: {
    fontSize: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff6f00',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  
  // Styles des filtres
  filtresContainer: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  filtresScroll: {
    paddingHorizontal: 15,
  },
  filtreBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    backgroundColor: '#f5f5f5',
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#f5f5f5',
  },
  filtreBtnActif: {
    backgroundColor: '#ff6f00',
    borderColor: '#ff6f00',
  },
  filtreBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  filtreBtnTextActif: {
    color: '#fff',
  },
  
  // Compteur
  compteur: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  compteurText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  
  // Liste des soupes
  soupesList: {
    flex: 1,
    paddingHorizontal: 15,
  },
  soupeCard: {
    padding: 15,
    borderRadius: 15,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  soupeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  soupeEmoji: {
    fontSize: 40,
    marginRight: 15,
  },
  soupeInfo: {
    flex: 1,
  },
  soupeNom: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  soupeSaison: {
    fontSize: 14,
    color: '#666',
  },
  
  // État vide
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});