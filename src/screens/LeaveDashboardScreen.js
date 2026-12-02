import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from '../theme/theme';

const STORAGE_KEY = '@ems_leave_requests';

const INITIAL_REQUESTS = [
  { id: '1', employee: 'Karthik R', type: 'Casual Leave', days: 2, status: 'Pending' },
  { id: '2', employee: 'Meena S', type: 'Sick Leave', days: 1, status: 'Approved' },
];

export default function LeaveDashboardScreen() {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved) setRequests(JSON.parse(saved));
    });
  }, []);

  const approveRequest = async (id) => {
    const updated = requests.map((item) =>
      item.id === id ? { ...item, status: 'Approved' } : item
    );
    setRequests(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Employee Leave Requests</Text>
      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.employee} • {item.type}</Text>
            <Text style={styles.meta}>{item.days} Day(s) — Status: {item.status}</Text>
            {item.status === 'Pending' && (
              <TouchableOpacity style={styles.btn} onPress={() => approveRequest(item.id)}>
                <Text style={styles.btnText}>Approve</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.md },
  heading: { fontSize: 18, fontWeight: '700', color: theme.colors.text, marginBottom: theme.spacing.md },
  card: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.sm,
  },
  title: { fontSize: 15, fontWeight: '600', color: theme.colors.text },
  meta: { fontSize: 13, color: theme.colors.muted, marginTop: 4 },
  btn: {
    marginTop: 10,
    backgroundColor: theme.colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  btnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
});
