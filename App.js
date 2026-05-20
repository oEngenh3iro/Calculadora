import { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Text, Surface, Provider as PaperProvider } from 'react-native-paper';

const botoes = [
  ['C', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

export default function App() {
  const [display, setDisplay] = useState('0');
  const [operacao, setOperacao] = useState(null);
  const [valorAnterior, setValorAnterior] = useState(null);
  const [novoNumero, setNovoNumero] = useState(false);

  const handleBotao = (valor) => {
    if (valor === 'C') {
      setDisplay('0');
      setOperacao(null);
      setValorAnterior(null);
      setNovoNumero(false);
      return;
    }

    if (valor === '±') {
      setDisplay((parseFloat(display) * -1).toString());
      return;
    }

    if (valor === '%') {
      setDisplay((parseFloat(display) / 100).toString());
      return;
    }

    if (['÷', '×', '-', '+'].includes(valor)) {
      setOperacao(valor);
      setValorAnterior(display);
      setNovoNumero(true);
      return;
    }

    if (valor === '=') {
      if (!operacao || !valorAnterior) return;
      const a = parseFloat(valorAnterior);
      const b = parseFloat(display);
      let resultado = 0;
      if (operacao === '+') resultado = a + b;
      if (operacao === '-') resultado = a - b;
      if (operacao === '×') resultado = a * b;
      if (operacao === '÷') resultado = b !== 0 ? a / b : 'Erro';
      setDisplay(resultado.toString());
      setOperacao(null);
      setValorAnterior(null);
      setNovoNumero(false);
      return;
    }

    if (valor === '.') {
      if (display.includes('.')) return;
      setDisplay(display + '.');
      return;
    }

    if (novoNumero) {
      setDisplay(valor);
      setNovoNumero(false);
    } else {
      setDisplay(display === '0' ? valor : display + valor);
    }
  };

  const isOperador = (v) => ['÷', '×', '-', '+', 'C', '±', '%'].includes(v);

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Surface style={styles.display} elevation={4}>
          <Text style={styles.displayTexto} numberOfLines={1} adjustsFontSizeToFit>
            {display}
          </Text>
        </Surface>

        <View style={styles.botoes}>
          {botoes.map((linha, i) => (
            <View key={i} style={styles.linha}>
              {linha.map((btn) => (
                <Button
                  key={btn}
                  mode="contained"
                  onPress={() => handleBotao(btn)}
                  style={[
                    styles.botao,
                    btn === '0' && styles.botaoZero,
                    isOperador(btn) && styles.botaoOperador,
                    btn === '=' && styles.botaoIgual,
                  ]}
                  labelStyle={styles.botaoTexto}
                >
                  {btn}
                </Button>
              ))}
            </View>
          ))}
        </View>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1c1e',
    justifyContent: 'flex-end',
    padding: 16,
  },
  display: {
    backgroundColor: '#1c1c1e',
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  displayTexto: {
    fontSize: 64,
    color: '#ffffff',
    textAlign: 'right',
  },
  botoes: {
    gap: 10,
  },
  linha: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
  },
  botao: {
    width: 75,
    height: 75,
    borderRadius: 37,
    justifyContent: 'center',
    backgroundColor: '#3a3a3c',
  },
  botaoZero: {
    width: 160,
  },
  botaoOperador: {
    backgroundColor: '#ff9f0a',
  },
  botaoIgual: {
    backgroundColor: '#30d158',
  },
  botaoTexto: {
    fontSize: 24,
    color: '#ffffff',
  },
});