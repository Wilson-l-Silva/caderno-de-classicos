// export permite que outros arquivos importem o tipo.
export type Book = {
    id: string; // Identificador estável, usado nas rotas e listas.
    title: string; // Título apresentado ao leitor.
    author: string; // Nome do autor.
    genre: string; // Categoria usada no filtro.
    kind: 'Box' | 'Especial'; // União: só aceita estes valores.
    color: string; // Cor que representa a capa.

}

// Book[] significa um array de objetos que seguem Book.
export const books: Book[] = [

    {
        id: 'odisseia', title: 'Odisseia', author: 'Homero',
        genre: 'Épico', kind: 'Box', color: '#173D34'
    },
    {
        id: 'divina-comedia', title: 'A Divina Comédia',
        author: 'Dante Alighieri', genre: 'Poesia',
        kind: 'Especial', color: '#7A4938'
    },
    {
        id: 'dom-casmurro', title: 'Dom Casmurro',
        author: 'Machado de Assis', genre: 'Romance',
        kind: 'Box', color: '#35536D'
    },
] // Dados fictícios de catálogo, não inventário oficial.
// find retorna o primeiro elemento correspondente ou undefined.
export function byId(id: string): Book | undefined {
  return books.find(book => book.id === id);
}