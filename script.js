const levels = [
    {
        tag: "Misión 1 • Fundamentos de Python (Variables y print)",
        title: "Guarda un nombre y saluda en consola",
        desc: "Crea la variable 'nombre' con tu texto y muéstrala usando la función print().",
        hint: "Orden:\n1. nombre = 'Alex'\n2. print('Hola', nombre)",
        workspaceName: "🖥️ Consola Estándar (stdout)",
        initialEmoji: "💬",
        chips: [
            "print('Hola', nombre)",
            "nombre = 'Alex'",
            "console.log(nombre)"
        ],
        solution: [
            "nombre = 'Alex'",
            "print('Hola', nombre)"
        ],
        explanation: "En Python no necesitas palabras clave como 'var' o 'local' para crear variables: basta con escribir nombre = 'Alex'.",
        applyVisual: (el, status) => {
            el.textContent = "👋";
            el.style.background = "#16a34a";
            status.textContent = "Salida: Hola Alex";
        }
    },
    {
        tag: "Misión 2 • Condicionales (if / else)",
        title: "Verifica si el jugador ganó la partida",
        desc: "Revisa si 'vidas > 0' (con dos puntos ':') e imprime '¡Sigues jugando!' con 4 espacios de indentación.",
        hint: "Orden:\n1. if vidas > 0:\n2.     print('¡Sigues jugando!')",
        workspaceName: "🧠 Lógica de Control Python",
        initialEmoji: "❤️",
        chips: [
            "    print('¡Sigues jugando!')",
            "if vidas > 0:",
            "if vidas > 0 then"
        ],
        solution: [
            "if vidas > 0:",
            "    print('¡Sigues jugando!')"
        ],
        explanation: "A diferencia de otros lenguajes que usan llaves o 'then', Python usa dos puntos ':' y sangría (indentación).",
        applyVisual: (el, status) => {
            el.textContent = "🏆";
            el.style.background = "#eab308";
            status.textContent = "Condición True: ¡Sigues jugando!";
        }
    },
    {
        tag: "Misión 3 • Librería Turtle (Ciclo for)",
        title: "Dibuja un cuadrado con la tortuga",
        desc: "Importa turtle, usa un ciclo 'for i in range(4):' y adentro haz que avance 100 pasos y gire 90 grados.",
        hint: "Orden:\n1. import turtle\n2. for i in range(4):\n3.     turtle.forward(100)\n4.     turtle.right(90)",
        workspaceName: "🐢 Lienzo de Turtle Graphics",
        initialEmoji: "🐢",
        chips: [
            "    turtle.right(90)",
            "for i in range(4):",
            "import turtle",
            "    turtle.forward(100)"
        ],
        solution: [
            "import turtle",
            "for i in range(4):",
            "    turtle.forward(100)",
            "    turtle.right(90)"
        ],
        explanation: "Un cuadrado tiene 4 lados iguales y 4 giros de 90 grados. El ciclo 'for' evita repetir las mismas líneas 4 veces.",
        applyVisual: (el, status) => {
            el.textContent = "🟩";
            el.classList.add("stage-square");
            status.textContent = "Turtle: Cuadrado dibujado (4 x 90°)";
        }
    },
    {
        tag: "Misión 4 • Librería Turtle (Color y Relleno)",
        title: "Dibuja un círculo rojo relleno",
        desc: "Elige el color 'red', inicia el relleno con begin_fill(), dibuja circle(50) y termina con end_fill().",
        hint: "Orden:\n1. turtle.color('red')\n2. turtle.begin_fill()\n3. turtle.circle(50)\n4. turtle.end_fill()",
        workspaceName: "🎨 Turtle Graphics (Relleno)",
        initialEmoji: "⭕",
        chips: [
            "turtle.end_fill()",
            "turtle.circle(50)",
            "turtle.color('red')",
            "turtle.begin_fill()"
        ],
        solution: [
            "turtle.color('red')",
            "turtle.begin_fill()",
            "turtle.circle(50)",
            "turtle.end_fill()"
        ],
        explanation: "Para rellenar cualquier figura en Turtle, siempre debes encerrar el trazo entre begin_fill() y end_fill().",
        applyVisual: (el, status) => {
            el.textContent = "🔴";
            el.classList.add("stage-circle");
            status.textContent = "Turtle: Círculo relleno de color rojo";
        }
    },
    {
        tag: "Misión 5 • Librería Pygame (Ventana)",
        title: "Inicializa Pygame y crea la ventana del juego",
        desc: "Importa pygame, inicializa sus módulos con pygame.init() y crea una pantalla de 800x600.",
        hint: "Orden:\n1. import pygame\n2. pygame.init()\n3. ventana = pygame.display.set_mode((800, 600))",
        workspaceName: "🎮 Pygame Display (800x600)",
        initialEmoji: "🖥️",
        chips: [
            "ventana = pygame.display.set_mode((800, 600))",
            "import pygame",
            "pygame.init()",
            "pygame.quit()"
        ],
        solution: [
            "import pygame",
            "pygame.init()",
            "ventana = pygame.display.set_mode((800, 600))"
        ],
        explanation: "Todo videojuego en Pygame comienza llamando a pygame.init() y definiendo el tamaño de la ventana con display.set_mode().",
        applyVisual: (el, status) => {
            el.textContent = "🕹️";
            el.classList.add("stage-pygame");
            status.textContent = "Ventana Pygame creada: 800 x 600 px";
        }
    },
    {
        tag: "Misión 6 • Librería Pygame (Movimiento Rect)",
        title: "Mueve al personaje hacia la derecha",
        desc: "Crea un rectángulo con pygame.Rect, súmale 5 píxeles a 'jugador.x' y actualiza la pantalla con display.flip().",
        hint: "Orden:\n1. jugador = pygame.Rect(100, 200, 50, 50)\n2. jugador.x += 5\n3. pygame.display.flip()",
        workspaceName: "👾 Game Loop • Pygame Rect",
        initialEmoji: "👾",
        chips: [
            "pygame.display.flip()",
            "jugador = pygame.Rect(100, 200, 50, 50)",
            "jugador.x += 5",
            "jugador.y -= 5"
        ],
        solution: [
            "jugador = pygame.Rect(100, 200, 50, 50)",
            "jugador.x += 5",
            "pygame.display.flip()"
        ],
        explanation: "En Pygame, aumentar la coordenada X mueve al personaje a la derecha, y display.flip() dibuja el nuevo fotograma.",
        applyVisual: (el, status) => {
            el.textContent = "🚀";
            el.style.background = "#2563eb";
            el.classList.add("stage-move");
            status.textContent = "jugador.x += 5 • Fotograma actualizado";
        }
    }
];

let currentIdx = 0;
let xp = 0;
let selectedLines = new Array();

const levelDisplay = document.getElementById("level-display");
const xpDisplay = document.getElementById("xp-display");
const missionTag = document.getElementById("mission-tag");
const missionTitle = document.getElementById("mission-title");
const missionDesc = document.getElementById("mission-desc");
const workspaceLabel = document.getElementById("workspace-label");
const visualStage = document.getElementById("visual-stage");
const partStatus = document.getElementById("part-status");
const outputConsole = document.getElementById("output-console");
const codeBank = document.getElementById("code-bank");
const scriptArea = document.getElementById("script-area");

const clearBtn = document.getElementById("clear-btn");
const runBtn = document.getElementById("run-btn");
const hintBtn = document.getElementById("hint-btn");
const winModal = document.getElementById("win-modal");
const winExplanation = document.getElementById("win-explanation");
const nextBtn = document.getElementById("next-btn");
function loadMission(idx) {
    currentIdx = idx;
    const m = levels[idx];
    selectedLines = new Array();

    levelDisplay.textContent = idx + 1;
    missionTag.textContent = m.tag;
    missionTitle.textContent = m.title;
    missionDesc.textContent = m.desc;
    workspaceLabel.textContent = m.workspaceName;

    visualStage.className = "visual-stage";
    visualStage.style = "";
    visualStage.textContent = m.initialEmoji;
    partStatus.textContent = "Esperando ejecución...";
    logOutput(">>> Intérprete Python 3 listo...", false);
    winModal.classList.add("hidden");

    codeBank.innerHTML = "";
    m.chips.forEach(lineText => {
        const btn = document.createElement("button");
        btn.className = "code-chip";
        btn.textContent = `+  ${lineText}`;
        btn.addEventListener("click", () => {
            selectedLines.push(lineText);
            renderScriptArea();
        });
        codeBank.appendChild(btn);
    });

    renderScriptArea();
}

function renderScriptArea() {
    scriptArea.innerHTML = "";

    if (selectedLines.length === 0) {
        scriptArea.innerHTML = `<div class="empty-msg">Haz clic en las piezas de arriba para agregarlas aquí...</div>`;
        return;
    }

    selectedLines.forEach((line, index) => {
        const row = document.createElement("div");
        row.className = "script-line";
        row.innerHTML = `
            <div><span class="line-num">${index + 1}</span>${line}</div>
            <button class="remove-line" title="Quitar línea">✖</button>
        `;
        row.querySelector(".remove-line").addEventListener("click", () => {
            selectedLines.splice(index, 1);
            renderScriptArea();
        });
        scriptArea.appendChild(row);
    });
}

function logOutput(msg, isError) {
    outputConsole.textContent = msg;
    outputConsole.className = isError ? "output-console output-error" : "output-console";
}

runBtn.addEventListener("click", () => {
    const m = levels[currentIdx];

    if (selectedLines.length === 0) {
        logOutput(">>> SyntaxError: El archivo main.py está vacío.", true);
        return;
    }

    const isCorrect =
        selectedLines.length === m.solution.length &&
        selectedLines.every((val, i) => val === m.solution[i]);

    if (isCorrect) {
        m.applyVisual(visualStage, partStatus);
        xp += 100;
        xpDisplay.textContent = xp;
        logOutput(">>> ✅ Proceso finalizado con código de salida 0 (Sin errores).", false);

        setTimeout(() => {
            winExplanation.textContent = m.explanation;
            nextBtn.textContent = currentIdx < levels.length - 1 ? "Siguiente Misión ➔" : "🐍 Reiniciar Curso";
            winModal.classList.remove("hidden");
        }, 900);
    } else {
        logOutput(">>> ❌ IndentationError / LogicError: Revisa el orden de tus líneas.", true);
    }
});

clearBtn.addEventListener("click", () => {
    selectedLines = new Array();
    renderScriptArea();
    logOutput(">>> Editor limpiado.", false);
});

hintBtn.addEventListener("click", () => {
    alert("💡 Pista Python:\n\n" + levels[currentIdx].hint);
});

nextBtn.addEventListener("click", () => {
    if (currentIdx < levels.length - 1) {
        loadMission(currentIdx + 1);
    } else {
        xp = 0;
        xpDisplay.textContent = 0;
        loadMission(0);
    }
});

loadMission(0);
