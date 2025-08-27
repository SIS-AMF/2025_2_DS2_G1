import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';


export interface EventStats {
  total: number;
  checkedIn: number;
  absent: number;
}

export interface EventSummary {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  location: string;
  stats: EventStats;
}

interface EventCardProps {
  event: EventSummary;
  onViewAttendees: (eventId: string) => void;
}



const EventCard: React.FC<EventCardProps> = ({ event, onViewAttendees }) => {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.info}>
        🗓️ {formatDate(event.startsAt)} - {formatDate(event.endsAt)}
      </Text>
      <Text style={styles.info}>📍 {event.location}</Text>

      <View style={styles.kpiContainer}>
        <View style={styles.kpiItem}>
          <Text style={styles.kpiLabel}>Total</Text>
          <Text style={styles.kpiValue}>{event.stats.total}</Text>
        </View>
        <View style={styles.kpiItem}>
          <Text style={styles.kpiLabel}>Presentes</Text>
          <Text style={styles.kpiValue}>{event.stats.checkedIn}</Text>
        </View>
        <View style={styles.kpiItem}>
          <Text style={styles.kpiLabel}>Ausentes</Text>
          <Text style={styles.kpiValue}>{event.stats.absent}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => onViewAttendees(event.id)}
      >
        <Text style={styles.buttonText}>Ver participantes</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  info: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  kpiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    marginBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  kpiItem: {
    alignItems: 'center',
  },
  kpiLabel: {
    fontSize: 12,
    color: '#888',
  },
  kpiValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default EventCard;