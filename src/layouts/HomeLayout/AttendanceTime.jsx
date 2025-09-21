import {StyleSheet, Text, View, Platform} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import colors from '../../colors.js';

const AttendanceTime = ({checkIn = '-', checkOut = '-', status = '-'}) => {
  const currentDate = new Date();
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  const formattedDate = currentDate.toLocaleDateString('id-ID', options);

  const getStatusText = status => {
    switch (status) {
      case 'sick':
        return 'Sakit';
      case 'permit':
        return 'Izin';
      case 'absent':
        return 'Alpa';
      default:
        return null;
    }
  };

  const getStatusColor = status => {
    switch (status) {
      case 'sick':
        return '#FFD700';
      case 'permit':
        return '#FFD700';
      case 'absent':
        return '#f44336';
      case 'late':
        return 'orange';
      default:
        return colors.primary;
    }
  };

  const displayCheckIn = ['sick', 'permit', 'absent'].includes(status)
    ? getStatusText(status)
    : checkIn;

  const displayCheckOut = ['sick', 'permit', 'absent'].includes(status)
    ? '-'
    : checkOut;

  const textColor = getStatusColor(status);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.dateContainer}>
          <Icon name="calendar-today" size={20} color={colors.primary} />
          <Text style={styles.dateText}>{formattedDate}</Text>
        </View>
        
        <View style={styles.timeContainer}>
          <View style={styles.timeBox}>
            <View style={styles.labelContainer}>
              <Icon
                name="clock-time-seven-outline"
                size={22}
                color={colors.primary}
              />
              <Text style={styles.label}>Check In</Text>
            </View>
            <Text style={[styles.time, {color: textColor}]}>
              {displayCheckIn}
            </Text>
          </View>
          
          <View style={styles.divider} />
          
          <View style={styles.timeBox}>
            <View style={styles.labelContainer}>
              <Icon
                name="clock-time-three-outline"
                size={22}
                color={colors.primary}
              />
              <Text style={styles.label}>Check Out</Text>
            </View>
            <Text style={[styles.time, {color: '#f44336'}]}>
              {displayCheckOut}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default AttendanceTime;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 10,
    marginLeft: 10,

  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 5,
    paddingHorizontal: 56,
    marginLeft: 10,
    borderRadius: 20,
    ...Platform.select({
      android: {
        elevation: 10,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 6},
        shadowOpacity: 0.15,
        shadowRadius: 10,
      },
    }),
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    marginTop: 10,
    borderBottomColor: '#f0f0f0',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 15,
    color: '#333',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  timeBox: {
    flex: 1,
    alignItems: 'center',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
    paddingRight: 3,
  },
  time: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  divider: {
    width: 1,
    backgroundColor: '#f0f0f0',
    marginHorizontal: 35,
  },
});