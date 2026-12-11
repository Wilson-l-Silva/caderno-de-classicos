import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { filterBooks } from './src/data/catalog';
import { BookTile } from './src/components/BookTile';
import { C } from './src/theme';
// Opções fixas; cada string pode ser selecionada pelo leitor.
const genres = ['Todos', 'Épico', 'Poesia', 'Romance'];
export default function App() {
  const [query, setQuery] = useState(''); // Texto de pesquisa.
  const [genre, setGenre] = useState('Todos'); // Gênero ativo.
  const [az, setAz] = useState(false); // Ordem original inicialmente.
  // Recalcula quando texto, gênero ou ordem mudarem.
  const results = useMemo(() => {
    const filtered = filterBooks(query, genre);
    // sort altera o array; copie antes para evitar mutação.
    return az ? [...filtered].sort((a, b) =>
      a.title.localeCompare(b.title, 'pt-BR')) : filtered;
  }, [query, genre, az]);
  return (
    <ScrollView contentContainerStyle={{
      padding: 24, gap: 12,
      backgroundColor: C.bg, flexGrow: 1
    }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Catálogo</Text>
      <TextInput value={query} onChangeText={setQuery}
        placeholder="Título ou autor"
        style={{ backgroundColor: C.white, padding: 12 }} />
      {/* Renderização condicional: só mostra se há texto. */}
      {query.length > 0 && (
        <Pressable onPress={() => setQuery('')}>
          <Text style={{ color: C.forest }}>Limpar pesquisa</Text>
        </Pressable>
      )}

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {/* Cria um botão para cada gênero; g é a opção atual. */}
        {genres.map(g => (
          <Pressable key={g} onPress={() => setGenre(g)}
            style={{
              padding: 10, borderWidth: 1,
              backgroundColor: genre === g ? C.forest : C.white
            }}>
            <Text style={{ color: genre === g ? C.white : C.ink }}>
              {g}
            </Text>
          </Pressable>
        ))}
      </View>
      {/* A nova ordem depende da ordem anterior. */}
      <Pressable onPress={() => setAz(previous => !previous)}>
        <Text>Ordem: {az ? 'A-Z' : 'Original'}</Text>
      </Pressable>
      <Text>{results.length} edição(ões)</Text>
      {/* Mostra alternativa em vez de uma lista vazia. */}
      {results.length === 0 && <Text>Nenhuma edição encontrada.</Text>}
      {results.map(book => <BookTile key={book.id} book={book} />)}
    </ScrollView>
  );
}