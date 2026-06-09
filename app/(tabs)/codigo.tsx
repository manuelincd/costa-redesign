import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WaveBackground from '@/components/backgrounds/WaveBackground';
import Barcode from '@/components/Barcode';
import CuponCard from '@/components/CuponCard';
import { CuponImages } from '@/constants/assets';
import useAppStore from '@/store/useAppStore';
import Colors from '@/theme/colors';

export default function CodigoScreen() {
  const { usuario, cupones } = useAppStore();

  return (
    <View style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <WaveBackground source={require('@/assets/images/bg_celeste.png')}>
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.titulo}>Paga y acumula leguas</Text>
              <Text style={styles.subtitulo}>Muestra este código en caja</Text>
            </View>

            {/* Card código de barras */}
            <View style={styles.barcodeCard}>
              <Barcode codigo={usuario.codigo} height={100} />
            </View>

            {/* Separador */}
            <View style={styles.separador} />

            {/* Cupones para canjear */}
            <View style={styles.seccion}>
              <Text style={styles.seccionLabel}>CUPONES PARA CANJEAR</Text>
              <View style={styles.cuponesList}>
                {cupones.map((cupon) => (
                  <CuponCard
                    key={cupon.id}
                    titulo={cupon.titulo}
                    descripcion={cupon.descripcion}
                    usos={cupon.usos}
                    vencimiento={cupon.vencimiento}
                    codigo={cupon.codigo}
                    proximoAVencer={cupon.proximoAVencer}
                    imagen={CuponImages[cupon.id]}
                  />
                ))}
              </View>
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    paddingTop: 24,
  },

  // Header
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  titulo: {
    color: Colors.tealOscuro,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitulo: {
    color: '#4a7a78',
    fontSize: 14,
    textAlign: 'center',
  },

  // Barcode card
  barcodeCard: {
    backgroundColor: Colors.blanco,
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 64,
    alignItems: 'center',
    marginBottom: 8,
  },

  // Separador
  separador: {
    height: 1,
    backgroundColor: 'rgba(45,100,96,0.15)',
    marginVertical: 20,
  },

  // Cupones
  seccion: {
    gap: 12,
  },
  seccionLabel: {
    color: Colors.tealOscuro,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  seccionSub: {
    color: '#4a7a78',
    fontSize: 13,
  },
  cuponesList: {
    gap: 10,
  },
});
