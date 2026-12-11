import { Pressable, Text, View } from 'react-native';
import type { Book } from '../data/catalog';
import { BookCover } from './BookCover'; // Mesmo diretório.
import { C } from '../theme';

// onOpen é opcional: a tela poderá fornecer uma ação.
type Props = { book: Book; onOpen?: () => void };

export function BookTile({ book, onOpen }: Props) {
    return (
        <Pressable onPress={onOpen} disabled={!onOpen}
            accessibilityRole="button"
            style={{
                flexDirection: 'row', gap: 14, padding: 12,
                backgroundColor: C.white, borderRadius: 8
            }}>
            {/* Passa o objeto e uma largura menor para a capa. */}
            <BookCover book={book} width={78} />
            <View style={{ flex: 1, justifyContent: 'center' }}>
                <Text style={{ fontWeight: '700', color: C.ink }}>
                    {book.title}
                </Text>
                <Text style={{ color: C.muted }}>{book.author}</Text>
                <Text style={{ color: C.forest }}>{book.kind}</Text>
            </View>
        </Pressable>
    );
}