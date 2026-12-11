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


// Decompõe acentos, remove marcas e converte para minúsculas.
export function normalize(value: string): string {
  return value.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}
// Recebe texto e gênero; não modifica o array books.
export function filterBooks(term: string, genre: string): Book[] {
  const query = normalize(term.trim()); // Retira espaços externos.
  return books.filter(book => {
    // Todos ignora gênero; caso contrário, exige igualdade.
    const matchesGenre = genre === 'Todos' || genre === book.genre;
    // Monta texto pesquisável a partir de três campos.
    const text = normalize([book.title, book.author, book.genre].join(' '));
    // && exige que as duas condições sejam verdadeiras.
    return matchesGenre && text.includes(query);
  });
}