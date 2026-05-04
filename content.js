// ==========================================
// V4 ARCHITECTURE: CONTENT.JS
// ==========================================
// This file stores all educational content in pure UTF-8 JSON structures.
// It avoids any HTML hardcoding and protects against text corruption.

const quizBankModule1 = [
    {
        text: "¿Qué es la programación?",
        options: [
            "El proceso de traducir ideas en instrucciones para una máquina",
            "Armar el hardware de una computadora",
            "Navegar por internet de forma segura",
            "Un idioma que solo hablan las inteligencias artificiales"
        ],
        correctAnswer: "El proceso de traducir ideas en instrucciones para una máquina"
    },
    {
        text: "Un programa informático es similar a...",
        options: [
            "Una receta de cocina detallada",
            "Un libro de historia antigua",
            "Un animal mágico de las montañas",
            "Una pintura abstracta"
        ],
        correctAnswer: "Una receta de cocina detallada"
    },
    {
        text: "¿Cuál es uno de los principales motivos por los que la programación importa hoy?",
        options: [
            "Automatizar tareas aburridas y repetitivas",
            "Aumentar el peso físico de las computadoras",
            "Gastar más electricidad",
            "Hacer que las máquinas sean más lentas"
        ],
        correctAnswer: "Automatizar tareas aburridas y repetitivas"
    },
    {
        text: "¿Qué es un ejemplo en la vida real impulsado por código?",
        options: [
            "Las aplicaciones en tu teléfono móvil",
            "Una piedra en el río",
            "Una nube en el cielo",
            "Un árbol en el bosque"
        ],
        correctAnswer: "Las aplicaciones en tu teléfono móvil"
    },
    {
        text: "¿En qué idioma piensan y se comunican nativamente las computadoras?",
        options: [
            "Código binario (ceros y unos)",
            "Español",
            "Inglés",
            "Latín"
        ],
        correctAnswer: "Código binario (ceros y unos)"
    },
    {
        text: "¿Qué función cumple un lenguaje de programación?",
        options: [
            "Sirve como puente entre el lenguaje humano y el binario",
            "Traduce páginas web a otros idiomas",
            "Permite hablar con extraterrestres",
            "Enseña matemáticas básicas"
        ],
        correctAnswer: "Sirve como puente entre el lenguaje humano y el binario"
    },
    {
        text: "¿Por qué aprender Python específicamente?",
        options: [
            "Tiene una sintaxis limpia y fácil de leer",
            "Es el lenguaje más difícil de aprender",
            "Solo se usa para crear videojuegos",
            "Nadie más lo usa en la actualidad"
        ],
        correctAnswer: "Tiene una sintaxis limpia y fácil de leer"
    },
    {
        text: "En programación, ¿qué es una variable?",
        options: [
            "Una caja con etiqueta para guardar información",
            "Un error en el código",
            "Un componente de hardware",
            "Un virus informático"
        ],
        correctAnswer: "Una caja con etiqueta para guardar información"
    },
    {
        text: "¿Cuál es una regla válida para nombrar variables en Python?",
        options: [
            "No pueden tener espacios (se usa guion_bajo)",
            "Deben empezar siempre con un número",
            "Pueden tener símbolos como ! y @",
            "No importa si usas mayúsculas o minúsculas"
        ],
        correctAnswer: "No pueden tener espacios (se usa guion_bajo)"
    },
    {
        text: "Identifica el nombre de variable VÁLIDO en Python:",
        options: [
            "mi_variable",
            "1_variable",
            "mi variable",
            "variable@1"
        ],
        correctAnswer: "mi_variable"
    },
    {
        text: "¿Python es sensible a mayúsculas y minúsculas (ej. 'edad' y 'Edad' son distintas)?",
        options: [
            "Verdadero",
            "Falso",
            "Solo en los días impares",
            "Depende de la computadora"
        ],
        correctAnswer: "Verdadero"
    },
    {
        text: "El valor '\"Hola, Mundo\"' pertenece a qué tipo de dato básico?",
        options: [
            "Cadena de texto (String)",
            "Entero (Integer)",
            "Flotante (Float)",
            "Booleano (Boolean)"
        ],
        correctAnswer: "Cadena de texto (String)"
    },
    {
        text: "El valor '42' pertenece a qué tipo de dato básico?",
        options: [
            "Entero (Integer)",
            "Flotante (Float)",
            "Cadena de texto (String)",
            "Booleano (Boolean)"
        ],
        correctAnswer: "Entero (Integer)"
    },
    {
        text: "El valor '3.14' pertenece a qué tipo de dato básico?",
        options: [
            "Flotante (Float)",
            "Entero (Integer)",
            "Cadena de texto (String)",
            "Booleano (Boolean)"
        ],
        correctAnswer: "Flotante (Float)"
    },
    {
        text: "El valor 'True' pertenece a qué tipo de dato básico?",
        options: [
            "Booleano (Boolean)",
            "Entero (Integer)",
            "Cadena de texto (String)",
            "Flotante (Float)"
        ],
        correctAnswer: "Booleano (Boolean)"
    },
    {
        text: "¿Cómo se llama el símbolo '=' en programación?",
        options: [
            "Operador de asignación",
            "Operador de matemática",
            "Símbolo de igualdad estricta",
            "Sumador"
        ],
        correctAnswer: "Operador de asignación"
    },
    {
        text: "¿Qué significa 'reasignar' una variable?",
        options: [
            "Darle un nuevo valor, borrando y reemplazando el antiguo",
            "Eliminar la variable para siempre",
            "Cambiar su nombre",
            "Sumar dos variables diferentes"
        ],
        correctAnswer: "Darle un nuevo valor, borrando y reemplazando el antiguo"
    },
    {
        text: "¿Qué instrucción usamos en Python para mostrar información en pantalla?",
        options: [
            "print()",
            "show()",
            "display()",
            "escribir()"
        ],
        correctAnswer: "print()"
    },
    {
        text: "Código: vidas = 3; vidas = 2; print(vidas). ¿Qué mostrará en pantalla?",
        options: [
            "2",
            "3",
            "5",
            "vidas"
        ],
        correctAnswer: "2"
    },
    {
        text: "Código: nombre = 'Ana'; print('nombre'). ¿Qué mostrará en pantalla?",
        options: [
            "nombre",
            "Ana",
            "Un error",
            "Nada"
        ],
        correctAnswer: "nombre"
    }
];

const labBankModule1 = [
    {
        id: 1,
        title: "Impresión Básica",
        instruction: "Usa la función <code>print()</code> para mostrar la palabra <strong>Hola</strong> en la consola.",
        starterCode: "# Escribe tu código aquí\n",
        expectedOutput: "Hola",
        successMsg: "¡Excelente! Has logrado comunicarte con la consola.",
        errorMsg: "Recuerda usar print() y colocar el texto entre comillas respetando mayúsculas y minúsculas."
    },
    {
        id: 2,
        title: "Imprimiendo Números",
        instruction: "Imprime el número <strong>100</strong> en la consola. (Pista: los números no necesitan comillas).",
        starterCode: "# Imprime el número 100\n",
        expectedOutput: "100",
        successMsg: "¡Perfecto! Así se imprimen los números enteros.",
        errorMsg: "Asegúrate de imprimir el número exacto sin texto adicional."
    },
    {
        id: 3,
        title: "Mensajes Múltiples",
        instruction: "Escribe dos líneas de código usando <code>print()</code>. En la primera, imprime <strong>Inicio</strong>. En la segunda, imprime <strong>Fin</strong>.",
        starterCode: "print(\"Inicio\")\n# Agrega la siguiente instrucción\n",
        expectedOutput: "Inicio\nFin",
        successMsg: "¡Muy bien! Python ejecuta las instrucciones en orden, de arriba hacia abajo.",
        errorMsg: "Debes tener dos instrucciones print() separadas, y mostrar exactamente el texto requerido."
    },
    {
        id: 4,
        title: "Crear una Variable",
        instruction: "Crea una variable llamada <strong>mensaje</strong> y guárdale el texto <strong>Python</strong>. Luego, imprime esa variable.",
        starterCode: "# Crea la variable y luego usa print()\nmensaje = ",
        expectedOutput: "Python",
        successMsg: "¡Buen trabajo! Las variables guardan datos que puedes usar después.",
        errorMsg: "Asegúrate de crear la variable 'mensaje' y de imprimirla. Revisa las comillas del texto."
    },
    {
        id: 5,
        title: "Nombrar Variables (Reglas)",
        instruction: "Crea una variable cuyo nombre siga las buenas prácticas. Nómbrala <strong>mi_edad</strong>, asígnale el número <strong>25</strong> e imprímela.",
        starterCode: "# Recuerda: sin espacios y en minúsculas\n",
        expectedOutput: "25",
        successMsg: "¡Genial! Usar guiones bajos es la forma correcta de separar palabras en Python.",
        errorMsg: "Revisa el nombre de la variable (mi_edad) y verifica que estás asignando e imprimiendo el número 25."
    },
    {
        id: 6,
        title: "Sensibilidad a Mayúsculas",
        instruction: "Python distingue mayúsculas de minúsculas. Imprime el contenido de la variable <strong>Color</strong> (debe mostrar 'Rojo'). ¡No cambies la definición de la variable!",
        starterCode: "color = \"Azul\"\nColor = \"Rojo\"\n\n# Imprime la variable correcta aquí\n",
        expectedOutput: "Rojo",
        successMsg: "¡Correcto! 'color' y 'Color' son dos cajas totalmente diferentes.",
        errorMsg: "Estás imprimiendo la variable equivocada o un texto directo. Revisa la capitalización."
    },
    {
        id: 7,
        title: "Textos vs Variables",
        instruction: "Imprime la palabra <strong>nombre</strong> (como texto literal), y luego en la siguiente línea imprime la <strong>variable</strong> nombre.",
        starterCode: "nombre = \"Lucas\"\n\n# 1. Imprime el texto literal 'nombre'\n\n# 2. Imprime la variable nombre\n",
        expectedOutput: "nombre\nLucas",
        successMsg: "¡Excelente! Comprendes la diferencia entre usar comillas (texto literal) y no usarlas (variables).",
        errorMsg: "Revisa cuándo usar comillas y cuándo no. Deben aparecer dos líneas en la consola."
    },
    {
        id: 8,
        title: "Matemática Básica",
        instruction: "Puedes hacer matemáticas dentro de un print. Imprime el resultado de sumar <strong>10 + 5</strong>.",
        starterCode: "# Haz la suma dentro del print()\n",
        expectedOutput: "15",
        successMsg: "¡Matemáticas puras! Python calcula el resultado antes de mostrarlo.",
        errorMsg: "No uses comillas, deja que Python haga la suma directamente."
    },
    {
        id: 9,
        title: "Asignación Múltiple (Reasignar)",
        instruction: "Tienes una variable <strong>puntos</strong> con valor 10. Reasígnala para que ahora valga <strong>50</strong> y luego imprímela.",
        starterCode: "puntos = 10\n\n# Reasigna puntos a 50 aquí\n\n# Imprime puntos\n",
        expectedOutput: "50",
        successMsg: "¡Perfecto! El valor viejo (10) se borró y ahora la caja tiene el 50.",
        errorMsg: "Asegúrate de cambiar el valor de 'puntos' a 50 antes de imprimirla."
    },
    {
        id: 10,
        title: "Reasignación con Variables",
        instruction: "Tenemos dos variables. Reasigna el valor de <strong>caja2</strong> para que tenga el mismo valor que <strong>caja1</strong>. Luego imprime <strong>caja2</strong>.",
        starterCode: "caja1 = \"Tesoro\"\ncaja2 = \"Vacia\"\n\n# Reasigna caja2 usando caja1\n\n# Imprime caja2\n",
        expectedOutput: "Tesoro",
        successMsg: "¡Felicitaciones! Has pasado información de una variable a otra. ¡Has completado el laboratorio!",
        errorMsg: "Debes asignar caja2 = caja1, y luego imprimir caja2."
    }
];

const presentationData = [
    {
        type: 'title',
        title: 'Introducción a la<br><span class="highlight-gradient">Programación</span><br>con Python',
        subtitle: 'La base de la informática moderna'
    },
    {
        type: 'split',
        title: '¿Qué es la <span class="highlight">Programación?</span>',
        lead: 'La programación es el proceso creativo de traducir nuestras ideas e intenciones en instrucciones claras que una máquina puede ejecutar.',
        bullets: [
            { icon: 'fa-brain', text: 'Diseñar soluciones lógicas a problemas reales y cotidianos.' },
            { icon: 'fa-language', text: 'Escribir código utilizando un lenguaje específico, como Python.' },
            { icon: 'fa-bug', text: 'Probar, investigar y corregir errores de manera sistemática.' }
        ],
        visual: {
            type: 'code-window',
            code: 'def resolver_problema():\n    entender_el_problema()\n    disenar_solucion()\n    escribir_codigo()\n    return exito'
        }
    },
    {
        type: 'split-reverse',
        title: '¿Qué es un <span class="highlight">Programa Informático?</span>',
        lead: 'Un conjunto preciso y ordenado de instrucciones que le dice a una computadora exactamente qué acciones debe realizar para completar una tarea.',
        infoBox: {
            icon: 'fa-cake-candles',
            text: 'Imagina que es como una <strong>receta de cocina</strong>. Si sigues los pasos al pie de la letra y en el orden correcto, lograrás hornear un pastel perfecto. Un programa es simplemente una receta detallada escrita para una máquina.'
        },
        visual: {
            type: 'recipe-card',
            title: 'Programa: Preparar_Cafe.exe',
            steps: [
                'Moler los granos de café',
                'Calentar agua a 93°C',
                'Verter agua sobre el café',
                'Esperar 3 minutos pacientemente',
                'Servir en la taza favorita'
            ]
        }
    },
    {
        type: 'grid',
        title: 'Por qué la Programación <span class="highlight">Importa Hoy</span>',
        items: [
            { icon: 'fa-robot', title: 'Automatización', text: 'Delegar tareas aburridas y repetitivas a las máquinas para ahorrar nuestro valioso tiempo.' },
            { icon: 'fa-lightbulb', title: 'Innovación', text: 'Crear e inventar nuevas soluciones tecnológicas a problemas complejos del mundo moderno.' },
            { icon: 'fa-globe', title: 'Conectividad', text: 'Impulsar la infraestructura digital global que nos mantiene unidos e informados a la velocidad de la luz.' },
            { icon: 'fa-chart-line', title: 'Profesión', text: 'Es la habilidad con mayor demanda, crecimiento y futuro en la economía actual a nivel mundial.' }
        ]
    },
    {
        type: 'split',
        title: 'Ejemplos en la <span class="highlight">Vida Real</span>',
        lead: 'Prácticamente todo lo que hacemos en el mundo moderno está impulsado por código invisible.',
        bullets: [
            { icon: 'fa-mobile-screen', text: 'Las aplicaciones en tu teléfono móvil.' },
            { icon: 'fa-gamepad', text: 'Los videojuegos que disfrutas con tus amigos.' },
            { icon: 'fa-car', text: 'El sistema de navegación y seguridad de los automóviles.' }
        ],
        visual: {
            type: 'icon-display',
            icon: 'fa-code-branch'
        }
    },
    {
        type: 'section-title',
        title: 'Módulo 1',
        subtitle: 'Conceptos Básicos y Variables'
    },
    {
        type: 'split',
        title: '¿Qué es un <span class="highlight">Lenguaje de Programación?</span>',
        lead: 'Así como los humanos usamos español o inglés para comunicarnos entre nosotros, usamos lenguajes de programación para comunicarnos con las computadoras.',
        bullets: [
            { icon: 'fa-comments', text: 'Las computadoras solo entienden ceros y unos (código binario).' },
            { icon: 'fa-bridge', text: 'Un lenguaje de programación sirve como puente entre nuestro lenguaje humano y el binario.' }
        ],
        visual: {
            type: 'code-window',
            code: 'print("Hola, Computadora")\n# El lenguaje traduce esto a binario'
        }
    },
    {
        type: 'split-reverse',
        title: '¿Por qué aprender <span class="highlight">Python?</span>',
        lead: 'Python es actualmente uno de los lenguajes más populares y utilizados en todo el planeta.',
        bullets: [
            { icon: 'fa-book-open', text: 'Sintaxis limpia y muy fácil de leer, similar al idioma inglés.' },
            { icon: 'fa-layer-group', text: 'Increíblemente versátil: se usa en desarrollo web, inteligencia artificial y ciencia de datos.' },
            { icon: 'fa-users', text: 'Cuenta con una comunidad inmensa dispuesta a ayudar a los principiantes.' }
        ],
        visual: {
            type: 'icon-display',
            icon: 'fa-python'
        }
    },
    {
        type: 'split',
        title: '¿Qué es una <span class="highlight">Variable?</span>',
        lead: 'En programación, una variable es como una <strong>caja con una etiqueta</strong> donde podemos guardar información para usarla más adelante.',
        infoBox: {
            icon: 'fa-box-open',
            text: 'Piensa en una caja de mudanza. Le escribes "Libros" por fuera (el nombre de la variable) y metes tus libros dentro (el valor o dato).'
        },
        visual: {
            type: 'code-window',
            code: 'nombre = "Ismael"\nedad = 25\npuntuacion = 100\n\nprint(nombre)'
        }
    },
    {
        type: 'grid',
        title: 'Reglas para nombrar <span class="highlight">Variables</span>',
        items: [
            { icon: 'fa-check', title: 'Letras y números', text: 'Pueden contener letras, números y guiones bajos ( _ ).' },
            { icon: 'fa-xmark', title: 'Sin espacios', text: 'No pueden tener espacios. Usa guiones bajos: mi_variable.' },
            { icon: 'fa-xmark', title: 'No empezar con números', text: 'El nombre no puede comenzar con un número (1variable es inválido).' },
            { icon: 'fa-triangle-exclamation', title: 'Sensible a mayúsculas', text: 'Edad y edad son dos variables completamente diferentes.' }
        ]
    },
    {
        type: 'split',
        title: 'Tipos de <span class="highlight">Datos Básicos</span>',
        lead: 'Las variables pueden guardar diferentes tipos de información. En Python, los más comunes son:',
        bullets: [
            { icon: 'fa-font', text: '<strong>Cadenas de texto (String)</strong>: Palabras o frases. Siempre van entre comillas. Ej: "Hola"' },
            { icon: 'fa-hashtag', text: '<strong>Enteros (Integer)</strong>: Números enteros sin decimales. Ej: 42' },
            { icon: 'fa-calculator', text: '<strong>Flotantes (Float)</strong>: Números con decimales. Ej: 3.14' },
            { icon: 'fa-toggle-on', text: '<strong>Booleanos (Boolean)</strong>: Verdadero o Falso. Ej: True, False' }
        ],
        visual: {
            type: 'code-window',
            code: 'mensaje = "Bienvenidos al curso"\ncantidad_estudiantes = 30\npromedio_notas = 4.5\ncurso_activo = True'
        }
    },
    {
        type: 'split-reverse',
        title: 'Asignación y <span class="highlight">Reasignación</span>',
        lead: 'El símbolo igual (=) se llama <strong>operador de asignación</strong>. Su trabajo es tomar lo que está a la derecha y guardarlo en la variable de la izquierda.',
        infoBox: {
            icon: 'fa-rotate-right',
            text: 'Las variables se llaman "variables" porque su contenido puede cambiar. Si le asignas un nuevo valor, el valor antiguo se borra y es reemplazado.'
        },
        visual: {
            type: 'code-window',
            code: '# Asignación inicial\nvidas = 3\nprint(vidas)  # Muestra: 3\n\n# Reasignación\nvidas = 2\nprint(vidas)  # Muestra: 2'
        }
    },
    {
        type: 'split',
        title: 'Imprimiendo en <span class="highlight">Pantalla</span>',
        lead: 'Para ver el resultado de nuestro código, necesitamos decirle a Python que lo muestre. Para esto usamos la instrucción <strong>print()</strong>.',
        bullets: [
            { icon: 'fa-desktop', text: 'Es la forma principal de que nuestro programa se comunique con nosotros.' },
            { icon: 'fa-plus', text: 'Podemos imprimir texto directo, o el valor guardado dentro de una variable.' }
        ],
        visual: {
            type: 'code-window',
            code: 'nombre = "Ana"\n\n# Imprime un texto directo\nprint("Hola Mundo")\n\n# Imprime la variable\nprint(nombre)'
        }
    },
    {
        type: 'quiz',
        moduleId: 'module1Bank',
        title: 'Quiz del Módulo 1',
        subtitle: 'Demuestra lo que has aprendido sobre programación y variables.'
    },
    {
        type: 'lab',
        title: 'Laboratorio Interactivo',
        subtitle: 'Es hora de escribir tu propio código Python.'
    },
    {
        type: 'grid',
        title: 'Operadores <span class="highlight">Aritméticos</span>',
        items: [
            { icon: 'fa-plus', title: 'Suma (+)', text: 'Suma dos valores. Ej: 5 + 3 = 8' },
            { icon: 'fa-minus', title: 'Resta (-)', text: 'Resta el segundo valor del primero. Ej: 10 - 4 = 6' },
            { icon: 'fa-xmark', title: 'Multiplicación (*)', text: 'Multiplica dos valores. Ej: 4 * 2 = 8' },
            { icon: 'fa-divide', title: 'División (/)', text: 'Divide el primero por el segundo. Ej: 10 / 2 = 5.0' },
            { icon: 'fa-percent', title: 'Módulo (%)', text: 'Devuelve el resto exacto de una división. Ej: 10 % 3 = 1' }
        ]
    },
    {
        type: 'grid',
        title: 'Operadores de <span class="highlight">Comparación</span>',
        items: [
            { icon: 'fa-equals', title: 'Igual a (==)', text: 'Compara si dos valores son idénticos. Ej: 5 == 5 (True)' },
            { icon: 'fa-not-equal', title: 'Distinto de (!=)', text: 'Verifica si son diferentes. Ej: 5 != 3 (True)' },
            { icon: 'fa-greater-than', title: 'Mayor que (>)', text: 'Ej: 10 > 5 (True)' },
            { icon: 'fa-less-than', title: 'Menor que (<)', text: 'Ej: 2 < 8 (True)' },
            { icon: 'fa-greater-than-equal', title: 'Mayor o igual (>=)', text: 'Ej: 18 >= 18 (True)' },
            { icon: 'fa-less-than-equal', title: 'Menor o igual (<=)', text: 'Ej: 4 <= 10 (True)' }
        ]
    },
    {
        type: 'split',
        title: 'Operadores Lógicos: <span class="highlight">AND y OR</span>',
        lead: 'Permiten combinar múltiples comparaciones para tomar decisiones más complejas.',
        bullets: [
            { icon: 'fa-link', text: '<strong>AND (Y)</strong>: Todas las condiciones deben ser verdaderas para que el resultado sea True.' },
            { icon: 'fa-code-branch', text: '<strong>OR (O)</strong>: Basta con que una sola condición sea verdadera para que el resultado sea True.' }
        ],
        visual: {
            type: 'truth-table'
        }
    },
    {
        type: 'split-reverse',
        title: 'Operador Lógico <span class="highlight">NOT</span>',
        lead: 'Invierte el valor lógico de una condición. Si es True, lo convierte en False y viceversa.',
        infoBox: {
            icon: 'fa-rotate-left',
            text: '¡Ponte a prueba! Pasa el mouse sobre las tarjetas para revelar las respuestas de estos desafíos mentales.'
        },
        visual: {
            type: 'mental-challenges'
        }
    },
    {
        type: 'split',
        title: 'Python usando <span class="highlight">Operadores</span>',
        lead: 'Veamos cómo se combinan la matemática y la lógica en código real.',
        bullets: [
            { icon: 'fa-bolt', text: 'Los operadores devuelven nuevos valores numéricos o booleanos (True/False).' },
            { icon: 'fa-box', text: 'Puedes guardar el resultado de cualquier operación directamente en una variable.' }
        ],
        visual: {
            type: 'code-window',
            code: 'edad = 20\ntiene_licencia = True\n\n# Comparación matemática\nes_mayor = edad >= 18\n\n# Lógica combinada\npuede_conducir = es_mayor and tiene_licencia\n\nprint(puede_conducir)  # Muestra: True'
        }
    }
];
