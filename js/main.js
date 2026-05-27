/**
 * ============================================================================
 *  SCRIPT PRINCIPAL - Dan Brown Information Portal
 *  Gestiona la navegación, carga de contenido dinámico y interactividad
 *  Compatible con navegadores desde 2018
 * ============================================================================
 */

/**
 * Objeto principal de la aplicación que contiene toda la lógica
 */
const app = {
    // Elementos del DOM que se cachearan para mejor rendimiento
    domElements: {
        navLinks: null,
        sections: null,
        hamburger: null,
        navMenu: null,
        otherBooksContainer: null,
        moviesContainer: null
    },

    /**
     * Función de inicialización principal
     * Se ejecuta cuando el DOM está completamente cargado
     */
    init: function() {
        // Llamar a todas las funciones de inicialización
        this.cacheElements();
        this.bindEvents();
        this.loadDynamicContent();
        this.setActiveSection('home');
    },

    /**
     * Cachear elementos del DOM para evitar búsquedas repetidas
     * Esto mejora el rendimiento de la aplicación
     */
    cacheElements: function() {
        this.domElements.navLinks = document.querySelectorAll('.nav-link');
        this.domElements.sections = document.querySelectorAll('.section');
        this.domElements.hamburger = document.querySelector('.hamburger');
        this.domElements.navMenu = document.querySelector('.nav-menu');
        this.domElements.otherBooksContainer = document.getElementById('otherBooksContainer');
        this.domElements.moviesContainer = document.getElementById('moviesContainer');
    },

    /**
     * Vinculación de eventos (Event Listeners)
     * Conecta las acciones del usuario con las funciones correspondientes
     */
    bindEvents: function() {
        const self = this;

        // Evento click en enlaces de navegación
        this.domElements.navLinks.forEach(function(link) {
            link.addEventListener('click', function(event) {
                event.preventDefault();

                // Obtener la sección del atributo data-section
                const sectionName = this.getAttribute('data-section');

                // Cambiar a la sección seleccionada
                self.setActiveSection(sectionName);

                // Cerrar menú hamburguesa si está abierto en móvil
                self.closeHamburgerMenu();
            });
        });

        // Evento click en botón hamburguesa
        if (this.domElements.hamburger) {
            this.domElements.hamburger.addEventListener('click', function() {
                self.toggleHamburgerMenu();
            });
        }

        // Cerrar menú cuando se hace click fuera de él (opcional)
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = self.domElements.navMenu.contains(event.target);
            const isClickOnHamburger = self.domElements.hamburger &&
                                      self.domElements.hamburger.contains(event.target);

            if (!isClickInsideMenu && !isClickOnHamburger) {
                self.closeHamburgerMenu();
            }
        });
    },

    /**
     * Establecer la sección activa a mostrar
     * Oculta todas las secciones y muestra solo la seleccionada
     *
     * @param {string} sectionName - Nombre de la sección a activar (sin #)
     */
    setActiveSection: function(sectionName) {
        // Ocultar todas las secciones
        this.domElements.sections.forEach(function(section) {
            section.classList.remove('active');
        });

        // Remover clase active de todos los links
        this.domElements.navLinks.forEach(function(link) {
            link.classList.remove('active');
        });

        // Activar la sección seleccionada
        const activeSection = document.getElementById(sectionName);
        if (activeSection) {
            activeSection.classList.add('active');
        }

        // Activar el link de navegación correspondiente
        const activeLink = document.querySelector(`[data-section="${sectionName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Scroll suave hacia el top (requiere scroll-behavior: smooth en CSS)
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },

    /**
     * Alternar (toggle) el menú hamburguesa
     * Abre o cierra el menú en dispositivos móviles
     */
    toggleHamburgerMenu: function() {
        this.domElements.navMenu.classList.toggle('active');
    },

    /**
     * Cerrar el menú hamburguesa
     * Se utiliza cuando se navega o se hace click fuera
     */
    closeHamburgerMenu: function() {
        this.domElements.navMenu.classList.remove('active');
    },

    /**
     * Cargar contenido dinámico desde la base de datos
     * Genera HTML para libros y películas basado en los datos
     */
    loadDynamicContent: function() {
        this.loadOtherBooks();
        this.loadMovies();
    },

    /**
     * Cargar y renderizar otros libros
     * Obtiene los libros de la función getAllOtherBooks() de data.js
     * y crea tarjetas HTML para cada uno
     */
    loadOtherBooks: function() {
        const books = getAllOtherBooks();

        // Generar HTML para cada libro
        const booksHTML = books.map(function(book) {
            return `
                <div class="book-card-overview" title="Más información sobre ${book.title}">
                    <h3>${book.title}</h3>
                    <p class="book-year">${book.year}</p>
                    <p>${book.description}</p>
                    <div class="book-meta">
                        <span class="meta-item">📖 ${book.pages} págs</span>
                        <span class="meta-item">🌍 ${book.language} idiomas</span>
                    </div>
                    <p class="theme-label"><strong>Tema:</strong> ${book.mainTheme}</p>
                </div>
            `;
        }).join('');

        // Insertar el HTML en el contenedor
        this.domElements.otherBooksContainer.innerHTML = booksHTML;
    },

    /**
     * Cargar y renderizar películas
     * Obtiene las películas de la función getAllMovies() de data.js
     * y crea tarjetas con información detallada
     */
    loadMovies: function() {
        const movies = getAllMovies();

        // Generar HTML para cada película
        const moviesHTML = movies.map(function(movie) {
            return `
                <div class="movie-card" title="Detalles de ${movie.title}">
                    <h3>${movie.title}</h3>
                    <p class="movie-year">${movie.year}</p>
                    <div class="movie-info">
                        <p><strong>Director:</strong> ${movie.director}</p>
                        <p><strong>Actor Principal:</strong> ${movie.actor}</p>
                        <p><strong>Duración:</strong> ${movie.runtime} minutos</p>
                        <p><strong>Calificación:</strong> ⭐ ${movie.rating}/10</p>
                        <p><strong>Recaudación:</strong> $${movie.boxOffice}</p>
                        <p>${movie.description}</p>
                        <p><em>${movie.awards}</em></p>
                    </div>
                </div>
            `;
        }).join('');

        // Insertar el HTML en el contenedor
        this.domElements.moviesContainer.innerHTML = moviesHTML;
    },

    /**
     * Función para formatear números grandes (ej: 250000000 -> 250M)
     * Útil para mostrar estadísticas de manera legible
     *
     * @param {number} num - Número a formatear
     * @returns {string} Número formateado
     */
    formatLargeNumber: function(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    },

    /**
     * Función para obtener información del autor
     * Utiliza la función de data.js
     *
     * @returns {Object} Objeto con información del autor
     */
    getAuthorInfo: function() {
        return getAuthorInfo();
    },

    /**
     * Función para obtener las conexiones entre obras
     * Muestra cómo se conectan los diferentes libros y películas
     *
     * @returns {Object} Objeto con conexiones temáticas
     */
    getWorkConnections: function() {
        return getConnections();
    }
};

/**
 * Esperar a que el DOM esté completamente cargado antes de ejecutar
 * Esto garantiza que todos los elementos HTML estén disponibles
 */
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar la aplicación
    app.init();

    /**
     * Opcional: Log para verificar que la aplicación está cargada
     * Útil para debugging en la consola del navegador
     */
    console.log('Dan Brown Portal cargado exitosamente');
    console.log('Información del autor:', app.getAuthorInfo());
});

/**
 * Función global para debugging
 * Permite ver información en la consola del navegador
 * Ej: window.showAuthorInfo()
 */
window.showAuthorInfo = function() {
    console.table(app.getAuthorInfo());
};

/**
 * Función global para mostrar conexiones entre obras
 * Ej: window.showConnections()
 */
window.showConnections = function() {
    console.table(app.getWorkConnections());
};

/**
 * Función para navegar a una sección específica programáticamente
 * Ej: window.navigateTo('codigo-da-vinci')
 *
 * @param {string} sectionName - Nombre de la sección
 */
window.navigateTo = function(sectionName) {
    app.setActiveSection(sectionName);
};

/**
 * Manejador de errores global para navegadores antiguos
 * Captura errores no manejados y los muestra en consola
 */
window.addEventListener('error', function(event) {
    console.error('Error en la aplicación:', event.error);
});

/**
 * Event listener para cambios de tamaño de ventana
 * Útil para adaptar la interfaz en dispositivos redimensionables
 */
window.addEventListener('resize', function() {
    // Cerrar menú hamburguesa cuando se redimensiona a pantalla grande
    if (window.innerWidth > 768) {
        app.closeHamburgerMenu();
    }
});
