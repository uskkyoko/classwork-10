import * as Haptics from 'expo-haptics';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type HapticButton = {
  label: string;
  description: string;
  action: () => void;
  color: string;
};

const HAPTIC_BUTTONS: HapticButton[] = [
  {
    label: 'Light Impact',
    description: 'ImpactFeedbackStyle.Light',
    action: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
    color: '#4FC3F7',
  },
  {
    label: 'Medium Impact',
    description: 'ImpactFeedbackStyle.Medium',
    action: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
    color: '#29B6F6',
  },
  {
    label: 'Heavy Impact',
    description: 'ImpactFeedbackStyle.Heavy',
    action: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
    color: '#0288D1',
  },
  {
    label: 'Rigid Impact',
    description: 'ImpactFeedbackStyle.Rigid',
    action: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid),
    color: '#0277BD',
  },
  {
    label: 'Soft Impact',
    description: 'ImpactFeedbackStyle.Soft',
    action: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft),
    color: '#80DEEA',
  },
  {
    label: 'Success',
    description: 'NotificationFeedbackType.Success',
    action: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
    color: '#66BB6A',
  },
  {
    label: 'Warning',
    description: 'NotificationFeedbackType.Warning',
    action: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),
    color: '#FFA726',
  },
  {
    label: 'Error',
    description: 'NotificationFeedbackType.Error',
    action: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
    color: '#EF5350',
  },
  {
    label: 'Selection',
    description: 'selectionAsync()',
    action: () => Haptics.selectionAsync(),
    color: '#AB47BC',
  },
];

export default function HapticsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.intro}>
        Haptics give physical feedback for UI events. iOS maps these to Core Haptics; Android uses
        Vibrator API. Tap each button to feel the difference.
      </Text>

      <Text style={styles.sectionHeader}>Impact Feedback</Text>
      {HAPTIC_BUTTONS.slice(0, 5).map((btn) => (
        <TouchableOpacity
          key={btn.label}
          style={[styles.button, { backgroundColor: btn.color }]}
          onPress={btn.action}
          activeOpacity={0.7}>
          <Text style={styles.buttonLabel}>{btn.label}</Text>
          <Text style={styles.buttonDesc}>{btn.description}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.sectionHeader}>Notification Feedback</Text>
      {HAPTIC_BUTTONS.slice(5, 8).map((btn) => (
        <TouchableOpacity
          key={btn.label}
          style={[styles.button, { backgroundColor: btn.color }]}
          onPress={btn.action}
          activeOpacity={0.7}>
          <Text style={styles.buttonLabel}>{btn.label}</Text>
          <Text style={styles.buttonDesc}>{btn.description}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.sectionHeader}>Selection Feedback</Text>
      {HAPTIC_BUTTONS.slice(8).map((btn) => (
        <TouchableOpacity
          key={btn.label}
          style={[styles.button, { backgroundColor: btn.color }]}
          onPress={btn.action}
          activeOpacity={0.7}>
          <Text style={styles.buttonLabel}>{btn.label}</Text>
          <Text style={styles.buttonDesc}>{btn.description}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  intro: {
    fontSize: 14,
    color: '#555',
    marginBottom: 16,
    lineHeight: 20,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 16,
    marginBottom: 8,
  },
  button: {
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonDesc: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    marginTop: 2,
    fontFamily: 'monospace',
  },
});
