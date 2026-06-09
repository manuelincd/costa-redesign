import { StyleSheet, Text, View } from 'react-native';

interface BarcodeProps {
  codigo: string;
  height?: number;
}

export default function Barcode({ codigo, height = 80 }: BarcodeProps) {
  const bars: { width: number; dark: boolean }[] = [];
  for (let i = 0; i < 56; i++) {
    const v = (codigo.charCodeAt(i % codigo.length) * (i + 7)) % 5;
    bars.push({ width: v + 1, dark: i % 2 === 0 });
  }
  return (
    <View style={styles.wrap}>
      <View style={[styles.bars, { height }]}>
        {bars.map((bar, i) => (
          <View
            key={i}
            style={[styles.bar, { width: bar.width, backgroundColor: bar.dark ? '#111' : '#fff' }]}
          />
        ))}
      </View>
      <Text style={styles.numero}>{codigo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginBottom: 8,
  },
  bar: {
    alignSelf: 'stretch',
  },
  numero: {
    fontSize: 13,
    color: '#555',
    letterSpacing: 2,
  },
});
