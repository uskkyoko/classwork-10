import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  axis: string;
  value: number;
  max?: number;
  color: string;
};

// Horizontal bar that visualizes a single sensor axis value in [-max, +max].
export function SensorBar({ axis, value, max = 1, color }: Props) {
  const clamped = Math.max(-max, Math.min(max, value));
  const pct = Math.abs(clamped) / max;
  const isNeg = clamped < 0;

  return (
    <View style={styles.row}>
      <Text style={styles.axis}>{axis}</Text>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${pct * 50}%` as any,
              backgroundColor: color,
              left: isNeg ? undefined : '50%',
              right: isNeg ? '50%' : undefined,
            },
          ]}
        />
        <View style={styles.centerLine} />
        <Text style={styles.valueLabel}>{value.toFixed(3)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  axis: {
    width: 18,
    fontWeight: '700',
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  track: {
    flex: 1,
    height: 30,
    backgroundColor: '#E8EAF6',
    borderRadius: 6,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    borderRadius: 4,
    opacity: 0.85,
  },
  centerLine: {
    position: 'absolute',
    left: '50%',
    top: 4,
    bottom: 4,
    width: 2,
    backgroundColor: '#9FA8DA',
    borderRadius: 1,
  },
  valueLabel: {
    marginLeft: 8,
    fontFamily: 'monospace',
    fontSize: 12,
    fontWeight: '600',
    color: '#222',
  },
});
