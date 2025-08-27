import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, TextInput, ActivityIndicator, Alert } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import AttendeeCard from '../../components/AtendeeCard';
import { Attendee, RootStackParamList } from '../../types';


type AttendeesListRouteProp = RouteProp<RootStackParamList, 'AttendeesList'>;

const AttendeesList: React.FC = () => {
  const route = useRoute<AttendeesListRouteProp>();
  const { eventId } = route.params;

  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const handleCheckIn = async (attendeeId: string) => {
    try {
      const res = await fetch(
        `http://192.168.67.44:5044/events/${eventId}/checkin`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJldmVudC1jaGVja2luLWFwaSIsInN1YiI6Im9wZXJhdG9yIiwiZXZlbnRJZCI6ImV2dF8xMjMiLCJpYXQiOjE3MjQ4ODAwMDAsImV4cCI6MTk5OTk5OTk5OX0.8b7cRrJq1u8hQWmF2Z0k3yV5aN4pX6sT9uE1L3cB7Dg`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ attendeeId }),
        }
      );

      if (res.status === 409) {
        const conflictData = await res.json();
        console.warn('Check-in conflict:', conflictData);
        Alert.alert('Participante já presente', 'Este participante já fez o check-in.');
        setAttendees((prev) =>
          prev.map((a) =>
            a.id === attendeeId ? { ...a, checkedInAt: conflictData.checkedInAt } : a
          )
        );
        return;
      }

      if (!res.ok) {
        throw new Error(`Erro no check-in: ${res.status}`);
      }

      const successData = await res.json();
      console.log('Check-in bem-sucedido:', successData);
      Alert.alert('Sucesso', 'Check-in realizado com sucesso!');

      setAttendees((prev) =>
        prev.map((a) =>
          a.id === attendeeId ? { ...a, checkedInAt: successData.checkedInAt } : a
        )
      );
    } catch (err: any) {
      console.error('Erro no check-in:', err.message);
      Alert.alert('Erro', 'Não foi possível realizar o check-in. Tente novamente.');
    }
  };

  const fetchAttendees = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://192.168.67.44:5044/events/${eventId}/attendees?&search=${search}`,
        {
          headers: { Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJldmVudC1jaGVja2luLWFwaSIsInN1YiI6Im9wZXJhdG9yIiwiZXZlbnRJZCI6ImV2dF8xMjMiLCJpYXQiOjE3MjQ4ODAwMDAsImV4cCI6MTk5OTk5OTk5OX0.8b7cRrJq1u8hQWmF2Z0k3yV5aN4pX6sT9uE1L3cB7Dg' },
        }
      );

      if (!res.ok) throw new Error(`Erro: ${res.status}`);

      const data = await res.json();
      setAttendees(data.data || data);
    } catch (err: any) {
      console.error('Erro ao buscar participantes:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendees();
  }, [eventId, page, search]);


  const handleSearch = useCallback((text: string) => {
    setSearch(text);
  }, []);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar por nome, e-mail ou documento..."
        value={search}
        onChangeText={handleSearch}
        placeholderTextColor="#999"
      />
      <FlatList
        data={attendees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AttendeeCard attendee={item} onCheckIn={handleCheckIn} />
        )}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? <ActivityIndicator size="large" color="#007bff" /> : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchInput: {
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default AttendeesList;
