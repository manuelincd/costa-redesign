import { ImageSourcePropType } from 'react-native';
import { create } from 'zustand';

interface Usuario {
  nombre: string;
  nivel: string;
  desde: string;
  codigo: string;
}

interface Leguas {
  cicloActual: number;
  cicloAnterior: number;
  meta: number;
}

interface Transaccion {
  id: number;
  tipo: 'recarga' | 'canje';
  monto: number;
  fecha: string;
  referencia: string;
}

interface Monedero {
  saldo: number;
  transacciones: Transaccion[];
}

interface Cupon {
  id: number;
  titulo: string;
  descripcion: string;
  usos: number;
  vencimiento: string;
  codigo: string;
  proximoAVencer: boolean;
  imagen?: ImageSourcePropType;
}

export interface TransaccionLegua {
  id: number;
  tipo: 'compra' | 'recarga' | 'cupon';
  monto: number;
  leguas: number;
  fecha: string;
  descripcion?: string;
}

export interface Promo {
  id: number;
  imagen?: ImageSourcePropType;
  titulo?: string;
  subtitulo?: string;
}

export interface Tienda {
  id: number;
  nombre: string;
  direccion: string;
  horario: string;
  lat: number;
  lng: number;
}

interface AppState {
  usuario: Usuario;
  leguas: Leguas;
  monedero: Monedero;
  cupones: Cupon[];
  promos: Promo[];
  transaccionesLeguas: TransaccionLegua[];
  tiendas: Tienda[];
}

const useAppStore = create<AppState>(() => ({
  usuario: {
    nombre: "Jorge Gomez",
    nivel: "Compa de la Costa",
    desde: "25 de abril de 2026",
    codigo: "260613030334",
  },
  leguas: {
    cicloActual: 396,
    cicloAnterior: 0,
    meta: 1000,
  },
  monedero: {
    saldo: 200,
    transacciones: [
      {
        id: 1,
        tipo: "recarga",
        monto: 60,
        fecha: "24-05-2026 18:14",
        referencia: "Pago con tarjeta",
      },
      {
        id: 2,
        tipo: "canje",
        monto: 60,
        fecha: "24-05-2026 18:10",
        referencia: "Ref: 20010-1-1-36860",
      },
      {
        id: 3,
        tipo: "canje",
        monto: 850,
        fecha: "20-05-2026 19:14",
        referencia: "Ref: 20010-1-1-36071",
      },
      {
        id: 4,
        tipo: "recarga",
        monto: 34,
        fecha: "20-05-2026 18:55",
        referencia: "Pago con tarjeta",
      },
      {
        id: 5,
        tipo: "recarga",
        monto: 1000,
        fecha: "20-05-2026 16:22",
        referencia: "Ref: 20010-1-7-4046",
      },
    ],
  },
  promos: [{ id: 1 }, { id: 2 }],
  transaccionesLeguas: [
    {
      id: 1,
      tipo: "recarga",
      monto: 1000,
      leguas: 100,
      fecha: "20-05-2026 16:22",
    },
    {
      id: 2,
      tipo: "compra",
      monto: 890,
      leguas: 89,
      fecha: "20-05-2026 19:00",
    },
    {
      id: 3,
      tipo: "recarga",
      monto: 340,
      leguas: 34,
      fecha: "20-05-2026 18:55",
    },
    {
      id: 4,
      tipo: "compra",
      monto: 810,
      leguas: 81,
      fecha: "22-05-2026 14:30",
    },
    {
      id: 5,
      tipo: "compra",
      monto: 260,
      leguas: 26,
      fecha: "23-05-2026 20:15",
    },
    {
      id: 6,
      tipo: "cupon",
      monto: 0,
      leguas: 0,
      fecha: "23-05-2026 21:00",
      descripcion: "Domingo en Coronado · 2x1 en vaso de chela",
    },
    {
      id: 7,
      tipo: "compra",
      monto: 600,
      leguas: 60,
      fecha: "24-05-2026 12:00",
    },
    { id: 8, tipo: "recarga", monto: 60, leguas: 6, fecha: "24-05-2026 18:14" },
  ],
  cupones: [
    {
      id: 1,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 1,
      vencimiento: "24-05-2026",
      codigo: "270824123648",
      proximoAVencer: true,
    },
    {
      id: 2,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 1,
      vencimiento: "24-05-2026",
      codigo: "270824123649",
      proximoAVencer: true,
    },
    {
      id: 3,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 1,
      vencimiento: "24-05-2026",
      codigo: "270824123650",
      proximoAVencer: true,
    },
    {
      id: 4,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 1,
      vencimiento: "24-05-2026",
      codigo: "270824123651",
      proximoAVencer: false,
    },
    {
      id: 5,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 2,
      vencimiento: "30-06-2026",
      codigo: "270824123652",
      proximoAVencer: false,
    },
    {
      id: 6,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 1,
      vencimiento: "30-06-2026",
      codigo: "270824123653",
      proximoAVencer: false,
    },
    {
      id: 7,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 3,
      vencimiento: "15-07-2026",
      codigo: "270824123654",
      proximoAVencer: false,
    },
    {
      id: 8,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 1,
      vencimiento: "15-07-2026",
      codigo: "270824123655",
      proximoAVencer: false,
    },
    {
      id: 9,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 2,
      vencimiento: "31-07-2026",
      codigo: "270824123656",
      proximoAVencer: false,
    },
    {
      id: 10,
      titulo: "12 PACK EN PRECIO ESPECIAL",
      descripcion:
        "¡Compas comenzó el mes del mundial y en la costa ya estamos listos! Caile a nuestras tiendas por 12 PACK EN PRECIO ESPECIAL $510🍺 -Promoción válida hoy 03 de junio -Válido en todas las tiendas de Colima, Manzanillo y Guadalajara -El 12 Pack puede ser mixto o de un estilo -No aplica si es captura de pantalla. QueFluyaLoBueno",
      usos: 1,
      vencimiento: "31-07-2026",
      codigo: "270824123657",
      proximoAVencer: false,
    },
  ],
  tiendas: [
    {
      id: 1,
      nombre: "Colinas del Rey",
      direccion:
        "Lat. Av. Enrique Corona Morfín 488-Local 3, Colinas del Rey, 28979 Cdad. de Villa de Álvarez, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 10:00am–7:00pm",
      lat: 19.28845433825226,
      lng: -103.74656557539555,
    },
    {
      id: 2,
      nombre: "Tercer Anillo",
      direccion: "28979, El Ángel, 28979 Cdad. de Villa de Álvarez, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 11:00am–7:00pm",
      lat: 19.28281740345615,
      lng: -103.7324821353637,
    },
    {
      id: 3,
      nombre: "Santa Fé",
      direccion:
        "Prol. Hidalgo 1041, Real Santa Fe, 28978 Cdad. de Villa de Álvarez, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 11:00am–7:00pm",
      lat: 19.289276459382915,
      lng: -103.72505579756839,
    },
    {
      id: 4,
      nombre: "Pablo Silva",
      direccion:
        "Av Pablo Silva García 175, VILLAS DIAMANTE, 28986 Colima, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 11:00am–7:00pm",
      lat: 19.266540087445552,
      lng: -103.74914635482868,
    },
    {
      id: 5,
      nombre: "San Fernando",
      direccion: "Av. Constitución 555, Las Amarillas, 28030 Colima, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 11:00am–7:00pm",
      lat: 19.252170227345125,
      lng: -103.72061876167392,
    },
    {
      id: 6,
      nombre: "La Paz 1",
      direccion: "Av La Paz 134, Sta Bárbara, 28017 Colima, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 11:00am–7:00pm",
      lat: 19.267408745070814,
      lng: -103.71703085894508,
    },
    {
      id: 7,
      nombre: "La Paz 2",
      direccion: "Av La Paz 51, Sta Bárbara, 28017 Colima, Col.",
      horario: "Lun–Sáb 11:00am–10:00pm · Dom 11:00am–7:00pm",
      lat: 19.26498,
      lng: -103.71357,
    },
    {
      id: 8,
      nombre: "Venustiano Carranza 1",
      direccion:
        "Avenida Venustiano Carranza 2090, Residencial Esmeralda Nte., 28017 Colima, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 11:00am–7:00pm",
      lat: 19.28012418911584,
      lng: -103.71246058057774,
    },
    {
      id: 9,
      nombre: "Venustiano Carranza 2",
      direccion:
        "Avenida Venustiano Carranza 2213, Rincón del Colibrí, Residencial Esmeralda Nte., 28017 Colima, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 11:00am–7:00pm",
      lat: 19.28384887081251,
      lng: -103.7104737395426,
    },
    {
      id: 10,
      nombre: "Ignacio Sandoval",
      direccion: "Calle Ignacio Sandoval 1793-2, Girasoles, 28018 Colima, Col.",
      horario: "Lun–Sáb 11:00am–11:00pm · Dom 11:00am–7:00pm",
      lat: 19.260530436287763,
      lng: -103.70638569512299,
    },
  ],
}));

export default useAppStore;
