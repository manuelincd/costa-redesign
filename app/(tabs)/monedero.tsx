import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import WaveBackground from '@/components/backgrounds/WaveBackground';
import useAppStore from '@/store/useAppStore';
import Colors from '@/theme/colors';

type TipoTx = 'recarga' | 'canje';

const TX_CONFIG: Record<TipoTx, { color: string; iconBg: string; signo: string }> = {
  recarga: { color: '#a07800', iconBg: 'rgba(240,220,90,0.30)', signo: '+' },
  canje:   { color: '#2a6fa8', iconBg: 'rgba(75,159,214,0.22)', signo: '-' },
};

export default function MonederoScreen() {
  const { monedero } = useAppStore();

  return (
    <View style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <WaveBackground source={require('@/assets/images/bg_teal.png')}>
        <SafeAreaView style={styles.safeArea} edges={['top']}>

          {/* Topbar */}
          <View style={styles.topbar}>
            <Text style={styles.topbarTitulo}>Monedero</Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Card saldo */}
            <View style={styles.saldoCard}>
              <Text style={styles.saldoLabel}>Saldo disponible</Text>
              <Text style={styles.saldoMonto}>${monedero.saldo.toFixed(2)}</Text>
              <Text style={styles.saldoMoneda}>MXN</Text>

              <TouchableOpacity style={styles.btnRecargar}>
                <FontAwesome name="credit-card" size={14} color={Colors.tealOscuro} />
                <Text style={styles.btnRecargarTexto}>Recargar saldo</Text>
              </TouchableOpacity>
              <Text style={styles.stripeTexto}>Pago seguro · Procesado por Stripe</Text>
            </View>

            {/* Leyenda */}
            <View style={styles.leyenda}>
              <View style={styles.leyendaItem}>
                <View style={[styles.leyendaDot, { backgroundColor: Colors.amarillo }]} />
                <Text style={styles.leyendaTexto}>Recarga</Text>
              </View>
              <View style={styles.leyendaItem}>
                <View style={[styles.leyendaDot, { backgroundColor: Colors.azulCodigo }]} />
                <Text style={styles.leyendaTexto}>Canje</Text>
              </View>
            </View>

            {/* Lista transacciones */}
            <View style={styles.txLista}>
              {monedero.transacciones.map((tx) => {
                const cfg = TX_CONFIG[tx.tipo];
                return (
                  <View key={tx.id} style={styles.txCard}>
                    <View style={[styles.txIcono, { backgroundColor: cfg.iconBg, borderColor: cfg.color }]}>
                      <Text style={[styles.txSigno, { color: cfg.color }]}>{cfg.signo}</Text>
                    </View>
                    <View style={styles.txInfo}>
                      <Text style={styles.txReferencia}>{tx.referencia}</Text>
                      <Text style={styles.txFecha}>{tx.fecha}</Text>
                    </View>
                    <Text style={[styles.txMonto, { color: cfg.color }]}>
                      {cfg.signo}${tx.monto.toFixed(2)}
                    </Text>
                  </View>
                );
              })}
            </View>

          </ScrollView>
        </SafeAreaView>
      </WaveBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },

  topbar: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  topbarTitulo: {
    color: Colors.blanco,
    fontSize: 22,
    fontWeight: '700',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },

  // Saldo
  saldoCard: {
    backgroundColor: Colors.amarillo,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  saldoLabel: {
    color: '#5a4a00',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
  },
  saldoMonto: {
    color: Colors.tealOscuro,
    fontSize: 48,
    fontWeight: '800',
    lineHeight: 52,
  },
  saldoMoneda: {
    color: Colors.tealOscuro,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 20,
    opacity: 0.7,
  },
  btnRecargar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.blanco,
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginBottom: 10,
  },
  btnRecargarTexto: {
    color: Colors.tealOscuro,
    fontSize: 15,
    fontWeight: '700',
  },
  stripeTexto: {
    color: '#5a4a00',
    fontSize: 11,
    opacity: 0.8,
  },

  // Leyenda
  leyenda: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  leyendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  leyendaDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  leyendaTexto: {
    color: Colors.blanco,
    fontSize: 13,
    fontWeight: '500',
  },

  // Transacciones
  txLista: {
    gap: 8,
  },
  txCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 14,
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  txIcono: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txSigno: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
  txInfo: {
    flex: 1,
  },
  txReferencia: {
    color: Colors.tealOscuro,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  txFecha: {
    color: '#4a7a78',
    fontSize: 11,
  },
  txMonto: {
    fontSize: 15,
    fontWeight: '700',
  },
});
