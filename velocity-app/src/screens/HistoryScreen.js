import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import axios from 'axios';

// Mock Transaction Data
const transactions = [
  { id: '1', date: '2026-03-02', recipient: 'Ramesh-India', amount: 100, status: 'Completed', currency: 'USD' },
  { id: '2', date: '2026-03-01', recipient: 'Ramesh-India', amount: 50, status: 'Completed', currency: 'USD' },
];

export default function HistoryScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={styles.left}>
        <Text style={styles.recipient}>{item.recipient}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>-${item.amount.toFixed(2)}</Text>
        <Text style={[styles.status, { color: item.status === 'Completed' ? 'green' : 'orange' }]}>{item.status}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>History</Text>
      <FlatList
        data={transactions}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  left: {
    flex: 1,
  },
  right: {
    alignItems: 'flex-end',
  },
  recipient: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#d9534f', // Red for debit
  },
  status: {
    fontSize: 12,
    marginTop: 4,
  },
});
