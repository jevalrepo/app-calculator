import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type TipoBoton = 'numero' | 'operador' | 'funcion' | 'igual';

interface BotonProps {
  texto: string;
  onPress: () => void;
  tipo?: TipoBoton;
  size: number;
  wide?: boolean;
  gap?: number;
}

const COLORES_FONDO: Record<TipoBoton, string> = {
  numero:   '#333333',
  operador: '#ff9f0a',
  igual:    '#ff9f0a',
  funcion:  '#a5a5a5',
};

const COLORES_TEXTO: Record<TipoBoton, string> = {
  numero:   '#ffffff',
  operador: '#ffffff',
  igual:    '#ffffff',
  funcion:  '#000000',
};

export default function Boton({
  texto,
  onPress,
  tipo = 'numero',
  size,
  wide = false,
  gap = 12,
}: BotonProps) {
  const ancho = wide ? size * 2 + gap : size;
  const colorFondo = COLORES_FONDO[tipo];
  const colorTexto = COLORES_TEXTO[tipo];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.boton,
        {
          width: ancho,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colorFondo,
          paddingLeft: wide ? size * 0.35 : 0,
          justifyContent: wide ? 'flex-start' : 'center',
          alignItems: wide ? 'flex-start' : 'center',
        },
      ]}
    >
      <Text
        style={[
          styles.texto,
          {
            color: colorTexto,
            fontSize: size * 0.38,
            paddingTop: wide ? (size - size * 0.38) / 2 - 2 : 0,
          },
        ]}
      >
        {texto}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontWeight: '300',
  },
});
