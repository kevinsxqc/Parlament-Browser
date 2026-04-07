import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Avatar, ActivityIndicator, Card, Button } from 'react-native-paper';
import { useLocalSearchParams } from 'expo-router';
import { Member } from '../../src/types/member';
import { fetchMembers } from '../../src/api/lagtinget';

export default function MemberDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMember = useCallback(async () => {
    try {
      setLoading(true);
      const members = await fetchMembers();
      const foundMember = members.find(m => m.id === id);
      if (foundMember) {
        setMember(foundMember);
        setError(null);
      } else {
        setError('Member not found');
      }
    } catch {
      setError('Failed to load member details');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadMember();
  }, [loadMember]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading member details...</Text>
      </View>
    );
  }

  if (error || !member) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error || 'Member not found'}</Text>
        <Button mode="outlined" onPress={loadMember}>
          Retry
        </Button>
      </View>
    );
  }

  const initials = `${member.first_name.charAt(0)}${member.last_name.charAt(0)}`.toUpperCase();

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <View style={styles.avatarContainer}>
            {member.image?.url ? (
              <Avatar.Image size={100} source={{ uri: member.image.url }} />
            ) : (
              <Avatar.Text size={100} label={initials} />
            )}
          </View>
          <Text variant="headlineMedium" style={styles.name}>
            {member.name}
          </Text>
          <View style={styles.detailRow}>
            <Text variant="bodyLarge" style={styles.label}>Birthday:</Text>
            <Text variant="bodyLarge">{member.birthday || 'Not available'}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text variant="bodyLarge" style={styles.label}>City:</Text>
            <Text variant="bodyLarge">{member.city}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text variant="bodyLarge" style={styles.label}>Address:</Text>
            <Text variant="bodyLarge">{member.address}</Text>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    margin: 10,
  },
  cardContent: {
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 20,
  },
  name: {
    marginBottom: 20,
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  label: {
    fontWeight: 'bold',
  },
  errorText: {
    textAlign: 'center',
    marginBottom: 20,
  },
});