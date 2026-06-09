import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs, usePathname } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Colors from '@/theme/colors';

function CodigoTabButton({ onPress }: { onPress?: () => void }) {
  const pathname = usePathname();
  const activo = pathname === '/codigo';
  return (
    <View style={styles.codigoWrapper} pointerEvents="box-none">
      <Pressable onPress={onPress} style={styles.codigoInner}>
        <View style={styles.codigoButton}>
          <FontAwesome name="barcode" size={24} color={activo ? Colors.amarillo : Colors.blanco} />
        </View>
        <Text style={[styles.codigoLabel, activo && styles.codigoLabelActivo]}>Código</Text>
      </Pressable>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.amarillo,
        tabBarInactiveTintColor: 'rgba(255,255,255,0.35)',
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="monedero"
        options={{
          title: 'Monedero',
          tabBarIcon: ({ color }) => (
            <FontAwesome name="credit-card" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="codigo"
        options={{
          title: '',
          tabBarButton: (props) => (
            <CodigoTabButton onPress={props.onPress ?? undefined} />
          ),
        }}
      />
      <Tabs.Screen
        name="tiendas"
        options={{
          title: 'Tiendas',
          tabBarIcon: ({ color }) => (
            <FontAwesome name="map-marker" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => (
            <FontAwesome name="user" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.tealNavbar,
    borderTopWidth: 0,
    height: Platform.OS === "ios" ? 85 : 68,
    paddingBottom: Platform.OS === "ios" ? 24 : 10,
    paddingTop: 8,
    elevation: 0,
    overflow: "visible",
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "500",
  },
  codigoWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  codigoInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  codigoButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.azulCodigo,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.tealNavbar,
    transform: [{ translateY: -10 }],
  },
  codigoLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.35)',
    marginTop: -8,
  },
  codigoLabelActivo: {
    color: Colors.amarillo,
  },
});
