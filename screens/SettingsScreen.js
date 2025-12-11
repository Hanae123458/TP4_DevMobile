import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity, Alert } from 'react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [soupeDuJour, setSoupeDuJour] = useState(true);
  const [promotions, setPromotions] = useState(false);

  const showAlert = (title, message) => {
    Alert.alert(title, message, [{ text: 'OK' }]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.emoji}>⚙️</Text>
        <Text style={styles.title}>Paramètres</Text>
        <Text style={styles.subtitle}>Personnalisez votre expérience</Text>
      </View>

      {/* Section Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔔 Notifications</Text>
        
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Notifications générales</Text>
            <Text style={styles.settingDescription}>Recevoir toutes les alertes</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#767577', true: '#ffcc80' }}
            thumbColor={notifications ? '#ff6f00' : '#f4f3f4'}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Soupe du jour</Text>
            <Text style={styles.settingDescription}>Recevoir la suggestion quotidienne</Text>
          </View>
          <Switch
            value={soupeDuJour}
            onValueChange={setSoupeDuJour}
            trackColor={{ false: '#767577', true: '#ffcc80' }}
            thumbColor={soupeDuJour ? '#ff6f00' : '#f4f3f4'}
          />
        </View>

      </View>

      

      {/* Section Préférences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌟 Mes Préférences</Text>
        
        <TouchableOpacity 
          style={styles.preferenceBtn}
          onPress={() => showAlert('Saison préférée', 'Sélectionnez votre saison favorite pour des suggestions personnalisées')}
        >
          <Text style={styles.preferenceLabel}>🍂 Saison préférée</Text>
          <Text style={styles.preferenceValue}>Automne</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.preferenceBtn}
          onPress={() => showAlert('Allergies', 'Configurez vos restrictions alimentaires')}
        >
          <Text style={styles.preferenceLabel}>🚫 Allergies alimentaires</Text>
          <Text style={styles.preferenceValue}>Aucune</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.preferenceBtn}
          onPress={() => showAlert('Régime', 'Choisissez votre régime alimentaire')}
        >
          <Text style={styles.preferenceLabel}>🥗 Régime alimentaire</Text>
          <Text style={styles.preferenceValue}>Standard</Text>
        </TouchableOpacity>
      </View>

      {/* Boutons d'action */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={styles.buttonPrimary}
          onPress={() => showAlert('Sauvegardé ✅', 'Vos paramètres ont été enregistrés avec succès !')}
        >
          <Text style={styles.buttonText}>💾 Sauvegarder</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.buttonSecondary}
          onPress={() => showAlert('Réinitialisation', 'Tous les paramètres ont été remis par défaut')}
        >
          <Text style={styles.buttonTextSecondary}>🔄 Réinitialiser</Text>
        </TouchableOpacity>

        
      </View>    

      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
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
  section: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingInfo: {
    flex: 1,
    marginRight: 15,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginBottom: 3,
  },
  settingDescription: {
    fontSize: 12,
    color: '#999',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 12,
  },
  preferenceBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  preferenceLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  preferenceValue: {
    fontSize: 14,
    color: '#ff6f00',
    fontWeight: 'bold',
  },
  buttonsContainer: {
    padding: 15,
  },
  buttonPrimary: {
    backgroundColor: '#ff6f00',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonSecondary: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff6f00',
    marginBottom: 10,
  },
  buttonDanger: {
    backgroundColor: '#d32f2f',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonTextSecondary: {
    color: '#ff6f00',
    fontSize: 16,
    fontWeight: 'bold',
  },
  accountSection: {
    backgroundColor: '#fff3e0',
    margin: 15,
    padding: 20,
    borderRadius: 15,
  },
  accountTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e65100',
    marginBottom: 15,
  },
  accountInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  accountLabel: {
    fontSize: 14,
    color: '#666',
  },
  accountValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  infoCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  infoEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff6f00',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginVertical: 2,
  },
  contactBtn: {
    backgroundColor: '#ff6f00',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 15,
  },
  contactText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});