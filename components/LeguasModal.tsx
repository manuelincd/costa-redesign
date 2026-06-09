import {
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Colors from '@/theme/colors';
import { TransaccionLegua } from '@/store/useAppStore';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface LeguasModalProps {
  visible: boolean;
  onClose: () => void;
  cicloActual: number;
  cicloAnterior: number;
  meta: number;
  transacciones: TransaccionLegua[];
}

const TX_CONFIG = {
  compra:  { icon: 'shopping-bag' as const, color: Colors.naranja,   bg: 'rgba(232,133,90,0.12)'  },
  recarga: { icon: 'refresh'      as const, color: Colors.teal,      bg: 'rgba(90,173,168,0.12)'  },
  cupon:   { icon: 'ticket'       as const, color: Colors.azulCodigo, bg: 'rgba(75,159,214,0.12)' },
};

function mensaje(tx: TransaccionLegua): string {
  if (tx.tipo === 'cupon') return `Cupón utilizado: ${tx.descripcion ?? ''}`;
  const accion = tx.tipo === 'compra' ? 'Compra' : 'Recarga';
  return `${accion} realizada, ¡obtuviste ${tx.leguas} leguas!`;
}

export default function LeguasModal({
  visible,
  onClose,
  cicloActual,
  cicloAnterior,
  meta,
  transacciones,
}: LeguasModalProps) {
  const progreso = Math.min(cicloActual / meta, 1);
  const restantes = meta - cicloActual;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFillObject} onPress={onClose} />
        <View style={styles.card}>

          {/* Botón cerrar */}
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <FontAwesome name="times" size={16} color={Colors.tealOscuro} />
          </TouchableOpacity>

          {/* Título */}
          <Text style={styles.titulo}>Mis Leguas</Text>
          <Text style={styles.subtitulo}>Ciclo actual</Text>

          {/* Progreso */}
          <View style={styles.progresoCard}>
            <View style={styles.progresoHeader}>
              <View style={styles.valorRow}>
                <FontAwesome name="beer" size={22} color={Colors.naranja} />
                <Text style={styles.valorTexto}>{cicloActual}</Text>
              </View>
              <Text style={styles.metaTexto}>Meta: {meta}</Text>
            </View>
            <View style={styles.barraFondo}>
              <View style={[styles.barraFill, { width: `${progreso * 100}%` }]} />
            </View>
            <Text style={styles.restantesTexto}>
              {restantes > 0
                ? `${restantes} leguas para tu siguiente beneficio`
                : '¡Meta alcanzada!'}
            </Text>
            {cicloAnterior > 0 && (
              <Text style={styles.anteriorTexto}>
                Ciclo anterior: {cicloAnterior} leguas
              </Text>
            )}
          </View>

          <View style={styles.separador} />

          {/* Historial */}
          <Text style={styles.historialLabel}>HISTORIAL</Text>
          <ScrollView
            style={styles.lista}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled
          >
            {transacciones.map((tx) => {
              const cfg = TX_CONFIG[tx.tipo];
              return (
                <View key={tx.id} style={styles.txRow}>
                  <View style={[styles.txIcono, { backgroundColor: cfg.bg }]}>
                    <FontAwesome name={cfg.icon} size={14} color={cfg.color} />
                  </View>
                  <View style={styles.txInfo}>
                    <Text style={styles.txMensaje}>{mensaje(tx)}</Text>
                    <Text style={styles.txFecha}>{tx.fecha}</Text>
                  </View>
                  {tx.leguas > 0 && (
                    <Text style={[styles.txLeguas, { color: cfg.color }]}>
                      +{tx.leguas}
                    </Text>
                  )}
                </View>
              );
            })}
          </ScrollView>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.50)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: '#f4f8f8',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    maxHeight: SCREEN_HEIGHT * 0.80,
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  titulo: {
    color: Colors.tealOscuro,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
    paddingRight: 30,
  },
  subtitulo: {
    color: '#4a7a78',
    fontSize: 13,
    marginBottom: 16,
  },

  // Progreso
  progresoCard: {
    backgroundColor: 'rgba(255,255,255,0.80)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  progresoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  valorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  valorTexto: {
    color: Colors.naranja,
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 38,
  },
  metaTexto: {
    color: '#4a7a78',
    fontSize: 13,
  },
  barraFondo: {
    height: 10,
    backgroundColor: 'rgba(45,100,96,0.15)',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 8,
  },
  barraFill: {
    height: '100%',
    backgroundColor: Colors.naranja,
    borderRadius: 20,
  },
  restantesTexto: {
    color: Colors.tealOscuro,
    fontSize: 13,
    fontWeight: '500',
  },
  anteriorTexto: {
    color: '#4a7a78',
    fontSize: 12,
    marginTop: 4,
  },

  separador: {
    height: 1,
    backgroundColor: 'rgba(45,100,96,0.12)',
    marginBottom: 12,
  },
  historialLabel: {
    color: Colors.tealOscuro,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
  },

  // Lista
  lista: {
    maxHeight: SCREEN_HEIGHT * 0.30,
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(45,100,96,0.08)',
  },
  txIcono: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txInfo: {
    flex: 1,
  },
  txMensaje: {
    color: Colors.tealOscuro,
    fontSize: 13,
    fontWeight: '500',
  },
  txFecha: {
    color: '#4a7a78',
    fontSize: 11,
    marginTop: 1,
  },
  txLeguas: {
    fontSize: 15,
    fontWeight: '700',
  },
});
