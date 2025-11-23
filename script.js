// Función para ocultar el splash screen y activar las animaciones
function enterSite() {
  const splashScreen = document.getElementById('splash-screen');
  const mainMessage = document.getElementById('main-message');
  const body = document.body;
  
  // Ocultar la pantalla de bienvenida
  if (splashScreen) {
    splashScreen.classList.add('hidden');
  }
  
  // Esperar a que termine la transición del splash (1 segundo)
  setTimeout(() => {
    // Mostrar el mensaje principal
    if (mainMessage) {
      mainMessage.classList.add('show');
    }
    
    // Activar las animaciones de las flores
    if (body) {
      body.classList.remove('container');
    }
  }, 500);
}

// Al cargar la página
window.onload = function() {
  // Asegurarse de que la clase container esté activa al inicio
  document.body.classList.add('container');
  console.log('✨ Página lista - Presiona "Entrar" para comenzar');
};

// Prevenir que se active antes de tiempo
document.addEventListener('DOMContentLoaded', function() {
  document.body.classList.add('container');
});