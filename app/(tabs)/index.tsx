import { useState } from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import WaveBackground from '@/components/backgrounds/WaveBackground';
import CuponCard from '@/components/CuponCard';
import LeguasModal from '@/components/LeguasModal';
import { CuponImages, PromoImages } from '@/constants/assets';
import useAppStore from '@/store/useAppStore';
import Colors from '@/theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_WIDTH = SCREEN_WIDTH - 32;
const CAROUSEL_HEIGHT = Math.round(CAROUSEL_WIDTH / 2);

export default function HomeScreen() {
  const router = useRouter();
  const { usuario, leguas, monedero, cupones, promos, transaccionesLeguas } = useAppStore();
  const [promoIndex, setPromoIndex] = useState(0);
  const [leguasModal, setLeguasModal] = useState(false);
  const progreso = Math.min(leguas.cicloActual / leguas.meta, 1);
  const leguasRestantes = leguas.meta - leguas.cicloActual;

  return (
    <View style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <WaveBackground source={require('@/assets/images/bg_celeste.png')}>
        <SafeAreaView style={styles.safeArea} edges={['top']}>

          {/* Topbar */}
          <View style={styles.topbar}>
            <Image
              source={require('@/assets/images/logo-costa.png')}
              style={styles.topbarLogo}
              resizeMode="contain"
            />
            <TouchableOpacity style={styles.topbarBtn}>
              <FontAwesome name="bell" size={22} color={Colors.tealOscuro} />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Hero */}
            <View style={styles.hero}>
              <View style={styles.heroChip}>
                <Text style={styles.heroNombre}>{usuario.nombre}</Text>
              </View>
              <Text style={styles.heroNivel}>{usuario.nivel}</Text>
              <Text style={styles.heroDesde}>Desde {usuario.desde}</Text>
            </View>

            {/* Leguas + Monedero en 2 columnas */}
            <View style={styles.dosColumnas}>

              <View style={styles.cardCol}>
                <View style={styles.seccionHeader}>
                  <Text style={styles.seccionLabel}>LEGUAS</Text>
                  <Text style={styles.seccionSubLabel}>Ciclo actual</Text>
                </View>
                <View style={styles.leguasValorRow}>
                  <FontAwesome name="beer" size={20} color={Colors.naranja} />
                  <Text style={styles.chipNaranjaTexto}>{leguas.cicloActual}</Text>
                </View>
                <View style={styles.barraFondo}>
                  <View style={[styles.barraFill, { width: `${progreso * 100}%` }]} />
                </View>
                <Text style={styles.leguasRestantes}>
                  {leguasRestantes} para la meta
                </Text>
                <TouchableOpacity style={styles.btnHistorial} onPress={() => setLeguasModal(true)}>
                  <Text style={styles.btnHistorialTexto}>Ver historial</Text>
                  <FontAwesome name="chevron-right" size={10} color={Colors.tealOscuro} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.cardCol}
                onPress={() => router.navigate('/(tabs)/monedero')}
                activeOpacity={0.85}
              >
                <View style={styles.seccionHeader}>
                  <Text style={styles.seccionLabel}>MONEDERO</Text>
                </View>
                <Text style={styles.chipTealTexto}>${monedero.saldo.toFixed(2)}</Text>
                <Text style={styles.chipTealSub}>MXN</Text>
                <View style={styles.btnHistorial}>
                  <Text style={styles.btnHistorialTexto}>Historial y recargas</Text>
                  <FontAwesome name="chevron-right" size={10} color={Colors.tealOscuro} />
                </View>
              </TouchableOpacity>

            </View>

            <View style={styles.separador} />

            {/* Sección Cupones */}
            <View style={styles.seccion}>
              <View style={styles.seccionHeader}>
                <View style={styles.seccionLabelRow}>
                  <Text style={styles.seccionLabel}>CUPONES DISPONIBLES</Text>
                  <View style={styles.cuponBadge}>
                    <Text style={styles.cuponBadgeTexto}>{cupones.length}</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => router.navigate('/(tabs)/codigo')}>
                  <Text style={styles.verTodos}>Ver todos</Text>
                </TouchableOpacity>
              </View>
              {cupones.slice(0, 1).map((cupon) => (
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

            <View style={styles.separador} />

            {/* Carrusel Promos */}
            <View style={styles.carruselCard}>
              <Carousel
                width={CAROUSEL_WIDTH}
                height={CAROUSEL_HEIGHT}
                data={promos}
                loop
                autoPlay
                autoPlayInterval={3500}
                onSnapToItem={setPromoIndex}
                renderItem={({ item }) => {
                  const img = PromoImages[item.id];
                  return img ? (
                    <ImageBackground
                      source={img}
                      style={[styles.promoItem, { width: CAROUSEL_WIDTH, height: CAROUSEL_HEIGHT }]}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={[styles.promoItem, styles.promoPlaceholder, { width: CAROUSEL_WIDTH, height: CAROUSEL_HEIGHT }]} />
                  );
                }}
              />
              <View style={styles.dots}>
                {promos.map((_, i) => (
                  <View key={i} style={[styles.dot, i === promoIndex && styles.dotActivo]} />
                ))}
              </View>
            </View>

          </ScrollView>
        </SafeAreaView>
      </WaveBackground>

      <LeguasModal
        visible={leguasModal}
        onClose={() => setLeguasModal(false)}
        cicloActual={leguas.cicloActual}
        cicloAnterior={leguas.cicloAnterior}
        meta={leguas.meta}
        transacciones={transaccionesLeguas}
      />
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

  // Topbar
  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  topbarLogo: {
    width: 40,
    height: 40,
  },
  topbarBtn: {
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -4,
    backgroundColor: Colors.naranja,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: Colors.blanco,
    fontSize: 10,
    fontWeight: '700',
  },

  // Scroll
  scrollContent: {
    paddingBottom: 100,
  },

  // Hero
  hero: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: 'center',
  },
  heroSub: {
    color: Colors.tealOscuro,
    fontSize: 14,
    marginBottom: 4,
  },
  heroChip: {
    backgroundColor: Colors.tealOscuro,
    borderRadius: 25,
    paddingHorizontal: 40,
    paddingVertical: 10,
    marginBottom: 10,
  },
  heroNombre: {
    color: Colors.blanco,
    fontSize: 24,
    fontWeight: '700',
  },
  heroNivel: {
    color: Colors.tealOscuro,
    fontSize: 15,
    marginBottom: 6,
  },
  heroDesde: {
    color: Colors.naranja,
    fontSize: 13,
    fontWeight: '500',
  },

  // 2 columnas
  dosColumnas: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 8,
    gap: 8,
  },
  cardCol: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.50)',
    borderRadius: 18,
    padding: 12,
  },

  // Contenedor sección
  seccion: {
    backgroundColor: 'rgba(255,255,255,0.50)',
    borderRadius: 18,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  seccionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seccionLabel: {
    color: Colors.tealOscuro,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  seccionSubLabel: {
    color: Colors.tealOscuro,
    fontSize: 12,
  },

  // Separador
  separador: {
    height: 1,
    backgroundColor: 'rgba(45,100,96,0.20)',
    marginHorizontal: 16,
    marginBottom: 8,
  },

  // Leguas
  leguasValorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  chipNaranjaTexto: {
    color: Colors.naranja,
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 34,
  },
  barraFondo: {
    height: 8,
    backgroundColor: 'rgba(45,100,96,0.20)',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 6,
  },
  barraFill: {
    height: '100%',
    backgroundColor: Colors.naranja,
    borderRadius: 20,
  },
  leguasRestantes: {
    color: Colors.tealOscuro,
    fontSize: 10,
    marginBottom: 8,
  },
  btnHistorial: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto' as any,
    backgroundColor: 'rgba(255,255,255,0.40)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  btnHistorialTexto: {
    color: Colors.tealOscuro,
    fontSize: 12,
    fontWeight: '600',
  },

  // Monedero
  chipTealTexto: {
    color: Colors.tealOscuro,
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 2,
  },
  chipTealSub: {
    color: Colors.tealOscuro,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 10,
  },
  btnRecargar: {
    backgroundColor: Colors.amarillo,
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 9,
    alignItems: 'center',
  },
  btnRecargarTexto: {
    color: '#5a4a00',
    fontSize: 14,
    fontWeight: '700',
  },

  // Cupones
  seccionLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cuponBadge: {
    backgroundColor: Colors.naranja,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  cuponBadgeTexto: {
    color: Colors.blanco,
    fontSize: 11,
    fontWeight: '700',
  },
  verTodos: {
    color: Colors.naranja,
    fontSize: 13,
    fontWeight: '600',
  },

  // Carrusel
  carruselCard: {
    backgroundColor: 'rgba(255,255,255,0.50)',
    borderRadius: 14,
    paddingBottom: 6,
    marginHorizontal: 16,
    marginBottom: 8,
    overflow: 'hidden',
  },
  promoItem: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  promoPlaceholder: {
    backgroundColor: Colors.teal,
  },
  promoOverlay: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  promoTitulo: {
    color: Colors.blanco,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  promoSub: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(45,100,96,0.30)',
  },
  dotActivo: {
    backgroundColor: Colors.tealOscuro,
    width: 16,
    borderRadius: 3,
  },
});
