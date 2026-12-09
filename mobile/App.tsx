// Importa os componentes nativos usados na tela.
import { StyleSheet, Text, View } from 'react-native';

// export default torna App a exportação principal do arquivo.
export default function App() {

  // View é um contêiner; style recebe um objeto de estilo.
  return (
    <View>
      {/* Text exibe texto; chaves permitem expressões JS. */}
      <Text style={styles.title}>Caderno de Clássicos</Text>
      <Text>Minha Primeira Tela em React Native</Text>
    </View>
  );// Fecha o agrupamento da expressão retornada.

}// Fecha a função do componente.

// StyleSheet.create organiza e verifica os estilos.
const styles = StyleSheet.create({
  page: {
    flex: 1, // Ocupa o espaço disponível.
    justifyContent: 'center', // Centraliza no eixo vertical.
    alignItems: 'center', // Centraliza no eixo horizontal.
    backgroundColor: '#F7F3E9', // Cor de fundo.
    padding: 24, // Espaço interno em unidades de layout.
  },
  title: { fontSize: 24, fontWeight: '700', color: '#cbbe00' }, // Hierarquia visual.
});