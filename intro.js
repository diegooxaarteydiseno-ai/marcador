(function () {
  'use strict';

  // Mostrar la introducción una sola vez por apertura de la aplicación.
  try {
    if (sessionStorage.getItem('introPadel') === '1') {
      return;
    }
    sessionStorage.setItem('introPadel', '1');
  } catch (error) {
    console.warn('No se pudo comprobar la introducción:', error);
  }

  function iniciarIntro() {
    if (document.getElementById('padel-pulse-intro')) return;

    const overlay = document.createElement('div');
    overlay.id = 'padel-pulse-intro';

    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      width: '100%',
      height: '100%',
      background: '#000',
      zIndex: '2147483647',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    });

    const video = document.createElement('video');
    video.src = 'intro.mp4';
    video.autoplay = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.controls = false;

    Object.assign(video.style, {
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      background: '#000'
    });

    const botonSonido = document.createElement('button');
    botonSonido.textContent = 'ACTIVAR SONIDO';

    Object.assign(botonSonido.style, {
      position: 'absolute',
      bottom: '75px',
      left: '50%',
      transform: 'translateX(-50%)',
      padding: '13px 22px',
      background: '#b7ff00',
      color: '#000',
      border: '0',
      borderRadius: '8px',
      fontWeight: 'bold',
      fontSize: '15px',
      zIndex: '2'
    });

    const botonSaltar = document.createElement('button');
    botonSaltar.textContent = 'SALTAR';

    Object.assign(botonSaltar.style, {
      position: 'absolute',
      top: '20px',
      right: '20px',
      padding: '10px 18px',
      background: 'rgba(0,0,0,0.65)',
      color: '#fff',
      border: '1px solid #fff',
      borderRadius: '6px',
      fontWeight: 'bold',
      fontSize: '14px',
      zIndex: '2'
    });

    function cerrarIntro() {
      if (overlay.parentNode) {
        video.pause();
        overlay.remove();
      }
    }

    botonSaltar.addEventListener('click', cerrarIntro);

    botonSonido.addEventListener('click', function () {
      video.muted = false;
      video.volume = 1;
      video.play().then(function () {
        botonSonido.remove();
      }).catch(function (error) {
        console.warn('No se pudo activar el sonido:', error);
      });
    });

    video.addEventListener('ended', cerrarIntro);
    video.addEventListener('error', function () {
      console.error('No se pudo cargar intro.mp4');
      cerrarIntro();
    });

    overlay.appendChild(video);
    overlay.appendChild(botonSonido);
    overlay.appendChild(botonSaltar);
    document.body.appendChild(overlay);

    video.muted = false;
    video.volume = 1;

    video.play().then(function () {
      botonSonido.remove();
    }).catch(function () {
      // Si el navegador bloquea el sonido automático,
      // reproduce el vídeo sin sonido y ofrece activarlo.
      video.muted = true;
      video.play().catch(function (error) {
        console.warn('No se pudo iniciar el vídeo:', error);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarIntro);
  } else {
    iniciarIntro();
  }
})();
