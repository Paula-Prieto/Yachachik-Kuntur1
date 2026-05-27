function scrollSeccion(idSeccion) {
    console.log("Se presionó el botón para ir a: " + idSeccion);
    
    const seccion = document.getElementById(idSeccion);
    
    if (seccion) {
        // CAMBIAMOS ESTA PARTE:
        seccion.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center'  // <-- ¡Esta es la palabra clave! Centra la sección en la pantalla
        });
    } else {
        alert("Mijo, el botón busca el ID '" + idSeccion + "' pero no existe en el HTML.");
    }
}



const skinOriginal = "/personaje/neutral.png"; // Ruta original de la imagen del cóndor

function cambiarSkin(nuevaRuta) {
    const condorImg = document.getElementById("condor");
    if (condorImg) {
        condorImg.src = nuevaRuta;
    }
}

function restaurarSkin() {
    const condorImg = document.getElementById("condor");
    if (condorImg) {
        condorImg.src = skinOriginal;
    }
}

const historia = {
    // PANTALLA PRINCIPAL DEL JUEGO
    menu: {
        texto: "🎮 SELECT YOUR HERO: Choose a history to rewrite and live their decisions!",
        btn1: "🦅 Play Atahualpa's Story",
        btn2: "⚔️ Play Manuela Sáenz's Story",
        sig1: "ataHualpaInicio",
        sig2: "manuelaInicio"
    },

    // --- HISTORIA DE MANUELA SÁENZ ---
    manuelaInicio: {
        texto: "September 25, 1828. You are Manuela Sáenz. You hear heavy footsteps outside the palace. Conspirators are coming to assassinate Simón Bolívar! What is your choice?",
        btn1: "Option A: Tell Bolívar to jump out the window.",
        btn2: "Option B: Take a sword and fight the soldiers.",
        sig1: "manuelaBueno",
        sig2: "manuelaMalo"
    },
    manuelaBueno: {
        texto: "🎉 EXCELLENT DECISION! Bolívar jumps out the window and escapes. You confront the soldiers and lie to them to gain time. You saved the Liberator! You win!",
        btn1: "Return to Main Menu 🔄",
        btn2: "Play Manuela's Story Again",
        sig1: "menu", // Regresa a la selección de personajes
        sig2: "manuelaInicio"
    },
    manuelaMalo: {
        texto: "❌ HISTORICAL MISTAKE... You try to fight them, but there are too many soldiers. They capture you, find Bolívar, and the mission fails. Try again!",
        btn1: "Return to Main Menu 🔄",
        btn2: "Try Again",
        sig1: "menu",
        sig2: "manuelaInicio"
    },

    // --- HISTORIA DE ATAHUALPA ---
    ataHualpaInicio: {
        texto: "November 16, 1532. You are the Inca Emperor Atahualpa in Cajamarca. Francisco Pizarro's Spanish troops invite you to a meeting in the plaza. What do you do?",
        btn1: "Option A: Go to the plaza peacefully with your court, unarmed.",
        btn2: "Option B: Prepare your army and ambush the Spanish outside.",
        sig1: "ataHualpaMalo",
        sig2: "ataHualpaBueno"
    },
    ataHualpaBueno: {
        texto: "🔥 REWRITING HISTORY! Your warriors surround the plaza first and capture Pizarro before he can launch his surprise attack. The Inca Empire stands strong! You win!",
        btn1: "Return to Main Menu 🔄",
        btn2: "Play Atahualpa's Story Again",
        sig1: "menu",
        sig2: "ataHualpaInicio"
    },
    ataHualpaMalo: {
        texto: "❌ HISTORICAL DESTINY... You enter the plaza unarmed. The Spanish launch a surprise attack with cannons and cavalry. You are captured. Try again!",
        btn1: "Return to Main Menu 🔄",
        btn2: "Try Again",
        sig1: "menu",
        sig2: "ataHualpaInicio"
    }
};

// IMPORTANTE: Ahora el juego arranca en el menú de selección, no en Manuela
let escenaActual = "menu";

// Esta línea fuerza a la ventana del juego a mostrar el Menú Principal apenas carga la web
elegirOpcion(0); 

function elegirOpcion(numeroOpcion) {
    // Si es el arranque inicial (0), no cambia de escena, solo dibuja el menú
    if (numeroOpcion === 1) {
        escenaActual = historia[escenaActual].sig1;
    } else if (numeroOpcion === 2) {
        escenaActual = historia[escenaActual].sig2;
    }
    
    // Renderizado en pantalla
    document.getElementById("game-text").innerText = historia[escenaActual].texto;
    document.getElementById("choice1").innerText = historia[escenaActual].btn1;
    document.getElementById("choice2").innerText = historia[escenaActual].btn2;
}

function volverArriba() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Detecta cuando el usuario hace scroll en la página
window.onscroll = function() {
    const boton = document.getElementById("btn-subir");
    if (boton) {
        // Si bajó más de 300 píxeles, muestra el botón. Si no, lo oculta.
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            boton.style.display = "block";
        } else {
            boton.style.display = "none";
        }
    }
}