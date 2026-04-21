import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type LocationState =
  | { status: 'idle' }
  | { status: 'requesting' }
  | { status: 'denied' }
  | { status: 'ready'; coords: Location.LocationObjectCoords; timestamp: number }
  | { status: 'watching'; coords: Location.LocationObjectCoords; timestamp: number; updates: number };

function CoordRow({ label, value, unit = '' }: { label: string; value: string | number; unit?: string }) {
  return (
    <View style={coordStyles.row}>
      <Text style={coordStyles.label}>{label}</Text>
      <Text style={coordStyles.value}>
        {typeof value === 'number' ? value.toFixed(6) : value}
        {unit ? <Text style={coordStyles.unit}> {unit}</Text> : null}
      </Text>
    </View>
  );
}

const coordStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  label: { fontSize: 14, color: '#555', fontWeight: '600' },
  value: { fontSize: 14, color: '#1565C0', fontFamily: 'monospace' },
  unit: { color: '#999', fontFamily: 'monospace' },
});

export default function LocationScreen() {
  const [state, setState] = useState<LocationState>({ status: 'idle' });
  const watchRef = React.useRef<Location.LocationSubscription | null>(null);

  async function getOnce() {
    setState({ status: 'requesting' });
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setState({ status: 'denied' });
      return;
    }
    const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
    setState({ status: 'ready', coords: loc.coords, timestamp: loc.timestamp });
  }

  async function startWatch() {
    if (watchRef.current) return;
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setState({ status: 'denied' });
      return;
    }
    let updates = 0;
    watchRef.current = await Location.watchPositionAsync(
      { accuracy: Location.Accuracy.High, timeInterval: 1000, distanceInterval: 0 },
      (loc) => {
        updates += 1;
        setState({ status: 'watching', coords: loc.coords, timestamp: loc.timestamp, updates });
      }
    );
  }

  function stopWatch() {
    watchRef.current?.remove();
    watchRef.current = null;
    setState((prev) => {
      if (prev.status === 'watching') {
        return { status: 'ready', coords: prev.coords, timestamp: prev.timestamp };
      }
      return prev;
    });
  }

  useEffect(() => () => { watchRef.current?.remove(); }, []);

  const fix = (state.status === 'ready' || state.status === 'watching') ? state : null;
  const coords = fix?.coords ?? null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.intro}>
        expo-location wraps the platform GPS/network location provider.
        {'\n'}Foreground permission is required before reading coordinates.
      </Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.btn, styles.btnPrimary]}
          onPress={getOnce}
          disabled={state.status === 'requesting'}>
          <Text style={styles.btnText}>
            {state.status === 'requesting' ? 'Getting…' : 'Get Once'}
          </Text>
        </TouchableOpacity>

        {state.status !== 'watching' ? (
          <TouchableOpacity style={[styles.btn, styles.btnGreen]} onPress={startWatch}>
            <Text style={styles.btnText}>Watch Live</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.btn, styles.btnRed]} onPress={stopWatch}>
            <Text style={styles.btnText}>Stop ({state.updates})</Text>
          </TouchableOpacity>
        )}
      </View>

      {state.status === 'denied' && (
        <Text style={styles.error}>Permission denied — enable Location in Settings.</Text>
      )}

      {fix && coords && (
        <View style={styles.card}>
          <Text style={styles.cardHeader}>
            {fix.status === 'watching' ? '● Live' : 'Last Fix'} —{' '}
            {new Date(fix.timestamp).toLocaleTimeString()}
          </Text>
          <CoordRow label="Latitude" value={coords.latitude} unit="°" />
          <CoordRow label="Longitude" value={coords.longitude} unit="°" />
          <CoordRow
            label="Accuracy"
            value={coords.accuracy != null ? `±${coords.accuracy.toFixed(1)}` : 'n/a'}
            unit="m"
          />
          <CoordRow
            label="Altitude"
            value={coords.altitude != null ? coords.altitude.toFixed(1) : 'n/a'}
            unit="m"
          />
          <CoordRow
            label="Speed"
            value={coords.speed != null ? coords.speed.toFixed(2) : 'n/a'}
            unit="m/s"
          />
          <CoordRow
            label="Heading"
            value={coords.heading != null ? coords.heading.toFixed(1) : 'n/a'}
            unit="°"
          />
        </View>
      )}

      <View style={styles.codeBox}>
        <Text style={styles.code}>{`// One-time read
const loc = await Location.getCurrentPositionAsync({
  accuracy: Location.Accuracy.High,
});

// Live updates
const sub = await Location.watchPositionAsync(
  { timeInterval: 1000, distanceInterval: 0 },
  (loc) => console.log(loc.coords),
);
sub.remove(); // cleanup`}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  content: { padding: 16, paddingBottom: 32 },
  intro: { fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 16 },
  buttonRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  btnPrimary: { backgroundColor: '#1565C0' },
  btnGreen: { backgroundColor: '#2E7D32' },
  btnRed: { backgroundColor: '#C62828' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  error: { color: '#C62828', marginBottom: 12, fontSize: 14 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: { fontSize: 13, fontWeight: '700', color: '#555', marginBottom: 8 },
  codeBox: { backgroundColor: '#263238', borderRadius: 8, padding: 12 },
  code: { color: '#80CBC4', fontFamily: 'monospace', fontSize: 12, lineHeight: 18 },
});
