const botones = document.querySelectorAll('.btn-sonido');
const botonDetener = document.getElementById('btn-detener');

// Creamos una lista (array) para guardar los sonidos activos
let sonidosActivos = [];

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const archivoAudio = boton.getAttribute('data-sound');
        const sonido = new Audio(archivoAudio);
        
        // Guardamos este nuevo sonido en nuestra lista de activos
        sonidosActivos.push(sonido);
        
        sonido.play().catch(error => {
            console.error("Error al reproducir:", error);
        });

        // Cuando el sonido termine de reproducirse, lo sacamos de la lista
        sonido.addEventListener('ended', () => {
            sonidosActivos = sonidosActivos.filter(s => s !== sonido);
        });
    });
});

// Lógica para detener todos los sonidos al hacer clic en el botón de parada
botonDetener.addEventListener('click', () => {
    sonidosActivos.forEach(sonido => {
        sonido.pause();          // Pausa el audio
        sonido.currentTime = 0;  // Lo reinicia al principio
    });
    // Vaciamos la lista porque ya no hay sonidos sonando
    sonidosActivos = [];
});
