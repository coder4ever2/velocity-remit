import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios';

// Mock Backend URL (Change this to your deployed backend URL)
const BACKEND_URL = 'http://localhost:3000';

export default function SendMoneyScreen() {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSend = async () => {
    if (!amount || !recipient) {
      Alert.alert('Error', 'Please enter amount and recipient');
      return;
    }

    setLoading(true);
    setStatus('Converting USD to USDC...');

    try {
      // Simulate calling our backend to initiate the transfer
      const response = await axios.post(`${BACKEND_URL}/api/transfer`, {
        fromUser: 'Srinivas-US',
        toUser: recipient, // e.g., Ramesh-India
        amount: parseFloat(amount),
        currency: 'USD',
      });

      if (response.data.success) {
        setStatus('Sending via Solana...');
        setTimeout(() => {
            setStatus('Converting to INR...');
            setTimeout(() => {
                setLoading(false);
                Alert.alert('Success', `Sent $${amount} to ${recipient}! \nTransaction ID: ${response.data.txId}`);
                setStatus(null);
                setAmount('');
                setRecipient('');
            }, 1000);
        }, 1000);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      setLoading(false);
      setStatus(null);
      Alert.alert('Failed', error.message || 'Transaction failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Velocity ⚡️</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Recipient (Username or UPI ID)</Text>
        <TextInput
          style={styles.input}
          placeholder="@Ramesh-India"
          value={recipient}
          onChangeText={setRecipient}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Amount (USD)</Text>
        <TextInput
          style={styles.input}
          placeholder="100.00"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
      </View>

      {amount ? (
        <View style={styles.breakdown}>
            <Text style={styles.breakdownText}>Fee: $0.00</Text>
            <Text style={styles.breakdownText}>Rate: ₹83.50</Text>
            <Text style={styles.totalText}>Recipient gets: ₹{(parseFloat(amount) * 83.50).toFixed(2)}</Text>
        </View>
      ) : null}

      <View style={styles.buttonContainer}>
        {loading ? (
            <View>
                <ActivityIndicator size="large" color="#0000ff" />
                <Text style={styles.statusText}>{status}</Text>
            </View>
        ) : (
            <Button title="Send Instantly" onPress={handleSend} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: '#333',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#666',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  breakdown: {
    backgroundColor: '#e6f7ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  breakdownText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0055ff',
    marginTop: 5,
  },
  buttonContainer: {
    marginTop: 10,
  },
  statusText: {
      textAlign: 'center',
      marginTop: 10,
      color: '#666'
  }
});
