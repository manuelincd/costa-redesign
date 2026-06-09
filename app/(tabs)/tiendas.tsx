import { useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Region } from 'react-native-maps';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import WaveBackground from '@/components/backgrounds/WaveBackground';
import useAppStore, { Tienda } from '@/store/useAppStore';
import Colors from '@/theme/colors';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAP_HEIGHT = SCREEN_HEIGHT * 0.55;

const REGION_INICIAL: Region = {
  latitude: 19.2433,
  longitude: -103.7241,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

function abrirNavegacion(lat: number, lng: number) {
  const url =
    Platform.OS === 'ios'
      ? `maps://app?daddr=${lat},${lng}`
      : `google.navigation:q=${lat},${lng}`;
  Linking.openURL(url);
}

function ModalTienda({
  tienda,
  onClose,
}: {
  tienda: Tienda | null;
  onClose: () => void;
}) {
  return (
    <Modal
      visible={!!tienda}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={modalStyles.overlay}>
        <Pressable style={StyleSheet.absoluteFillObject} onPress={onClose} />
        {tienda && (
          <View style={modalStyles.card}>
            {/* Cerrar */}
            <TouchableOpacity style={modalStyles.closeBtn} onPress={onClose}>
              <FontAwesome name="times" size={16} color={Colors.tealOscuro} />
            </TouchableOpacity>

            {/* Nombre */}
            <Text style={modalStyles.nombre}>{tienda.nombre}</Text>

            <View style={modalStyles.separador} />

            {/* Dirección */}
            <View style={modalStyles.fila}>
              <Text style={modalStyles.filaIcono}>📍</Text>
              <Text style={modalStyles.filaTexto}>{tienda.direccion}</Text>
            </View>

            {/* Horario */}
            <View style={modalStyles.fila}>
              <Text style={modalStyles.filaIcono}>🕐</Text>
              <Text style={modalStyles.filaTexto}>{tienda.horario}</Text>
            </View>

            <View style={modalStyles.separador} />

            {/* Botón navegar */}
            <TouchableOpacity
              style={modalStyles.btnNavegar}
              onPress={() => abrirNavegacion(tienda.lat, tienda.lng)}
            >
              <FontAwesome name="location-arrow" size={16} color={Colors.blanco} />
              <Text style={modalStyles.btnNavegarTexto}>Cómo llegar</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
}

export default function TiendasScreen() {
  const { tiendas } = useAppStore();
  const mapRef = useRef<MapView>(null);
  const [tiendaSeleccionada, setTiendaSeleccionada] = useState<Tienda | null>(null);

  function seleccionarTienda(tienda: Tienda) {
    mapRef.current?.animateToRegion(
      {
        latitude: tienda.lat,
        longitude: tienda.lng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      },
      600
    );
    setTiendaSeleccionada(tienda);
  }

  return (
    <View style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <MapView
            ref={mapRef}
            style={styles.mapa}
            initialRegion={REGION_INICIAL}
          >
            {tiendas.map((t) => (
              <Marker
                key={t.id}
                coordinate={{ latitude: t.lat, longitude: t.lng }}
                onPress={() => seleccionarTienda(t)}
              >
                <Image
                  source={require('@/assets/images/pin_costa.png')}
                  style={styles.pin}
                  resizeMode="contain"
                />
              </Marker>
            ))}
          </MapView>

      <ModalTienda
        tienda={tiendaSeleccionada}
        onClose={() => setTiendaSeleccionada(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },

  topbar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  topbarTitulo: {
    color: Colors.tealOscuro,
    fontSize: 22,
    fontWeight: '700',
  },

  mapa: {
    flex: 1,
  },
  pin: {
    width: 36,
    height: 36,
  },

  lista: {
    flex: 1,
  },
  listaContent: {
    padding: 16,
    gap: 8,
  },
  tiendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 12,
    padding: 12,
    gap: 10,
  },
  tiendaPinWrap: {
    width: 32,
    height: 32,
  },
  tiendaPin: {
    width: 32,
    height: 32,
  },
  tiendaInfo: {
    flex: 1,
  },
  tiendaNombre: {
    color: Colors.tealOscuro,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  tiendaDireccion: {
    color: '#4a7a78',
    fontSize: 12,
  },
});

const modalStyles = StyleSheet.create({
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
  nombre: {
    color: '#1a3a38',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    paddingRight: 32,
  },
  separador: {
    height: 1,
    backgroundColor: 'rgba(45,100,96,0.12)',
    marginVertical: 14,
  },
  fila: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  filaIcono: {
    fontSize: 16,
  },
  filaTexto: {
    flex: 1,
    color: '#4a7a78',
    fontSize: 14,
    lineHeight: 20,
  },
  btnNavegar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.azulCodigo,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 4,
  },
  btnNavegarTexto: {
    color: Colors.blanco,
    fontSize: 15,
    fontWeight: '700',
  },
});
