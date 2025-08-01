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
        <Text style={styles.dateText}>{formattedDate}</Text>
        <View style={styles.timeContainer}>
          <View style={styles.checkInContainer}>
            <View style={styles.labelContainer}>
              <Icon
                name="clock-time-seven-outline"
                size={24}
                color={colors.primary}
                style={styles.icon}
              />
              <Text style={styles.label}>Check In</Text>
            </View>
            <Text style={[styles.time, {color: textColor}]}>
              {displayCheckIn}
            </Text>
          </View>
          <View style={styles.checkOutContainer}>
            <View style={styles.labelContainer}>
              <Icon
                name="clock-time-three-outline"
                size={24}
                color={colors.primary}
                style={styles.icon}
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
    flexDirection: 'row',
    marginTop: 20,
    marginLeft: 20,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    ...Platform.select({
      android: {
        elevation: 3,
      },
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
    }),
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  checkInContainer: {
    alignItems: 'flex-start',
  },
  checkOutContainer: {
    alignItems: 'flex-end',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 5,
  },
  label: {
    fontSize: 14,
    color: colors.text,
  },
  time: {
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 5,
  },
});
