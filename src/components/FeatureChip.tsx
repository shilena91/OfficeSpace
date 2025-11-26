// Feature Chip Component
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface FeatureChipProps {
  label: string;
  icon?: string;
}

export const FeatureChip: React.FC<FeatureChipProps> = ({ label, icon = '📶' }) => (
  <View style={styles.chip}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.chipText}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  icon: {
    marginRight: 6,
    fontSize: 12,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#4B5563',
  },
});
