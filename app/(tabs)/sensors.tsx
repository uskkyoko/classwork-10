import { Accelerometer, Gyroscope } from 'expo-sensors';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

type Vector3 = { x: number; y: number; z: number };

function round(n: number) {
  return Math.round(n * 1000) / 1000;
}

function Bar({ value, max = 1, color }: { value: number; max?: number; color: string }) {
  const pct = Math.min(Math.abs(value) / max, 1);
  return (
    <View style={barStyles.track}>
      <View style={[barStyles.fill, { width: `${pct * 100}%` as any, backgroundColor: color }]} />
      <Text style={barStyles.label}>{round(value).toFixed(3)}</Text>
    </View>
  );
}

const barStyles = StyleSheet.create({
  track: {
    height: 28,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 6,
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 6,
  },
  label: {
    marginLeft: 10,
    fontFamily: 'monospace',
    fontSize: 13,
    fontWeight: '600',
    color: '#222',
  },
});

function TiltBall({ x, y }: { x: number; y: number }) {
  const clamp = (v: number) => Math.max(-1, Math.min(1, v));
  const cx = clamp(x);
  const cy = clamp(y);

  return (
    <View style={tiltStyles.arena}>
      <View
        style={[
          tiltStyles.ball,
          {
            transform: [
              { translateX: cx * 70 },
              { translateY: -cy * 70 },
            ],
          },
        ]}
      />
    </View>
  );
}

const tiltStyles = StyleSheet.create({
  arena: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#E3F2FD',
    borderWidth: 2,
    borderColor: '#90CAF9',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  ball: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1565C0',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});

export default function SensorsScreen() {
  const [accel, setAccel] = useState<Vector3>({ x: 0, y: 0, z: 0 });
  const [gyro, setGyro] = useState<Vector3>({ x: 0, y: 0, z: 0 });
  const [activeTab, setActiveTab] = useState<'accel' | 'gyro'>('accel');

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);
    Gyroscope.setUpdateInterval(100);

    const accelSub = Accelerometer.addListener(setAccel);
    const gyroSub = Gyroscope.addListener(setGyro);

    return () => {
      accelSub.remove();
      gyroSub.remove();
    };
  }, []);

  const data = activeTab === 'accel' ? accel : gyro;
  const maxVal = activeTab === 'accel' ? 1 : 3;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.intro}>
        {activeTab === 'accel'
          ? 'Accelerometer measures device acceleration in m/s² on 3 axes. At rest, Z ≈ 1g (gravity).'
          : 'Gyroscope measures rotation rate in rad/s on 3 axes. Tilt or spin the device.'}
      </Text>

      <View style={styles.segmented}>
        {(['accel', 'gyro'] as const).map((tab) => (
          <Text
            key={tab}
            style={[styles.seg, activeTab === tab && styles.segActive]}
            onPress={() => setActiveTab(tab)}>
            {tab === 'accel' ? 'Accelerometer' : 'Gyroscope'}
          </Text>
        ))}
      </View>

      {activeTab === 'accel' && <TiltBall x={accel.x} y={accel.y} />}

      <View style={styles.axes}>
        {(['x', 'y', 'z'] as const).map((axis, i) => (
          <View key={axis} style={styles.axisRow}>
            <Text style={styles.axisLabel}>{axis.toUpperCase()}</Text>
            <View style={{ flex: 1 }}>
              <Bar
                value={data[axis]}
                max={maxVal}
                color={['#EF5350', '#66BB6A', '#42A5F5'][i]}
              />
            </View>
          </View>
        ))}
      </View>

      <View style={styles.codeBox}>
        <Text style={styles.code}>
          {activeTab === 'accel'
            ? `Accelerometer.addListener(({ x, y, z }) => {\n  // x: ${round(accel.x)}  y: ${round(accel.y)}  z: ${round(accel.z)}\n});`
            : `Gyroscope.addListener(({ x, y, z }) => {\n  // x: ${round(gyro.x)}  y: ${round(gyro.y)}  z: ${round(gyro.z)}\n});`}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  content: { padding: 16, paddingBottom: 32 },
  intro: { fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 16 },
  segmented: {
    flexDirection: 'row',
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    marginBottom: 12,
  },
  seg: {
    flex: 1,
    textAlign: 'center',
    paddingVertical: 8,
    fontSize: 14,
    color: '#555',
    borderRadius: 8,
  },
  segActive: {
    backgroundColor: '#1565C0',
    color: '#fff',
    fontWeight: '700',
  },
  axes: { gap: 6 },
  axisRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  axisLabel: { width: 20, fontWeight: '700', fontSize: 14, color: '#333' },
  codeBox: {
    backgroundColor: '#263238',
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
  },
  code: { color: '#80CBC4', fontFamily: 'monospace', fontSize: 12, lineHeight: 18 },
});
