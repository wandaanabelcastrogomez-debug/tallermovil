
const reparaciones = [
{
    categoria: "Diagnóstico",
    icono: "🔍",
    titulo: "Cómo diagnosticar un celular",
    descripcion: "Aprende a identificar el problema antes de cambiar piezas.",
    herramientas: [
        "Iluminación adecuada.",
        "Cable y cargador compatibles.",
        "Computadora para pruebas cuando sea necesario."
    ],
    pasos: [
        "Identifica la marca y el modelo exacto del teléfono.",
        "Pregunta qué ocurrió antes de que apareciera la falla.",
        "Comprueba si el teléfono enciende, vibra o emite sonidos.",
        "Prueba un cargador y cable compatibles que funcionen correctamente.",
        "Revisa la pantalla, los botones, el sonido y las conexiones externas.",
        "Anota todos los síntomas y las pruebas realizadas.",
        "Decide si necesitas una revisión interna especializada."
    ],
    comprobacion: "Repite las pruebas relacionadas con el problema original y confirma si el síntoma continúa.",
    advertencia: "No abras un equipo mojado, caliente o con una batería hinchada."
},
{
    categoria: "Pantalla",
    icono: "📱",
    titulo: "Pantalla rota o sin imagen",
    descripcion: "Aprende a diagnosticar pantallas rotas, problemas de imagen y fallas táctiles antes de realizar una reparación.",

    herramientas: [
        "Protección ocular.",
        "Guantes adecuados para manipulación de componentes.",
        "Iluminación de trabajo.",
        "Herramientas plásticas de apertura.",
        "Destornilladores de precisión.",
        "Pieza de repuesto compatible con el modelo exacto.",
        "Manual técnico del fabricante."
    ],

    pasos: [
        "Identifica la marca y el modelo exacto del celular.",
        "Pregunta al cliente si el teléfono recibió golpes, presión o contacto con líquidos.",
        "Comprueba si el teléfono enciende mediante sonidos, vibraciones o notificaciones.",
        "Observa cuidadosamente la pantalla y busca grietas, manchas, líneas o zonas oscuras.",
        "Comprueba si la imagen aparece correctamente o si la pantalla permanece negra.",
        "Si la imagen funciona, prueba el táctil en diferentes zonas de la pantalla.",
        "Revisa si el problema puede estar relacionado con el brillo o la configuración del equipo.",
        "Consulta el manual de reparación específico del fabricante.",
        "Antes de desmontar el equipo, identifica los riesgos relacionados con la batería y los componentes internos.",
        "La desconexión de la batería y el reemplazo del módulo deben realizarse siguiendo el procedimiento técnico del fabricante.",
        "Utiliza únicamente una pantalla compatible con el modelo y la versión del teléfono.",
        "Solicita asistencia técnica especializada si hay daños internos, cables deteriorados o componentes afectados."
    ],

    comprobacion: "Antes de cerrar el equipo, comprueba la imagen, los colores, el brillo, el funcionamiento táctil en toda la superficie, la cámara frontal y los sensores. Verifica también que no aparezcan líneas o parpadeos.",

    advertencia: "No fuerces la pantalla ni introduzcas herramientas profundamente. Una batería de litio puede incendiarse si se perfora o se daña. Si está hinchada, caliente o deformada, detén el trabajo y busca asistencia especializada."
},
{
    categoria: "Batería",
    icono: "🔋",
    titulo: "Batería se descarga rápido o está dañada",
    descripcion: "Aprende a reconocer problemas de batería, identificar señales de deterioro y realizar comprobaciones básicas.",

    herramientas: [
        "Cargador compatible y en buen estado.",
        "Cable de carga compatible.",
        "Acceso a los ajustes del teléfono.",
        "Información del estado de batería, si está disponible.",
        "Iluminación adecuada para observar el equipo.",
        "Manual técnico del fabricante."
    ],

    pasos: [
        "Identifica la marca y el modelo exacto del celular.",
        "Pregunta si la batería se descarga rápidamente, se apaga sola o tarda demasiado en cargar.",
        "Comprueba si el teléfono presenta calentamiento anormal.",
        "Observa si la carcasa o la pantalla están levantadas, lo que podría indicar una batería hinchada.",
        "Revisa en los ajustes qué aplicaciones consumen más batería.",
        "Comprueba si el brillo está demasiado alto o si hay aplicaciones funcionando en segundo plano.",
        "Prueba un cargador y cable compatibles que funcionen correctamente.",
        "Revisa si el teléfono pierde señal constantemente, ya que esto puede aumentar el consumo.",
        "Consulta el estado de la batería mediante las herramientas oficiales del fabricante, si están disponibles.",
        "Si el problema continúa, solicita una evaluación técnica para determinar si es necesario reemplazar la batería.",
        "El reemplazo debe realizarse siguiendo el manual técnico del modelo y utilizando una pieza compatible."
    ],

    comprobacion: "Después de una reparación realizada por un técnico capacitado, comprueba que el teléfono carga correctamente, que el porcentaje aumenta de manera estable y que no presenta calentamiento anormal.",

    advertencia: "Nunca perfores, dobles, aplastes ni calientes una batería. Si está hinchada, dañada o demasiado caliente, no la cargues ni intentes retirarla por la fuerza. Busca asistencia técnica especializada."
},
{
    categoria: "Carga",
    icono: "🔌",
    titulo: "Celular no quiere cargar: diagnóstico del centro de carga",
    descripcion: "Aprende a identificar problemas de cable, cargador, puerto de carga y posibles fallas internas.",

    herramientas: [
        "Cable compatible en buen estado.",
        "Adaptador de corriente compatible.",
        "Iluminación adecuada.",
        "Lupa para inspección visual.",
        "Manual técnico del fabricante.",
        "Equipo de diagnóstico apropiado, utilizado por personal capacitado."
    ],

    pasos: [
        "Identifica la marca y el modelo exacto del celular.",
        "Pregunta si el teléfono dejó de cargar repentinamente o si la falla apareció poco a poco.",
        "Comprueba que el tomacorriente funcione correctamente.",
        "Prueba otro cable compatible que se encuentre en buen estado.",
        "Prueba otro adaptador de corriente compatible.",
        "Reinicia el teléfono y observa si reconoce el cargador.",
        "Inspecciona visualmente el puerto de carga para detectar suciedad, corrosión o daños.",
        "Comprueba si el conector está flojo o presenta movimientos anormales.",
        "No introduzcas agujas, clips ni objetos metálicos para limpiar el puerto.",
        "Si las pruebas externas no solucionan el problema, solicita una revisión técnica del puerto y del circuito de carga.",
        "El reemplazo del centro de carga debe realizarse siguiendo el manual técnico del modelo."
    ],

    comprobacion: "Comprueba que el teléfono reconoce el cargador, que el porcentaje de batería aumenta y que no presenta calentamiento anormal ni interrupciones de carga.",

    advertencia: "No manipules el puerto mientras el teléfono esté conectado a la corriente. No introduzcas objetos metálicos ni apliques líquidos. Las reparaciones internas deben realizarlas personas capacitadas."
},
{
    categoria: "Software",
    icono: "⚙️",
    titulo: "Celular lento, bloqueado o con fallas de software",
    descripcion: "Aprende a identificar problemas del sistema operativo, aplicaciones que fallan y teléfonos que se reinician solos.",

    herramientas: [
        "Computadora con conexión a internet.",
        "Cable USB compatible.",
        "Acceso a los ajustes del teléfono.",
        "Copia de seguridad de los datos importantes.",
        "Conexión Wi-Fi estable.",
        "Herramientas oficiales del fabricante."
    ],

    pasos: [
        "Identifica la marca y el modelo exacto del teléfono.",
        "Pregunta qué sucede: lentitud, bloqueos, reinicios o aplicaciones que no abren.",
        "Reinicia el teléfono normalmente.",
        "Comprueba cuánto espacio de almacenamiento queda disponible.",
        "Revisa qué aplicaciones consumen más memoria y batería.",
        "Actualiza las aplicaciones desde la tienda oficial.",
        "Comprueba si existe una actualización oficial del sistema.",
        "Verifica si el problema comenzó después de instalar alguna aplicación.",
        "Si una aplicación provoca fallas, consulta las opciones oficiales para actualizarla o desinstalarla.",
        "Si el teléfono continúa fallando, consulta el soporte oficial del fabricante.",
        "Antes de realizar un restablecimiento de fábrica, guarda fotografías, contactos y documentos.",
        "Realiza procedimientos avanzados únicamente siguiendo las instrucciones oficiales del fabricante."
    ],

    comprobacion: "Comprueba que el teléfono enciende normalmente, abre las aplicaciones, responde correctamente y no presenta bloqueos ni reinicios inesperados.",

    advertencia: "No instales programas de origen desconocido ni firmware de modelos diferentes. Un restablecimiento de fábrica puede borrar todos los datos del teléfono. Realiza una copia de seguridad antes."
},
{
    categoria: "Audio",
    icono: "🔊",
    titulo: "Celular sin sonido: altavoz, micrófono y auricular",
    descripcion: "Aprende a identificar problemas de sonido durante llamadas, reproducción de música y grabaciones.",

    herramientas: [
        "Audífonos compatibles.",
        "Otro teléfono para realizar pruebas.",
        "Acceso a la aplicación de llamadas.",
        "Aplicación de grabadora de voz.",
        "Iluminación adecuada.",
        "Manual técnico del fabricante."
    ],

    pasos: [
        "Identifica la marca y el modelo exacto del celular.",
        "Pregunta si el problema ocurre durante llamadas, videos, música o grabaciones.",
        "Comprueba que el volumen multimedia y de llamadas no esté silenciado.",
        "Desactiva temporalmente Bluetooth para descartar que el sonido esté conectado a otro dispositivo.",
        "Reproduce un video o una canción para probar el altavoz.",
        "Realiza una llamada para comprobar el auricular superior.",
        "Activa el altavoz durante una llamada y comprueba si se escucha correctamente.",
        "Abre la grabadora de voz y realiza una prueba del micrófono.",
        "Comprueba si las aplicaciones tienen permiso para utilizar el micrófono.",
        "Reinicia el teléfono y repite las pruebas.",
        "Si continúa la falla, solicita una revisión técnica de los altavoces, micrófonos y conexiones internas."
    ],

    comprobacion: "Realiza una llamada, reproduce música, graba una nota de voz y prueba el altavoz. Comprueba que el sonido sea claro y que el micrófono registre correctamente la voz.",

    advertencia: "No introduzcas agujas, líquidos ni objetos puntiagudos en las rejillas del altavoz o micrófono. Las reparaciones internas deben realizarse con herramientas adecuadas."
},
{
    categoria: "Diagnóstico",
    icono: "💧",
    titulo: "Celular mojado: qué hacer y cómo evitar daños",
    descripcion: "Aprende cómo actuar cuando un teléfono entra en contacto con agua u otros líquidos.",

    herramientas: [
        "Paño suave y seco.",
        "Superficie limpia y seca.",
        "Servicio técnico especializado.",
        "Manual del fabricante."
    ],

    pasos: [
        "Retira inmediatamente el teléfono del contacto con el líquido, si puedes hacerlo sin riesgo.",
        "No conectes el teléfono al cargador.",
        "Si sigue encendido, apágalo si puedes hacerlo de forma segura.",
        "Retira la funda y los accesorios externos.",
        "Seca suavemente el exterior con un paño limpio.",
        "No agites el teléfono para intentar sacar el agua.",
        "No utilices arroz, secadores, hornos ni fuentes de calor.",
        "No introduzcas objetos en el puerto de carga.",
        "No intentes encenderlo para comprobar si todavía funciona.",
        "Llévalo a un servicio técnico para una inspección interna.",
        "Solicita una evaluación de la batería, los conectores y los componentes afectados."
    ],

    comprobacion: "La inspección interna, las pruebas eléctricas y la comprobación de encendido deben realizarlas técnicos capacitados después de evaluar los daños.",

    advertencia: "No cargues ni enciendas un teléfono mojado. Si se calienta, humea, se hincha o presenta deformaciones, aléjate y busca ayuda especializada."
},
{
    categoria: "Diagnóstico",
    icono: "🧰",
    titulo: "Herramientas profesionales para reparar celulares",
    descripcion: "Conoce las herramientas básicas de un taller de reparación, sus funciones y cómo utilizarlas correctamente.",

    herramientas: [
        "Destornilladores de precisión: para retirar tornillos pequeños.",
        "Púas plásticas: para separar cuidadosamente las piezas.",
        "Espátulas plásticas: para desconectar componentes sin utilizar metal.",
        "Pinzas de precisión: para manipular piezas pequeñas.",
        "Ventosa: para ayudar a levantar pantallas compatibles.",
        "Pulsera o tapete antiestático: para reducir el riesgo de descargas electrostáticas.",
        "Lámpara de iluminación: para observar los componentes.",
        "Lupa: para examinar conectores y piezas pequeñas.",
        "Multímetro: para realizar mediciones eléctricas cuando se tiene capacitación.",
        "Protección ocular: para proteger los ojos durante el trabajo."
    ],

    pasos: [
        "Organiza todas las herramientas antes de comenzar.",
        "Identifica cada herramienta y aprende para qué sirve.",
        "Selecciona el destornillador adecuado para cada tornillo.",
        "Utiliza herramientas plásticas para las aperturas que lo permitan.",
        "Coloca los tornillos en un organizador para evitar perderlos.",
        "Trabaja sobre una superficie limpia, estable y bien iluminada.",
        "Utiliza protección contra descargas electrostáticas cuando corresponda.",
        "Practica primero con equipos de entrenamiento que no estén en uso.",
        "Aprende a utilizar el multímetro con ejercicios de baja tensión y supervisión.",
        "Consulta el manual técnico antes de desmontar cualquier teléfono.",
        "Limpia y guarda las herramientas después de terminar."
    ],

    comprobacion: "Debes poder reconocer las herramientas, explicar su función y seleccionar correctamente las necesarias para una práctica básica.",

    advertencia: "No utilices herramientas metálicas para manipular baterías. La microsoldadura, el uso de calor y las reparaciones eléctricas requieren capacitación, ventilación y equipo especializado."
},

];

const lista = document.getElementById("lista-reparaciones");
const buscador = document.getElementById("buscar");
const categoria = document.getElementById("categoria");

function mostrarReparaciones() {
    const texto = buscador.value.toLowerCase().trim();
    const filtro = categoria.value;

    const resultados = reparaciones.filter(function(r) {
        const coincideCategoria =
            filtro === "Todas" || r.categoria === filtro;

        const coincideTexto =
            (r.titulo + " " + r.descripcion + " " + r.categoria)
            .toLowerCase().includes(texto);

        return coincideCategoria && coincideTexto;
    });

    lista.innerHTML = "";

    if (resultados.length === 0) {
        lista.innerHTML = "<p>No se encontraron reparaciones.</p>";
        return;
    }

    resultados.forEach(function(r) {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta guia";

        tarjeta.innerHTML = `
            <div>${r.icono}</div>
            <small>${r.categoria}</small>
            <h3>${r.titulo}</h3>
            <p>${r.descripcion}</p>
            <button>Ver explicación completa →</button>
        `;

        tarjeta.querySelector("button").addEventListener("click", function() {
            abrirGuia(r);
        });

        lista.appendChild(tarjeta);
    });
}

function abrirGuia(r) {
    document.getElementById("titulo-guia").textContent = r.titulo;
    document.getElementById("descripcion-guia").textContent = r.descripcion;
    document.getElementById("comprobacion").textContent = r.comprobacion;
    document.getElementById("advertencia").textContent = r.advertencia;

    const herramientas = document.getElementById("herramientas");
    const procedimiento = document.getElementById("procedimiento");

    herramientas.innerHTML = "";
    procedimiento.innerHTML = "";

    r.herramientas.forEach(function(item) {
        const li = document.createElement("li");
        li.textContent = item;
        herramientas.appendChild(li);
    });

    r.pasos.forEach(function(item) {
        const li = document.createElement("li");
        li.textContent = item;
        procedimiento.appendChild(li);
    });

    const detalle = document.getElementById("detalle");
    detalle.classList.remove("oculto");
    detalle.scrollIntoView({ behavior: "smooth" });
}

buscador.addEventListener("input", mostrarReparaciones);
categoria.addEventListener("change", mostrarReparaciones);

document.getElementById("cerrar").addEventListener("click", function() {
    document.getElementById("detalle").classList.add("oculto");
});

mostrarReparaciones();
