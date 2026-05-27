/**
 * ============================================================================
 *  DATOS DE LA APLICACIÓN - Dan Brown Portal
 *  Base de datos simple en formato JavaScript/JSON
 *  Contiene información de libros, películas y metadata
 * ============================================================================
 */

// Objeto global que contiene toda la información de la aplicación
const appData = {
    // Información del autor
    author: {
        name: 'Dan Brown',
        birthYear: 1964,
        nationality: 'Estadounidense',
        occupation: 'Autor de novelas de misterio y suspense',
        famousWorks: 'Saga de Robert Langdon',
        booksPublished: 25,
        copiesSold: 250000000  // 250 millones de copias vendidas
    },

    // Array de libros adicionales (no principales)
    otherBooks: [
        {
            id: 'simbolo-perdido',
            title: 'El Símbolo Perdido',
            year: 2009,
            pages: 509,
            language: 50,
            description: 'Robert Langdon viaja a Washington D.C. para desvelar los secretos de la Masonería.',
            mainTheme: 'Masonería y símbolos antiguos',
            character: 'Robert Langdon',
            sold: '3 millones+'
        },
        {
            id: 'fortaleza-digital',
            title: 'La Fortaleza Digital',
            year: 1998,
            pages: 432,
            language: 40,
            description: 'Thriller criptográfico en la era digital. Agentes secretos en busca de un código.',
            mainTheme: 'Criptografía y seguridad nacional',
            character: 'Susan Fletcher',
            sold: '2 millones+'
        },
        {
            id: 'origen',
            title: 'Origen',
            year: 2017,
            pages: 579,
            language: 50,
            description: 'Robert Langdon se enfrenta a preguntas sobre nuestros orígenes y destino en España.',
            mainTheme: 'Evolución, religión y ciencia',
            character: 'Robert Langdon',
            sold: '2,5 millones+'
        },
        {
            id: 'punto-engano',
            title: 'El Punto del Engaño',
            year: 2001,
            pages: 396,
            language: 35,
            description: 'Un thriller militar donde la verdad es más extraña que la ficción.',
            mainTheme: 'Satélites y espionaje',
            character: 'Múltiples perspectivas',
            sold: '1,5 millones+'
        },
        {
            id: 'angeles-caidos',
            title: 'Ángeles Caídos',
            year: 2003,
            pages: 355,
            language: 30,
            description: 'Un thriller donde la fe y la ciencia colisionan en los Himalayas.',
            mainTheme: 'Fe, ciencia y tecnología',
            character: 'David Kohler',
            sold: '1,2 millones+'
        },
        {
            id: 'la-conspiracion',
            title: 'La Conspiración',
            year: 2022,
            pages: 448,
            language: 40,
            description: 'Un nuevo thriller que mantiene la esencia de Dan Brown con giros inesperados.',
            mainTheme: 'Política y secretos de estado',
            character: 'Gabriel Allon',
            sold: '1,8 millones+'
        }
    ],

    // Array de películas de la saga de Robert Langdon
    movies: [
        {
            id: 'codigo-davinci-movie',
            title: 'El Código da Vinci',
            year: 2006,
            director: 'Ron Howard',
            actor: 'Tom Hanks',
            runtime: 149,
            rating: 8.0,
            boxOffice: '758 millones',
            description: 'La adaptación cinematográfica que llevó el misterio del Código da Vinci a la pantalla grande.',
            coActors: ['Audrey Tautou', 'Ian McKellen', 'Jean Reno'],
            awards: 'Nominada a 4 Óscars'
        },
        {
            id: 'angeles-demonios-movie',
            title: 'Ángeles y Demonios',
            year: 2009,
            director: 'Ron Howard',
            actor: 'Tom Hanks',
            runtime: 138,
            rating: 7.5,
            boxOffice: '485 millones',
            description: 'Robert Langdon regresa en una carrera frenética dentro del Vaticano.',
            coActors: ['Ewan McGregor', 'Ayelet Zurer', 'Stellan Skarsgård'],
            awards: 'Ganadora de premios técnicos'
        },
        {
            id: 'inferno-movie',
            title: 'Infierno',
            year: 2016,
            director: 'Ron Howard',
            actor: 'Tom Hanks',
            runtime: 121,
            rating: 6.8,
            boxOffice: '220 millones',
            description: 'La tercera entrega lleva a Langdon a través de los misterios de Dante Alighieri.',
            coActors: ['Felicity Jones', 'Ben Foster', 'Irrfan Khan'],
            awards: 'Cinematografía destacada'
        },
        {
            id: 'lost-symbol-tv',
            title: 'The Lost Symbol (Serie TV)',
            year: 2021,
            director: 'Múltiples directores',
            actor: 'Ashley Zukerman',
            runtime: 60,
            rating: 7.2,
            boxOffice: 'Serie de TV',
            description: 'Adaptación televisiva previa de El Símbolo Perdido con versión alternativa.',
            coActors: ['Beau Knapp', 'Suanne Braun'],
            awards: 'Excelente producción de TV'
        }
    ],

    // Conexiones entre las obras
    connections: {
        mainCharacter: 'Robert Langdon',
        characterAppearances: {
            'Robert Langdon': [
                'Ángeles y Demonios (2000)',
                'El Código da Vinci (2003)',
                'El Símbolo Perdido (2009)',
                'Infierno (2013)',
                'Origen (2017)'
            ]
        },
        themes: [
            'Simbología y misterios históricos',
            'Conflicto entre religión y ciencia',
            'Arte renacentista y antiguo',
            'Conspiración y secretos de poder',
            'Búsqueda de la verdad'
        ],
        locations: [
            'Roma (Ángeles y Demonios)',
            'París (El Código da Vinci)',
            'Washington D.C. (El Símbolo Perdido)',
            'Florencia, Venecia, Estambul (Infierno)',
            'Madrid, Bilbao (Origen)'
        ]
    }
};

/**
 * Función para obtener todos los libros adicionales
 * @returns {Array} Array de objetos de libros
 */
function getAllOtherBooks() {
    return appData.otherBooks;
}

/**
 * Función para obtener todas las películas
 * @returns {Array} Array de objetos de películas
 */
function getAllMovies() {
    return appData.movies;
}

/**
 * Función para obtener un libro por su ID
 * @param {string} id - ID único del libro
 * @returns {Object|null} Objeto del libro o null si no existe
 */
function getBookById(id) {
    const book = appData.otherBooks.find(book => book.id === id);
    return book || null;
}

/**
 * Función para obtener una película por su ID
 * @param {string} id - ID único de la película
 * @returns {Object|null} Objeto de la película o null si no existe
 */
function getMovieById(id) {
    const movie = appData.movies.find(movie => movie.id === id);
    return movie || null;
}

/**
 * Función para obtener información del autor
 * @returns {Object} Objeto con datos del autor
 */
function getAuthorInfo() {
    return appData.author;
}

/**
 * Función para obtener las conexiones entre obras
 * @returns {Object} Objeto con conexiones y temas transversales
 */
function getConnections() {
    return appData.connections;
}
