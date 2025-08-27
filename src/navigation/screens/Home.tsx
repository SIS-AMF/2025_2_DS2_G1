import { FlatList, StyleSheet, View } from 'react-native';
import EventCard from '../../components/EventCard';
import { useEffect, useState } from 'react';
import { useIsFocused, useNavigation } from '@react-navigation/native';


export function Home() {
  const [eventos, setEventos] = useState();
  const [refresh, setRefresh] = useState<boolean>(true);

  const navigation = useNavigation();
  const isFocused = useIsFocused();


  const handleViewAttendees = (eventId: string) => {
    navigation.navigate('AttendeesList', { eventId: eventId });
  };

  useEffect(() => {
    fetch('http://192.168.67.44:5044/events', {
      headers: { Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJldmVudC1jaGVja2luLWFwaSIsInN1YiI6Im9wZXJhdG9yIiwiZXZlbnRJZCI6ImV2dF8xMjMiLCJpYXQiOjE3MjQ4ODAwMDAsImV4cCI6MTk5OTk5OTk5OX0.8b7cRrJq1u8hQWmF2Z0k3yV5aN4pX6sT9uE1L3cB7Dg' }
    })
      .then(res => {
        if (!res.ok) throw new Error(`Erro: ${res.status}`);
        return res.json();
      })
      .then(data => setEventos(data))
      .catch(err => console.error('Erro ao buscar eventos:', err.message));
  }, [isFocused, refresh])

  return (
    <View style={styles.container}>
      <FlatList
        data={eventos}
        keyExtractor={(item) => item.id}
        refreshing={false}
        onRefresh={() => setRefresh((refresh) => !refresh)}
        renderItem={({ item }) => (
          <EventCard event={item} onViewAttendees={() => handleViewAttendees(item.id)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
});
