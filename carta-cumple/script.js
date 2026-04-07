// ========== CONFETI ==========
function lanzarConfeti() {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff99cc', '#ffccff', '#ff99ff', '#ff66b2', '#ffb3ff']
    });
}

// ========== MOVIMIENTO GIF (Responsivo) ==========
const gatito = document.getElementById('movingCat');

function moverGatito() {
    // Obtenemos el tamaño actual de la ventana
    const anchoVentana = window.innerWidth;
    const altoVentana = window.innerHeight;

    // Detectamos el tamaño real del gatito en ese momento (por si cambió por el CSS)
    const gatitoAncho = gatito.offsetWidth;
    const gatitoAlto = gatito.offsetHeight;

    // Calculamos los límites para que no se salga
    const maxX = anchoVentana - gatitoAncho;
    const maxY = altoVentana - gatitoAlto;

    // Generamos la posición aleatoria
    const randomX = Math.floor(Math.random() * Math.max(0, maxX));
    const randomY = Math.floor(Math.random() * Math.max(0, maxY));

    gatito.style.left = randomX + 'px';
    gatito.style.top = randomY + 'px';

    // setTimeout(moverGatito, 2000);
    setTimeout(moverGatito, 4000);
}

// ========== VIDEO DE YOUTUBE ==========
const VIDEO_ID = 'frPOZWf41kg'; 
let player;

function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

window.onYouTubeIframeAPIReady = function() {
    player = new YT.Player('youtube-player', {
        videoId: VIDEO_ID,
        width: '100%',
        height: '100%',
        playerVars: {
            autoplay: 1,
            controls: 1,
            modestbranding: 1,
            rel: 0,
            mute: 0,
            loop: 1,
            playlist: VIDEO_ID
        }
    });
};

// ========== INICIO AL CARGAR ==========
window.onload = function() {
    lanzarConfeti();
    // Un pequeño delay para que el navegador calcule bien los tamaños iniciales
    setTimeout(moverGatito, 100);
};

loadYouTubeAPI();