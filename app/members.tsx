import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, TextInput, ActivityIndicator, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { Member } from '../src/types/member';
import { fetchMembers } from '../src/api/lagtinget';
import MemberItem from '../src/components/MemberItem';

export default function MembersScreen() {
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    loadMembers();
  }, []);

  useEffect(() => {
    // Filter members based on search
    const filtered = members.filter(member =>
      member.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredMembers(filtered);
  }, [members, search]);

  const loadMembers = async () => {
    try {
      setLoading(true);
      const data = await fetchMembers();
      setMembers(data);
      setError(null);
    } catch {
      setError('Failed to load members. Please try again.');
      Alert.alert('Error', 'Failed to load members');
    } finally {
      setLoading(false);
    }
  };

  const handleMemberPress = (member: Member) => {
    router.push(`/member/${member.id}`);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading members...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Button mode="outlined" onPress={loadMembers}>
          Retry
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        label="Search members"
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />
      <FlatList
        data={filteredMembers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MemberItem member={item} onPress={() => handleMemberPress(item)} />
        )}
        style={styles.list}
      />
    </View>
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
  searchInput: {
    marginBottom: 10,
  },
  list: {
    flex: 1,
  },
  loadingText: {
    marginTop: 10,
  },
  errorText: {
    marginBottom: 20,
    textAlign: 'center',
  },
});