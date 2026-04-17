import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Dimensions, Platform, StyleSheet, Text, View } from 'react-native';
import Boton from './components/Boton';

const { width } = Dimensions.get('window');
const GAP = 12;
const PADDING = 16;
const BUTTON_SIZE = Math.floor((Math.min(width, 430) - PADDING * 2 - GAP * 3) / 4);

type Operador = '+' | '-' | '×' | '÷';

const calcular = (a: number, op: Operador, b: number): number => {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '×': return a * b;
    case '÷': return b !== 0 ? a / b : NaN;
  }
};

const formatearResultado = (n: number): string => {
  if (isNaN(n) || !isFinite(n)) return 'Error';
  const str = parseFloat(n.toPrecision(9)).toString();
  return str.length > 9 ? parseFloat(n.toFixed(4)).toString() : str;
};

export default function App() {
  const [display, setDisplay] = useState('0');
  const [primerOperando, setPrimerOperando] = useState<number | null>(null);
  const [operador, setOperador] = useState<Operador | null>(null);
  const [esperandoSegundo, setEsperandoSegundo] = useState(false);

  const presionarNumero = (num: string) => {
    if (esperandoSegundo) {
      setDisplay(num === '.' ? '0.' : num);
      setEsperandoSegundo(false);
      return;
    }
    if (num === '.' && display.includes('.')) return;
    if (display.length >= 9 && num !== '.') return;
    if (display === '0' && num !== '.') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const presionarOperador = (op: Operador) => {
    const valorActual = parseFloat(display);
    if (primerOperando !== null && !esperandoSegundo) {
      const resultado = calcular(primerOperando, operador!, valorActual);
      const displayResultado = formatearResultado(resultado);
      setDisplay(displayResultado);
      setPrimerOperando(parseFloat(displayResultado));
    } else {
      setPrimerOperando(valorActual);
    }
    setOperador(op);
    setEsperandoSegundo(true);
  };

  const presionarIgual = () => {
    if (primerOperando === null || operador === null) return;
    const valorActual = parseFloat(display);
    const resultado = calcular(primerOperando, operador, valorActual);
    setDisplay(formatearResultado(resultado));
    setPrimerOperando(null);
    setOperador(null);
    setEsperandoSegundo(true);
  };

  const presionarAC = () => {
    setDisplay('0');
    setPrimerOperando(null);
    setOperador(null);
    setEsperandoSegundo(false);
  };

  const presionarSigno = () => {
    const valor = parseFloat(display);
    if (valor === 0) return;
    setDisplay(formatearResultado(-valor));
  };

  const presionarPorcentaje = () => {
    const valor = parseFloat(display);
    setDisplay(formatearResultado(valor / 100));
  };

  const displayFontSize = display.length <= 6 ? 80 : display.length <= 9 ? 60 : 44;

  return (
    <View style={styles.contenedor}>
      <StatusBar style="light" />

      {/* Display */}
      <View style={styles.displayContenedor}>
        <Text
          style={[styles.displayTexto, { fontSize: displayFontSize }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {display}
        </Text>
      </View>

      {/* Botones */}
      <View style={styles.botonesContenedor}>
        <View style={styles.fila}>
          <Boton texto="AC"  onPress={presionarAC}                  tipo="funcion"  size={BUTTON_SIZE} />
          <Boton texto="+/-" onPress={presionarSigno}               tipo="funcion"  size={BUTTON_SIZE} />
          <Boton texto="%"   onPress={presionarPorcentaje}          tipo="funcion"  size={BUTTON_SIZE} />
          <Boton texto="÷"   onPress={() => presionarOperador('÷')} tipo="operador" size={BUTTON_SIZE} />
        </View>

        <View style={styles.fila}>
          <Boton texto="7" onPress={() => presionarNumero('7')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="8" onPress={() => presionarNumero('8')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="9" onPress={() => presionarNumero('9')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="×" onPress={() => presionarOperador('×')} tipo="operador" size={BUTTON_SIZE} />
        </View>

        <View style={styles.fila}>
          <Boton texto="4" onPress={() => presionarNumero('4')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="5" onPress={() => presionarNumero('5')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="6" onPress={() => presionarNumero('6')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="-" onPress={() => presionarOperador('-')} tipo="operador" size={BUTTON_SIZE} />
        </View>

        <View style={styles.fila}>
          <Boton texto="1" onPress={() => presionarNumero('1')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="2" onPress={() => presionarNumero('2')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="3" onPress={() => presionarNumero('3')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="+" onPress={() => presionarOperador('+')} tipo="operador" size={BUTTON_SIZE} />
        </View>

        <View style={styles.fila}>
          <Boton texto="0" onPress={() => presionarNumero('0')} tipo="numero" size={BUTTON_SIZE} wide gap={GAP} />
          <Boton texto="." onPress={() => presionarNumero('.')} tipo="numero"   size={BUTTON_SIZE} />
          <Boton texto="=" onPress={presionarIgual}             tipo="igual"    size={BUTTON_SIZE} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#000000',
    paddingTop: Platform.OS === 'android' ? 40 : 60,
    alignItems: 'center',
  },
  displayContenedor: {
    width: Math.min(width, 430),
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: PADDING,
    paddingBottom: 16,
  },
  displayTexto: {
    color: '#ffffff',
    textAlign: 'right',
    fontWeight: '200',
  },
  botonesContenedor: {
    width: Math.min(width, 430),
    paddingHorizontal: PADDING,
    paddingBottom: 32,
    gap: GAP,
  },
  fila: {
    flexDirection: 'row',
    gap: GAP,
  },
});
