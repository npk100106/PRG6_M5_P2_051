import React, { useState, useEffect, useContext } from 'react';
import {
  View, Text, SafeAreaView, ScrollView, StyleSheet,
  TouchableOpacity
} from 'react-native';
import { AuthContext } from './AuthContext';

export default function HomeScreen({ navigation }) {
  const { userData, logout } = useContext(AuthContext);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Attendance App</Text>
          <Text style={styles.clockText}>{currentTime}</Text>
          <TouchableOpacity onPress={logout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Info user yang login */}
        {userData && (
          <View style={styles.userCard}>
            <Text style={styles.userText}>Halo, {userData.mhsName}!</Text>
            <Text style={styles.userText}>NIM: {userData.mhsNim}</Text>
            <Text style={styles.userText}>Prodi: {userData.prodi}</Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 20 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: { fontSize: 18, fontWeight: 'bold', color: '#0056A0' },
  clockText: { fontSize: 12, color: '#777' },
  logoutButton: {
    backgroundColor: '#d9534f',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  userCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
    elevation: 2,
  },
  userText: { fontSize: 14, marginBottom: 4, color: '#333' },
});