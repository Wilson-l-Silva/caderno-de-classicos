import { Text, View } from 'react-native'; // Primitivas de UI.
import type { Book } from '../data/catalog'; // Import só de tipo.
import { C } from '../theme'; // Tokens de estilo.



// Define as entradas esperadas; width é opcional.
type Props = { book: Book; width?: number; };

export function BookCover({ book, width = 100 }: Props) {
    // Desestruturação extrai props; 100 é o valor padrão.

    const height = Math.round(width * 1.46); // Mantén a proporção;


    return (
        <View style={{
            width, height, backgroundColor: book.color,
            padding: 10, justifyContent: 'center', borderRadius: 5
        }}>
            {/* As chaves acessam dados JavaScript dentro do JSX. */}
            <Text style={{ color: C.white, fontWeight: '700' }}>
                {book.title}
            </Text>
            <Text style={{ color: C.white }}>{book.author}</Text>
        </View>


    );
}