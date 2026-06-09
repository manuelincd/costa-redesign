import {
  Dimensions,
  Image,
  ImageSourcePropType,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Barcode from '@/components/Barcode';
import Colors from '@/theme/colors';

interface CuponModalProps {
  visible: boolean;
  onClose: () => void;
  titulo: string;
  descripcion: string;
  usos: number;
  vencimiento: string;
  codigo: string;
  proximoAVencer?: boolean;
  imagen?: ImageSourcePropType;
}


function DescripcionLista({ texto }: { texto: string }) {
  // Separa en intro + items marcados con " -"
  const partes = texto.split(/ -(?=\S)/);
  const intro = partes[0].trim();
  const items = partes.slice(1);

  return (
    <View style={styles.descWrap}>
      {intro ? <Text style={styles.descripcion}>{intro}</Text> : null}
      {items.map((item, i) => (
        <View key={i} style={styles.descItem}>
          <Text style={styles.descBullet}>•</Text>
          <Text style={styles.descItemTexto}>{item.trim()}</Text>
        </View>
      ))}
    </View>
  );
}

export default function CuponModal({
  visible,
  onClose,
  titulo,
  descripcion,
  usos,
  vencimiento,
  codigo,
  proximoAVencer,
  imagen,
}: CuponModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.card} onPress={() => {}}>

          {/* Botón cerrar */}
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <FontAwesome name="times" size={16} color={Colors.tealOscuro} />
          </TouchableOpacity>

          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Header */}
            <View style={styles.header}>
              {imagen ? (
                <Image source={imagen} style={styles.headerImagen} resizeMode="cover" />
              ) : (
                <View style={styles.headerPlaceholder}>
                  <FontAwesome name="ticket" size={28} color={Colors.blanco} />
                </View>
              )}
              <Text style={styles.titulo}>{titulo}</Text>
            </View>

            {/* Separador */}
            <View style={styles.separador} />

            {/* Barcode */}
            <View style={styles.barcodeWrap}>
              <Barcode codigo={codigo} height={72} />
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <View style={styles.usosBadge}>
                <FontAwesome name="check-circle" size={12} color={Colors.teal} />
                <Text style={styles.usosTexto}>
                  {usos} {usos === 1 ? 'uso' : 'usos'} disponible{usos !== 1 ? 's' : ''}
                </Text>
              </View>
              <Text style={[styles.vencimiento, proximoAVencer && styles.vencimientoUrgente]}>
                Vence {vencimiento}
              </Text>
            </View>

            <Text style={styles.instruccion}>
              Muestra este código en caja para canjear tu cupón
            </Text>

            {/* Descripción larga */}
            <View style={styles.separador} />
            <DescripcionLista texto={descripcion} />
          </ScrollView>

        </Pressable>
      </Pressable>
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
    width: '100%',
    maxHeight: SCREEN_HEIGHT * 0.82,
    overflow: 'hidden',
  },
  scrollContent: {
    padding: 20,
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingRight: 24,
    marginBottom: 10,
  },
  headerImagen: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  headerPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: Colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    flex: 1,
    color: Colors.tealOscuro,
    fontSize: 17,
    fontWeight: '700',
  },
  descWrap: {
    marginBottom: 4,
  },
  descripcion: {
    color: '#4a7a78',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 8,
  },
  descItem: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 4,
  },
  descBullet: {
    color: Colors.teal,
    fontSize: 14,
    lineHeight: 22,
  },
  descItemTexto: {
    flex: 1,
    color: '#4a7a78',
    fontSize: 14,
    lineHeight: 22,
  },
  barcodeWrap: {
    backgroundColor: Colors.blanco,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    padding: 16,
    marginVertical: 16,
    alignItems: 'center',
  },
  separador: {
    height: 1,
    backgroundColor: 'rgba(45,100,96,0.12)',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  usosBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(90,173,168,0.12)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  usosTexto: {
    color: Colors.teal,
    fontSize: 11,
    fontWeight: '600',
  },
  vencimiento: {
    color: '#4a7a78',
    fontSize: 11,
  },
  vencimientoUrgente: {
    color: Colors.naranja,
    fontWeight: '700',
  },
  instruccion: {
    color: '#4a7a78',
    fontSize: 12,
    textAlign: 'center',
  },
});
