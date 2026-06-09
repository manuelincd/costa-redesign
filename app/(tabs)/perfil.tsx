import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import WaveBackground from '@/components/backgrounds/WaveBackground';
import useAppStore from '@/store/useAppStore';
import Colors from '@/theme/colors';

function iniciales(nombre: string): string {
  return nombre
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

interface OpcionProps {
  icono: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  onPress?: () => void;
  peligro?: boolean;
}

function Opcion({ icono, label, onPress, peligro }: OpcionProps) {
  return (
    <TouchableOpacity style={styles.opcion} onPress={onPress} activeOpacity={0.75}>
      <View style={[styles.opcionIcono, peligro && styles.opcionIconoPeligro]}>
        <FontAwesome name={icono} size={16} color={peligro ? '#e53935' : Colors.tealOscuro} />
      </View>
      <Text style={[styles.opcionLabel, peligro && styles.opcionLabelPeligro]}>{label}</Text>
      {!peligro && (
        <FontAwesome name="chevron-right" size={12} color="rgba(45,100,96,0.35)" />
      )}
    </TouchableOpacity>
  );
}

export default function PerfilScreen() {
  const { usuario } = useAppStore();

  function handleCerrarSesion() {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro que deseas cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Cerrar sesión', style: 'destructive', onPress: () => {} },
      ]
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <WaveBackground source={require('@/assets/images/bg_teal.png')}>
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Avatar y datos */}
            <View style={styles.heroSection}>
              <View style={styles.avatar}>
                <Text style={styles.avatarTexto}>{iniciales(usuario.nombre)}</Text>
              </View>
              <Text style={styles.nombre}>{usuario.nombre}</Text>
              <View style={styles.nivelBadge}>
                <Text style={styles.nivelTexto}>{usuario.nivel}</Text>
              </View>
              <Text style={styles.desde}>Miembro desde {usuario.desde}</Text>
            </View>

            {/* Opciones */}
            <View style={styles.seccion}>
              <Text style={styles.seccionLabel}>CUENTA</Text>
              <View style={styles.opcionesCard}>
                <Opcion icono="user" label="Editar perfil" />
                <View style={styles.opcionDivider} />
                <Opcion icono="map-marker" label="Tiendas" />
                <View style={styles.opcionDivider} />
                <Opcion icono="file-text" label="Términos y condiciones" />
              </View>
            </View>

            {/* Cerrar sesión */}
            <View style={styles.seccion}>
              <View style={styles.opcionesCard}>
                <Opcion
                  icono="sign-out"
                  label="Cerrar sesión"
                  peligro
                  onPress={handleCerrarSesion}
                />
              </View>
            </View>

          </ScrollView>
        </SafeAreaView>
      </WaveBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    paddingTop: 20,
  },

  // Hero
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.amarillo,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarTexto: {
    color: Colors.tealOscuro,
    fontSize: 32,
    fontWeight: '800',
  },
  nombre: {
    color: Colors.blanco,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  nivelBadge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 5,
    marginBottom: 8,
  },
  nivelTexto: {
    color: Colors.blanco,
    fontSize: 13,
    fontWeight: '600',
  },
  desde: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 12,
  },

  // Secciones
  seccion: {
    marginBottom: 12,
  },
  seccionLabel: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  opcionesCard: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  opcionIcono: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(45,100,96,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  opcionIconoPeligro: {
    backgroundColor: 'rgba(229,57,53,0.10)',
  },
  opcionLabel: {
    flex: 1,
    color: Colors.tealOscuro,
    fontSize: 15,
    fontWeight: '500',
  },
  opcionLabelPeligro: {
    color: '#e53935',
  },
  opcionDivider: {
    height: 1,
    backgroundColor: 'rgba(45,100,96,0.08)',
    marginLeft: 62,
  },
});
