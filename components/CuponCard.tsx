import { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Colors from '@/theme/colors';
import CuponModal from '@/components/CuponModal';

interface CuponCardProps {
  titulo: string;
  descripcion: string;
  usos: number;
  vencimiento: string;
  codigo: string;
  proximoAVencer?: boolean;
  imagen?: ImageSourcePropType;
}

export default function CuponCard(props: CuponCardProps) {
  const [visible, setVisible] = useState(false);
  const { titulo, descripcion, usos, vencimiento, codigo, proximoAVencer, imagen } = props;

  return (
    <>
      <TouchableOpacity onPress={() => setVisible(true)} activeOpacity={0.85}>
        <View style={styles.card}>
          <View style={styles.imagenWrap}>
            {imagen ? (
              <Image source={imagen} style={styles.imagen} resizeMode="cover" />
            ) : (
              <View style={styles.placeholder}>
                <FontAwesome name="ticket" size={26} color={Colors.blanco} />
              </View>
            )}
          </View>

          <View style={styles.contenido}>
            <Text style={styles.titulo} numberOfLines={2}>{titulo}</Text>
            <Text style={styles.descripcion} numberOfLines={2}>{descripcion}</Text>
            <View style={styles.footer}>
              <View style={styles.usosBadge}>
                <FontAwesome name="check-circle" size={11} color={Colors.teal} />
                <Text style={styles.usosTexto}>
                  {usos} {usos === 1 ? 'uso' : 'usos'} disponible{usos !== 1 ? 's' : ''}
                </Text>
              </View>
              <Text style={[styles.vencimiento, proximoAVencer && styles.vencimientoUrgente]}>
                Vence {vencimiento}
              </Text>
            </View>
          </View>

          <View style={styles.chevron}>
            <FontAwesome name="chevron-right" size={12} color="#ccc" />
          </View>
        </View>
      </TouchableOpacity>

      <CuponModal
        visible={visible}
        onClose={() => setVisible(false)}
        titulo={titulo}
        descripcion={descripcion}
        usos={usos}
        vencimiento={vencimiento}
        codigo={codigo}
        proximoAVencer={proximoAVencer}
        imagen={imagen}
      />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.blanco,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  imagenWrap: {
    width: 85,
    height: 85,
    borderRadius: 10,
    overflow: 'hidden',
    marginLeft: 10,
    alignSelf: 'center',
  },
  imagen: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    backgroundColor: Colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contenido: {
    flex: 1,
    padding: 12,
    gap: 4,
  },
  titulo: {
    color: '#1a3a38',
    fontSize: 14,
    fontWeight: '700',
  },
  descripcion: {
    color: '#4a7a78',
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  chevron: {
    paddingRight: 12,
  },
  usosBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(90,173,168,0.12)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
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
});
