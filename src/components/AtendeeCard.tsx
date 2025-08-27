import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Attendee } from '../types';


interface AttendeeCardProps {
  attendee: Attendee;
  onCheckIn: (attendeeId: string) => Promise<void>;
}

const AttendeeCard: React.FC<AttendeeCardProps> = ({ attendee, onCheckIn }) => {
  const isCheckedIn = !!attendee.checkedInAt;


  const handleCheckIn = () => {
    Alert.alert(
      'Confirmar Check-in',
      `Deseja confirmar o check-in de ${attendee.name}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Confirmar',
          onPress: () => onCheckIn(attendee.id),
        },
      ],
      { cancelable: false }
    );
  };

  const statusStyle = isCheckedIn ? styles.presentStatus : styles.absentStatus;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={!isCheckedIn ? handleCheckIn : undefined} // Desabilita o toque se já estiver presente
      disabled={isCheckedIn}
    >
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{attendee.name}</Text>
        <Text style={styles.secondaryInfo}>{attendee.email}</Text>
        <Text style={styles.secondaryInfo}>CPF: {attendee.document}</Text>
      </View>
      <View style={[styles.statusBadge, statusStyle]}>
        <Text style={styles.statusText}>{isCheckedIn ? 'Presente' : 'Ausente'}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoContainer: {
    flex: 1,
    paddingRight: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  secondaryInfo: {
    fontSize: 14,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  presentStatus: {
    backgroundColor: '#28a745', // Verde
  },
  absentStatus: {
    backgroundColor: '#dc3545', // Vermelho
  },
});

export default AttendeeCard;