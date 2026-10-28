// Datos extraidos del informe (Informe_Algoritmos_Reemplazo_Paginas_v3.docx)
const DATOS = {
 "algoritmos": [
  {
   "n": 1,
   "nombre": "FIFO (primera en entrar, primera en salir)",
   "corto": "FIFO",
   "criterio": "Sale la página que lleva más tiempo en memoria",
   "dato": "Orden de llegada",
   "debil": "Expulsa páginas que aún se usan",
   "que_hace": [
    "El FIFO mantiene el orden de llegada de las páginas a memoria. Cuando se llenan los marcos reemplaza la que lleva más tiempo residente, sin considerar cuántas veces se usó ni cuándo fue su último acceso (Carretero et al., 2001, p. 202). Por eso puede implementarse con una simple cola y su costo de decisión es bajo. Su debilidad es que una página antigua puede seguir siendo muy útil y, aun así, ser expulsada. Una explicación en video con ejemplos se encuentra en Gate Smashers (2018b).",
    "En el simulador la cola se representa con el orden circular de los marcos. Al cargar una página nueva se agrega al final y, cuando se necesita una víctima, se toma la cabeza de la cola. El algoritmo no usa los bits R ni M para decidir."
   ],
   "lectura": [
    "El FIFO terminó con 16 fallos, siete más que el Óptimo. La causa se ve en el bloque 2: en el paso 9 expulsó la página 3 porque era la más antigua, aunque se había usado en los pasos 5 y 6, y el paso 10 volvió a pedirla y falló. Como los aciertos no cambian el orden de la cola, el FIFO no premia a las páginas que se reutilizan.",
    "En el bloque 3, el recorrido de cuatro páginas con tres marcos, falló en cuatro de los cinco pasos. Escribió una vez a disco, cuando salió la página 6 modificada en el paso 22. Para explicarlo en clase basta recordar que el FIFO solo mira cuándo entró cada página y nunca si se sigue usando."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que FIFO quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 3 fallos y 2 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que FIFO le fue peor que a la mayoría."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 4 fallos y 1 acierto. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que FIFO le fue peor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que FIFO le fue mejor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 3 fallos y 2 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que FIFO le fue peor que a la mayoría."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que FIFO quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 1, 2, 3. La cabeza de la cola es la página 1, que entró en el paso 1. Sale la página 1, y la página 4 entra en el marco 1. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 4, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 2, 3, 4. La cabeza de la cola es la página 2, que entró en el paso 2. Sale la página 2, y la página 1 entra en el marco 2. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 2, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "4",
      "1",
      "5"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 3, 4, 1. La cabeza de la cola es la página 3, que entró en el paso 3. Sale la página 3, y la página 5 entra en el marco 3. Marcos: 4, 1, 5.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "1",
      "5"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 0,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 4, 1, 5. La cabeza de la cola es la página 4, que entró en el paso 4. Sale la página 4, y la página 3 entra en el marco 1. Marcos: 3, 1, 5.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "1",
      "5"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 3, 1, 5.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "3",
      "2",
      "5"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 1, 5, 3. La cabeza de la cola es la página 1, que entró en el paso 7. Sale la página 1, y la página 2 entra en el marco 2. Marcos: 3, 2, 5.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "3",
      "2",
      "1"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 2,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 5, 3, 2. La cabeza de la cola es la página 5, que entró en el paso 9. Sale la página 5, y la página 1 entra en el marco 3. Marcos: 3, 2, 1.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "2",
      "1"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 0,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 3, 2, 1. La cabeza de la cola es la página 3, que entró en el paso 10. Sale la página 3, y la página 6 entra en el marco 1. Marcos: 6, 2, 1.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "3",
      "1"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 2, 1, 6. La cabeza de la cola es la página 2, que entró en el paso 12. Sale la página 2, y la página 3 entra en el marco 2. Marcos: 6, 3, 1.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "3",
      "1"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 6, 3, 1.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 1, 6, 3. La cabeza de la cola es la página 1, que entró en el paso 13. Sale la página 1, y la página 7 entra en el marco 3. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 3, 7.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "3",
      "7"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 0,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 6, 3, 7. La cabeza de la cola es la página 6, que entró en el paso 14. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 2 entra en el marco 1. Marcos: 2, 3, 7.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 1, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 2, 3, 7.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "2",
      "6",
      "7"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 1,
     "texto": "Se pide escribir en la página 6. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 3, 7, 2. La cabeza de la cola es la página 3, que entró en el paso 15. Sale la página 3, y la página 6 entra en el marco 2. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 2, 6, 7.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 7, 2, 6. La cabeza de la cola es la página 7, que entró en el paso 17. Sale la página 7, y la página 3 entra en el marco 3. Marcos: 2, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 2, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 1, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 2, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 2, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 0,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Cola FIFO de la más antigua a la más nueva: 2, 6, 3. La cabeza de la cola es la página 2, que entró en el paso 22. Sale la página 2, y la página 7 entra en el marco 1. Marcos: 7, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. FIFO no cambia el orden de la cola cuando hay un acierto, la antigüedad se cuenta desde que la página entró. Marcos: 7, 6, 3.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 16,
    "escrituras": 1,
    "aciertos": 14,
    "tasa": "53,3 %",
    "lentitud": "45334"
   },
   "porBloque": [
    4,
    3,
    4,
    1,
    3,
    1
   ]
  },
  {
   "n": 2,
   "nombre": "Óptimo (OPT)",
   "corto": "Óptimo",
   "criterio": "Sale la que tardará más en volver a usarse",
   "dato": "Referencias futuras",
   "debil": "No es implementable en un sistema real",
   "que_hace": [
    "El Óptimo (OPT o MIN) reemplaza la página cuya siguiente referencia está más lejos en el futuro. Si una página residente no vuelve a aparecer, es la mejor candidata para salir. Esta decisión minimiza el número de fallos para una cadena conocida, por lo que ofrece una cota de referencia para medir otras políticas. Sin embargo, un sistema operativo real no conoce de antemano las referencias futuras, por lo que no es una política implementable en línea (Carretero et al., 2001, p. 202).",
    "El simulador resuelve la necesidad de conocer el futuro precalculando, antes de iniciar, el siguiente uso de cada referencia. Cuando hace falta reemplazar, elige el marco cuya página tiene el siguiente uso más lejano. Esta preparación explica por qué el Óptimo puede procesar una cadena completa, pero no el modo productor-consumidor, que entrega las referencias una por una."
   ],
   "lectura": [
    "El Óptimo terminó con 9 fallos, el mínimo posible para esta cadena. Cuatro corresponden al arranque (pasos 1 a 4) y los otros cinco se reparten de a uno o dos por bloque, sin ningún fallo en el bloque 6. Ningún algoritmo realizable bajó de 11 fallos.",
    "Su decisión del paso 4 muestra la diferencia con los demás: sacó la página 2, cuyo próximo uso era el paso 12, y no la 1 que sacó el FIFO, que se necesitaba en el paso 7. Este algoritmo no se puede implementar en un sistema real, pero sirve como vara de medir para saber qué tan cerca están las demás políticas."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. Como el Óptimo es la referencia, este valor es el mínimo posible para el bloque."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 1 fallo y 4 aciertos. Como el Óptimo es la referencia, este valor es el mínimo posible para el bloque."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 2 fallos y 3 aciertos. Como el Óptimo es la referencia, este valor es el mínimo posible para el bloque."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 1 fallo y 4 aciertos. Como el Óptimo es la referencia, este valor es el mínimo posible para el bloque."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 1 fallo y 4 aciertos. Como el Óptimo es la referencia, este valor es el mínimo posible para el bloque."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 0 fallos y 5 aciertos. Como el Óptimo es la referencia, este valor es el mínimo posible para el bloque."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Próximo uso de cada página residente: página 1 en el paso 7, página 2 en el paso 12, página 3 en el paso 5. Se elige la página 2, cuyo próximo uso es el más lejano. Sale la página 2, y la página 4 entra en el marco 2. Marcos: 1, 4, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El próximo uso de la página 3 pasa a ser el paso 6. Marcos: 1, 4, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El próximo uso de la página 3 pasa a ser el paso 10. Marcos: 1, 4, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. El próximo uso de la página 1 pasa a ser el paso 8. Marcos: 1, 4, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. El próximo uso de la página 1 pasa a ser el paso 13. Marcos: 1, 4, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "1",
      "5",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 1,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Próximo uso de cada página residente: página 1 en el paso 13, página 4 no vuelve a usarse, página 3 en el paso 10. Se elige la página 4 porque no se volverá a usar. Sale la página 4, y la página 5 entra en el marco 2. Marcos: 1, 5, 3.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "5",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El próximo uso de la página 3 pasa a ser el paso 11. Marcos: 1, 5, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "5",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El próximo uso de la página 3 pasa a ser el paso 15. Marcos: 1, 5, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Próximo uso de cada página residente: página 1 en el paso 13, página 5 no vuelve a usarse, página 3 en el paso 15. Se elige la página 5 porque no se volverá a usar. Sale la página 5, y la página 2 entra en el marco 2. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. La página 1 ya no se volverá a usar. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Próximo uso de cada página residente: página 1 no vuelve a usarse, página 2 en el paso 22, página 3 en el paso 15. Se elige la página 1 porque no se volverá a usar. Sale la página 1, y la página 6 entra en el marco 1. Marcos: 6, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El próximo uso de la página 3 pasa a ser el paso 25. Marcos: 6, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. El próximo uso de la página 6 pasa a ser el paso 18. Marcos: 6, 2, 3.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Próximo uso de cada página residente: página 6 en el paso 18, página 2 en el paso 22, página 3 en el paso 25. Se elige la página 3, cuyo próximo uso es el más lejano. Sale la página 3, y la página 7 entra en el marco 3. Marcos: 6, 2, 7.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. El próximo uso de la página 6 pasa a ser el paso 21. Marcos: 6, 2, 7.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. El próximo uso de la página 7 pasa a ser el paso 20. Marcos: 6, 2, 7.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. El próximo uso de la página 7 pasa a ser el paso 29. Marcos: 6, 2, 7.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. El próximo uso de la página 6 pasa a ser el paso 24. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. El próximo uso de la página 2 pasa a ser el paso 23. Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. El próximo uso de la página 2 pasa a ser el paso 27. Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. La página 6 ya no se volverá a usar. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 0,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Próximo uso de cada página residente: página 6 no vuelve a usarse, página 2 en el paso 27, página 7 en el paso 29. Se elige la página 6 porque no se volverá a usar. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 3 entra en el marco 1. Marcos: 3, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. El próximo uso de la página 3 pasa a ser el paso 28. Marcos: 3, 2, 7.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. La página 2 ya no se volverá a usar. Marcos: 3, 2, 7.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. La página 3 ya no se volverá a usar. Marcos: 3, 2, 7.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. El próximo uso de la página 7 pasa a ser el paso 30. Marcos: 3, 2, 7.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. La página 7 ya no se volverá a usar. Marcos: 3, 2, 7.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 9,
    "escrituras": 1,
    "aciertos": 21,
    "tasa": "30,0 %",
    "lentitud": "26668"
   },
   "porBloque": [
    4,
    1,
    2,
    1,
    1,
    0
   ]
  },
  {
   "n": 3,
   "nombre": "LRU (menos recientemente usada)",
   "corto": "LRU",
   "criterio": "Sale la que lleva más tiempo sin usarse",
   "dato": "Instante del último uso",
   "debil": "Sufre con ciclos más largos que los marcos",
   "que_hace": [
    "El LRU reemplaza la página cuyo último acceso ocurrió hace más tiempo. Se basa en la proximidad temporal de las referencias: una página usada recientemente tiene más probabilidad de volver a necesitarse que otra que lleva tiempo sin actividad. Su implementación exacta puede requerir actualizar información en cada referencia (Carretero et al., 2001, pp. 202-203). Un video explicativo es Gate Smashers (2018c).",
    "En el simulador cada entrada de la tabla de páginas guarda last_use, el instante de su referencia más reciente. Para elegir la víctima se comparan esos instantes y se reemplaza el menor. Esta solución hace visible la regla y evita depender de un contador físico del procesador."
   ],
   "lectura": [
    "El LRU tuvo 14 fallos, dos menos que el FIFO. La ventaja aparece en el bloque 2, con 2 fallos contra 3 del FIFO: en el paso 9 expulsó la página 4 y conservó la 3, usada en el paso 6, por lo que el paso 10 fue un acierto.",
    "En cambio, en el bloque 3 falló en cuatro de los cinco pasos. Cuando un ciclo recorre más páginas que marcos, la página que lleva más tiempo sin usarse es justamente la que se pedirá enseguida, y el LRU la expulsa. Es el punto débil conocido de este algoritmo y se ve bien en esta cadena."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que LRU quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que LRU quedó cerca del promedio."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 4 fallos y 1 acierto. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que LRU le fue peor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que LRU le fue mejor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que LRU quedó cerca del promedio."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que LRU quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 3 en el paso 3. La que lleva más tiempo sin usarse es la página 1. Sale la página 1, y la página 4 entra en el marco 1. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 3 al paso 5, ahora es la más reciente. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 3 al paso 6, ahora es la más reciente. Marcos: 4, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 4 en el paso 4, página 2 en el paso 2, página 3 en el paso 6. La que lleva más tiempo sin usarse es la página 2. Sale la página 2, y la página 1 entra en el marco 2. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 2, es un acierto. LRU actualiza el último uso de la página 1 al paso 8, ahora es la más reciente. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 0,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 4 en el paso 4, página 1 en el paso 8, página 3 en el paso 6. La que lleva más tiempo sin usarse es la página 4. Sale la página 4, y la página 5 entra en el marco 1. Marcos: 5, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 3 al paso 10, ahora es la más reciente. Marcos: 5, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 3 al paso 11, ahora es la más reciente. Marcos: 5, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 1 en el paso 8, página 3 en el paso 11. La que lleva más tiempo sin usarse es la página 1. Sale la página 1, y la página 2 entra en el marco 2. Marcos: 5, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 2 en el paso 12, página 3 en el paso 11. La que lleva más tiempo sin usarse es la página 5. Sale la página 5, y la página 1 entra en el marco 1. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 1 en el paso 13, página 2 en el paso 12, página 3 en el paso 11. La que lleva más tiempo sin usarse es la página 3. Sale la página 3, y la página 6 entra en el marco 3. Marcos: 1, 2, 6.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "3",
      "6"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 1 en el paso 13, página 2 en el paso 12, página 6 en el paso 14. La que lleva más tiempo sin usarse es la página 2. Sale la página 2, y la página 3 entra en el marco 2. Marcos: 1, 3, 6.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 6 al paso 16, ahora es la más reciente. Marcos: 1, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 1 en el paso 13, página 3 en el paso 15, página 6 en el paso 16. La que lleva más tiempo sin usarse es la página 1. Sale la página 1, y la página 7 entra en el marco 1. Marcos: 7, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 6 al paso 18, ahora es la más reciente. Marcos: 7, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. LRU actualiza el último uso de la página 7 al paso 19, ahora es la más reciente. Marcos: 7, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. LRU actualiza el último uso de la página 7 al paso 20, ahora es la más reciente. Marcos: 7, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 6 al paso 21, ahora es la más reciente. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 7, 3, 6.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "7",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 7 en el paso 20, página 3 en el paso 15, página 6 en el paso 21. La que lleva más tiempo sin usarse es la página 3. Sale la página 3, y la página 2 entra en el marco 2. Marcos: 7, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "7",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. LRU actualiza el último uso de la página 2 al paso 23, ahora es la más reciente. Marcos: 7, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "7",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 6 al paso 24, ahora es la más reciente. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 7, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 0,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 7 en el paso 20, página 2 en el paso 23, página 6 en el paso 24. La que lleva más tiempo sin usarse es la página 7. Sale la página 7, y la página 3 entra en el marco 1. Marcos: 3, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. LRU actualiza el último uso de la página 3 al paso 26, ahora es la más reciente. Marcos: 3, 2, 6.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "3",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. LRU actualiza el último uso de la página 2 al paso 27, ahora es la más reciente. Marcos: 3, 2, 6.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. LRU actualiza el último uso de la página 3 al paso 28, ahora es la más reciente. Marcos: 3, 2, 6.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 3 en el paso 28, página 2 en el paso 27, página 6 en el paso 24. La que lleva más tiempo sin usarse es la página 6. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 7 entra en el marco 3. Marcos: 3, 2, 7.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. LRU actualiza el último uso de la página 7 al paso 30, ahora es la más reciente. Marcos: 3, 2, 7.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 14,
    "escrituras": 1,
    "aciertos": 16,
    "tasa": "46,7 %",
    "lentitud": "40001"
   },
   "porBloque": [
    4,
    2,
    4,
    1,
    2,
    1
   ]
  },
  {
   "n": 4,
   "nombre": "Segunda oportunidad (Reloj)",
   "corto": "Segunda oportunidad",
   "criterio": "Como FIFO, pero perdona a las páginas con R=1",
   "dato": "Orden de llegada y bit R",
   "debil": "Con todos los R en 1 actúa como FIFO",
   "que_hace": [
    "La segunda oportunidad conserva la idea de antigüedad del FIFO, pero consulta el bit de referencia R antes de expulsar una página. Si la página más antigua tiene R=0, se reemplaza. Si tiene R=1, se limpia ese bit y se avanza, dando a la página otra oportunidad. La estructura circular y el puntero evitan desplazar una lista completa, y cuando todas las páginas tienen R=1 el algoritmo se comporta como un FIFO puro (Carretero et al., 2001, p. 202).",
    "En el simulador cada acceso activa R y la función de reemplazo avanza por los marcos limpiando los bits R hasta hallar una página con R en 0, que se convierte en la víctima. La política no usa M: no distingue entre una página limpia y una modificada, y si se expulsa una sucia el motor registra la escritura a disco."
   ],
   "lectura": [
    "La segunda oportunidad terminó con 15 fallos y tuvo los mismos fallos por bloque que el FIFO en los bloques 1 a 4 y en el 6. Cuando las tres páginas residentes tienen R=1, porque todas se usaron desde que entraron, la manecilla da la vuelta completa, baja los tres bits y termina eligiendo la primera, como haría el FIFO. Eso ocurrió en los pasos 4 y 9: en el paso 9 recorrió los tres marcos y salió la página 3, igual que en el FIFO.",
    "Su ventaja solo aparece cuando hay páginas con R en 0 junto a otras con R en 1. Pasó en el paso 22: la página 6, con R=1 por haberse escrito hace poco, recibió una segunda oportunidad y salió la 3, que tenía R=0, mientras que el FIFO expulsó la 6 modificada y la escribió a disco. Por eso el bloque 5 tuvo 2 fallos contra 3 del FIFO. Sin una interrupción de reloj que limpie los bits R, esta versión pierde parte de su utilidad."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que Segunda oportunidad quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 3 fallos y 2 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que Segunda oportunidad le fue peor que a la mayoría."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 4 fallos y 1 acierto. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que Segunda oportunidad le fue peor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que Segunda oportunidad le fue mejor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que Segunda oportunidad quedó cerca del promedio."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que Segunda oportunidad quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 1 (página 1) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 2 (página 2) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 3 (página 3) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 1 (página 1) tiene R=0 y es la víctima. Sale la página 1, y la página 4 entra en el marco 1. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 4, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 2 (página 2) tiene R=0 y es la víctima. Sale la página 2, y la página 1 entra en el marco 2. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 2, es un acierto. Se activa el bit R de la página 1 (R=1). Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "4",
      "1",
      "5"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 3 (página 3) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 1 (página 4) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 2 (página 1) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 3 (página 3) tiene R=0 y es la víctima. Sale la página 3, y la página 5 entra en el marco 3. Marcos: 4, 1, 5.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "1",
      "5"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 0,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 1 (página 4) tiene R=0 y es la víctima. Sale la página 4, y la página 3 entra en el marco 1. Marcos: 3, 1, 5.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "1",
      "5"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 3, 1, 5.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "3",
      "2",
      "5"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 2 (página 1) tiene R=0 y es la víctima. Sale la página 1, y la página 2 entra en el marco 2. Marcos: 3, 2, 5.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "3",
      "2",
      "1"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 2,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 3 (página 5) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 1 (página 3) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 2 (página 2) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 3 (página 5) tiene R=0 y es la víctima. Sale la página 5, y la página 1 entra en el marco 3. Marcos: 3, 2, 1.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "2",
      "1"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 0,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 1 (página 3) tiene R=0 y es la víctima. Sale la página 3, y la página 6 entra en el marco 1. Marcos: 6, 2, 1.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "3",
      "1"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 2 (página 2) tiene R=0 y es la víctima. Sale la página 2, y la página 3 entra en el marco 2. Marcos: 6, 3, 1.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "3",
      "1"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 6 (R=1). Marcos: 6, 3, 1.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 3 (página 1) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 1 (página 6) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 2 (página 3) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 3 (página 1) tiene R=0 y es la víctima. Sale la página 1, y la página 7 entra en el marco 3. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 6 (R=1). Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 7 (R=1). Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 7 (R=1). Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 6 (R=1). Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 3, 7.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 1 (página 6) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 2 (página 3) tiene R=0 y es la víctima. Sale la página 3, y la página 2 entra en el marco 2. Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. Se activa el bit R de la página 2 (R=1). Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 6 (R=1). Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 3 (página 7) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 1 (página 6) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 2 (página 2) tiene R=1, se baja a 0 y la página recibe otra oportunidad, marco 3 (página 7) tiene R=0 y es la víctima. Sale la página 7, y la página 3 entra en el marco 3. Marcos: 6, 2, 3.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 6, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. Se activa el bit R de la página 2 (R=1). Marcos: 6, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 6, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 0,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. La manecilla recorre los marcos: marco 1 (página 6) tiene R=0 y es la víctima. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 7 entra en el marco 1. Marcos: 7, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 7 (R=1). Marcos: 7, 2, 3.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 15,
    "escrituras": 1,
    "aciertos": 15,
    "tasa": "50,0 %",
    "lentitud": "42668"
   },
   "porBloque": [
    4,
    3,
    4,
    1,
    2,
    1
   ]
  },
  {
   "n": 5,
   "nombre": "LIFO (última en entrar, primera en salir)",
   "corto": "LIFO",
   "criterio": "Sale la última página que entró",
   "dato": "Orden de llegada",
   "debil": "Expulsa la página recién cargada",
   "que_hace": [
    "El LIFO es el opuesto del FIFO: expulsa la página que lleva menos tiempo en memoria, es decir, la última que se cargó, y conserva las más antiguas. No figura como política propuesta en el texto base, por lo que aquí se define por oposición al FIFO (Carretero et al., 2001, p. 202). Su riesgo es sacar justo la página que acaba de entrar, que suele ser la que el proceso necesitará a continuación. En cambio, cuando el proceso recorre más páginas que marcos hay, conservar las páginas antiguas puede evitar fallos que el FIFO sí sufre.",
    "En el simulador se recorre la tabla de marcos y se elige el marco cuya página tiene el mayor valor de load_time, el instante de carga que el motor guarda en la tabla de páginas."
   ],
   "lectura": [
    "El LIFO terminó con 16 fallos, igual que el FIFO, pero con un perfil muy irregular. En el paso 4 sacó la página 3, la última en entrar, y en el paso 5 justo se pidió la 3, por eso el bloque 1 tuvo 5 fallos. Como conserva siempre las páginas más antiguas (las páginas 1 y 2 se quedaron en memoria durante todo el caso), solo rota un marco.",
    "Eso le favoreció en el bloque 3, el recorrido de cuatro páginas, con solo 2 fallos. Pero en el cambio de fase del bloque 4 las páginas 6 y 7 tuvieron que turnarse en un único marco y hubo 4 fallos, el peor resultado de ese bloque. Es un buen ejemplo de política que gana en un patrón y pierde en otro."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 5 fallos y 0 aciertos. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que LIFO le fue peor que a la mayoría."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que LIFO quedó cerca del promedio."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 2 fallos y 3 aciertos. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que LIFO le fue mejor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 4 fallos y 1 acierto. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que LIFO le fue peor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que LIFO quedó cerca del promedio."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que LIFO quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "1",
      "2",
      "4"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 3 en el paso 3. La última en entrar es la página 3. Sale la página 3, y la página 4 entra en el marco 3. Marcos: 1, 2, 4.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 4 en el paso 4. La última en entrar es la página 4. Sale la página 4, y la página 3 entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "1",
      "2",
      "5"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 3 en el paso 5. La última en entrar es la página 3. Sale la página 3, y la página 5 entra en el marco 3. Marcos: 1, 2, 5.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 5 en el paso 9. La última en entrar es la página 5. Sale la página 5, y la página 3 entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 3 en el paso 10. La última en entrar es la página 3. Sale la página 3, y la página 6 entra en el marco 3. Marcos: 1, 2, 6.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 6 en el paso 14. La última en entrar es la página 6. Sale la página 6, y la página 3 entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 3 en el paso 15. La última en entrar es la página 3. Sale la página 3, y la página 6 entra en el marco 3. Marcos: 1, 2, 6.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "1",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 6 en el paso 16. La última en entrar es la página 6. Sale la página 6, y la página 7 entra en el marco 3. Marcos: 1, 2, 7.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 2,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 7 en el paso 17. La última en entrar es la página 7. Sale la página 7, y la página 6 entra en el marco 3. Marcos: 1, 2, 6.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "1",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 6 en el paso 18. La última en entrar es la página 6. Sale la página 6, y la página 7 entra en el marco 3. Marcos: 1, 2, 7.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "1",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 7.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 2,
     "texto": "Se pide escribir en la página 6. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 7 en el paso 19. La última en entrar es la página 7. Sale la página 7, y la página 6 entra en el marco 3. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 1, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 3, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 1, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 6 en el paso 21. La última en entrar es la página 6. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 3 entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "1",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Llegada de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 3 en el paso 25. La última en entrar es la página 3. Sale la página 3, y la página 7 entra en el marco 3. Marcos: 1, 2, 7.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "1",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. LIFO no cambia nada cuando hay un acierto, solo cuenta el orden de llegada. Marcos: 1, 2, 7.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 16,
    "escrituras": 1,
    "aciertos": 14,
    "tasa": "53,3 %",
    "lentitud": "45334"
   },
   "porBloque": [
    5,
    2,
    2,
    4,
    2,
    1
   ]
  },
  {
   "n": 6,
   "nombre": "Reloj de dos manecillas",
   "corto": "Reloj de dos manecillas",
   "criterio": "Una manecilla baja R y la otra expulsa si R sigue en 0",
   "dato": "Bit R",
   "debil": "Depende de la separación de las manecillas",
   "que_hace": [
    "El reloj de dos manecillas es la modificación del reloj que utiliza el sistema UNIX BSD, con dos punteros sobre la lista circular en lugar de uno (Carretero et al., 2001, p. 207). El puntero delantero desactiva el bit R de la página que señala. El puntero trasero llega después y expulsa la página si su bit R sigue en 0, es decir, si no fue usada entre el paso de ambos. La distancia entre los punteros determina cuánto tiempo tiene una página para demostrar actividad.",
    "En el simulador la separación entre manecillas es la mitad del número de marcos y los dos punteros avanzan juntos hasta que el trasero encuentra una página con R en 0. El método trabaja sobre los bits que mantiene el motor y es determinista para una misma configuración."
   ],
   "lectura": [
    "El reloj de dos manecillas terminó con 13 fallos, tres menos que el FIFO. En el paso 4 la manecilla trasera encontró la página 1 con R=1 y la dejó pasar, y eligió la 2, que tenía R=0 porque la delantera ya le había bajado el bit. Por eso la página 1 siguió en memoria y el bloque 2 tuvo un solo fallo, igual que el Óptimo.",
    "Como la delantera baja los bits R justo antes de que llegue la trasera, solo se expulsa una página que no se usó entre un paso y otro. Ante el recorrido de cuatro páginas del bloque 3 falló cuatro veces, igual que el FIFO y el LRU, lo que muestra que ninguna aproximación del LRU escapa de ese patrón."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que Reloj de dos manecillas quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que Reloj de dos manecillas le fue mejor que a la mayoría."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 4 fallos y 1 acierto. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que Reloj de dos manecillas le fue peor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que Reloj de dos manecillas le fue mejor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que Reloj de dos manecillas quedó cerca del promedio."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que Reloj de dos manecillas quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 2 (página 2, R=1) y lo baja a 0, la trasera está en el marco 1 (página 1) con R=1 y la deja pasar, la delantera está en el marco 3 (página 3, R=1) y lo baja a 0, la trasera está en el marco 2 (página 2) con R=0 y la elige. Sale la página 2, y la página 4 entra en el marco 2. Marcos: 1, 4, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 1, 4, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 1, 4, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 1 (R=1). Marcos: 1, 4, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 1 (R=1). Marcos: 1, 4, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "5",
      "4",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 1 (página 1, R=1) y lo baja a 0, la trasera está en el marco 3 (página 3) con R=1 y la deja pasar, la delantera está en el marco 2 (página 4, R=1) y lo baja a 0, la trasera está en el marco 1 (página 1) con R=0 y la elige. Sale la página 1, y la página 5 entra en el marco 1. Marcos: 5, 4, 3.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 5, 4, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "4",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 5, 4, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 3 (página 3, R=1) y lo baja a 0, la trasera está en el marco 2 (página 4) con R=0 y la elige. Sale la página 4, y la página 2 entra en el marco 2. Marcos: 5, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "5",
      "2",
      "1"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 1 (página 5, R=1) y lo baja a 0, la trasera está en el marco 3 (página 3) con R=0 y la elige. Sale la página 3, y la página 1 entra en el marco 3. Marcos: 5, 2, 1.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "2",
      "1"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 0,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 2 (página 2, R=1) y lo baja a 0, la trasera está en el marco 1 (página 5) con R=0 y la elige. Sale la página 5, y la página 6 entra en el marco 1. Marcos: 6, 2, 1.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "3",
      "1"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 3 (página 1, R=1) y lo baja a 0, la trasera está en el marco 2 (página 2) con R=0 y la elige. Sale la página 2, y la página 3 entra en el marco 2. Marcos: 6, 3, 1.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "3",
      "1"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 6 (R=1). Marcos: 6, 3, 1.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 1 (página 6, R=1) y lo baja a 0, la trasera está en el marco 3 (página 1) con R=0 y la elige. Sale la página 1, y la página 7 entra en el marco 3. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 6 (R=1). Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 7 (R=1). Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 7 (R=1). Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 6 (R=1). Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 3, 7.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 2 (página 3, R=1) y lo baja a 0, la trasera está en el marco 1 (página 6) con R=1 y la deja pasar, la delantera está en el marco 3 (página 7, R=1) y lo baja a 0, la trasera está en el marco 2 (página 3) con R=0 y la elige. Sale la página 3, y la página 2 entra en el marco 2. Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. Se activa el bit R de la página 2 (R=1). Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 6 (R=1). Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 2, 7.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 1 (página 6, R=1) y lo baja a 0, la trasera está en el marco 3 (página 7) con R=0 y la elige. Sale la página 7, y la página 3 entra en el marco 3. Marcos: 6, 2, 3.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 6, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. Se activa el bit R de la página 2 (R=1). Marcos: 6, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa el bit R de la página 3 (R=1). Marcos: 6, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 0,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Las dos manecillas avanzan juntas: la delantera está en el marco 2 (página 2, R=1) y lo baja a 0, la trasera está en el marco 1 (página 6) con R=0 y la elige. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 7 entra en el marco 1. Marcos: 7, 2, 3.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. Se activa el bit R de la página 7 (R=1). Marcos: 7, 2, 3.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 13,
    "escrituras": 1,
    "aciertos": 17,
    "tasa": "43,3 %",
    "lentitud": "37334"
   },
   "porBloque": [
    4,
    1,
    4,
    1,
    2,
    1
   ]
  },
  {
   "n": 7,
   "nombre": "NRU (no usada recientemente)",
   "corto": "NRU",
   "criterio": "Sale una página de la clase más baja según R y M",
   "dato": "Bits R y M y el tick",
   "debil": "Depende del tick y de los empates",
   "que_hace": [
    "El NRU clasifica las páginas en cuatro clases según sus bits R y M: la clase 0 es (R=0, M=0), la 1 es (0,1), la 2 es (1,0) y la 3 es (1,1). Al reemplazar se elige una página de la clase más baja que no esté vacía, lo que favorece a las no referenciadas recientemente y, dentro de ellas, a las no modificadas. Para que el bit R tenga significado, el sistema operativo lo pone en 0 de forma periódica con una interrupción de reloj (Tanenbaum y Bos, 2015).",
    "El simulador implementa ese periodo con el parámetro tick, que por defecto vale 4 referencias. En cada interrupción simulada se ponen en cero los bits R y, al elegir la víctima, se examinan las clases de menor a mayor y se toma el primer marco de la clase elegida, de modo que el desempate por orden de marco hace repetible la salida."
   ],
   "lectura": [
    "El NRU terminó con 11 fallos, el mejor resultado entre los algoritmos realizables, y sin ninguna escritura a disco, porque nunca tuvo que expulsar una página modificada. En el paso 22 la página 6 estaba en la clase 3 (usada y modificada) y había dos páginas de la clase 0, la 7 y la 3. Salió la 7 por el desempate de marcos y la 6 se conservó.",
    "El tick cada 4 pasos limpia los bits R y permite distinguir las páginas usadas hace poco de las que no. Su buen resultado depende de ese parámetro y de la regla de desempate por orden de marco, por lo que conviene presentarlo como un resultado de este caso y no como una garantía."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que NRU quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que NRU quedó cerca del promedio."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 2 fallos y 3 aciertos. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que NRU le fue mejor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que NRU le fue mejor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que NRU le fue mejor que a la mayoría."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que NRU quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Clases (2R+M): página 1 clase 2 (R=1, M=0), página 2 clase 2 (R=1, M=0), página 3 clase 2 (R=1, M=0). La clase más baja es la 2 y hay empate, se toma el primer marco de esa clase. Sale la página 1, y la página 4 entra en el marco 1. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Todos los bits R pasan a 0. Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3. Marcos: 4, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Clases (2R+M): página 4 clase 0 (R=0, M=0), página 2 clase 0 (R=0, M=0), página 3 clase 2 (R=1, M=0). La clase más baja es la 0 y hay empate, se toma el primer marco de esa clase. Sale la página 4, y la página 1 entra en el marco 1. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. Se activa R en la página 1. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Todos los bits R pasan a 0. Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Clases (2R+M): página 1 clase 0 (R=0, M=0), página 2 clase 0 (R=0, M=0), página 3 clase 0 (R=0, M=0). La clase más baja es la 0 y hay empate, se toma el primer marco de esa clase. Sale la página 1, y la página 5 entra en el marco 1. Marcos: 5, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3. Marcos: 5, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3. Marcos: 5, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. Se activa R en la página 2. Marcos: 5, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 0,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Todos los bits R pasan a 0. Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Clases (2R+M): página 5 clase 0 (R=0, M=0), página 2 clase 0 (R=0, M=0), página 3 clase 0 (R=0, M=0). La clase más baja es la 0 y hay empate, se toma el primer marco de esa clase. Sale la página 5, y la página 1 entra en el marco 1. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Clases (2R+M): página 1 clase 2 (R=1, M=0), página 2 clase 0 (R=0, M=0), página 3 clase 0 (R=0, M=0). La clase más baja es la 0 y hay empate, se toma el primer marco de esa clase. Sale la página 2, y la página 6 entra en el marco 2. Marcos: 1, 6, 3.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3. Marcos: 1, 6, 3.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 2, es un acierto. Se activa R en la página 6. Marcos: 1, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Todos los bits R pasan a 0. Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Clases (2R+M): página 1 clase 0 (R=0, M=0), página 6 clase 0 (R=0, M=0), página 3 clase 0 (R=0, M=0). La clase más baja es la 0 y hay empate, se toma el primer marco de esa clase. Sale la página 1, y la página 7 entra en el marco 1. Marcos: 7, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 2, es un acierto. Se activa R en la página 6. Marcos: 7, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. Se activa R en la página 7. Marcos: 7, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. Se activa R en la página 7. Marcos: 7, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Todos los bits R pasan a 0. Se pide escribir en la página 6. Ya está en el marco 2, es un acierto. Se activa R en la página 6 y también M porque es una escritura. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 7, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 0,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Clases (2R+M): página 7 clase 0 (R=0, M=0), página 6 clase 3 (R=1, M=1), página 3 clase 0 (R=0, M=0). La clase más baja es la 0 y hay empate, se toma el primer marco de esa clase. Sale la página 7, y la página 2 entra en el marco 1. Marcos: 2, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 1, es un acierto. Se activa R en la página 2. Marcos: 2, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 2, es un acierto. Se activa R en la página 6 y también M porque es una escritura. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 2, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Todos los bits R pasan a 0. Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3. Marcos: 2, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3. Marcos: 2, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 1, es un acierto. Se activa R en la página 2. Marcos: 2, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3. Marcos: 2, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 0,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Todos los bits R pasan a 0. Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Clases (2R+M): página 2 clase 0 (R=0, M=0), página 6 clase 1 (R=0, M=1), página 3 clase 0 (R=0, M=0). La clase más baja es la 0 y hay empate, se toma el primer marco de esa clase. Sale la página 2, y la página 7 entra en el marco 1. Marcos: 7, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. Se activa R en la página 7. Marcos: 7, 6, 3.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 11,
    "escrituras": 0,
    "aciertos": 19,
    "tasa": "36,7 %",
    "lentitud": "29334"
   },
   "porBloque": [
    4,
    2,
    2,
    1,
    1,
    1
   ]
  },
  {
   "n": 8,
   "nombre": "Aging (envejecimiento)",
   "corto": "Aging",
   "criterio": "Sale la de menor contador de 8 bits",
   "dato": "Bit R en cada tick",
   "debil": "Solo distingue intervalos de tick",
   "que_hace": [
    "El Aging aproxima el LRU con un contador binario por página. En cada interrupción de reloj el contador se desplaza un bit a la derecha y el bit R se inserta en el extremo izquierdo, y luego R vuelve a 0. Con el paso del tiempo las referencias antiguas pierden peso. Se expulsa la página con el contador más pequeño, que es la que menos y más antiguamente se ha usado (Tanenbaum y Bos, 2015).",
    "En el simulador cada página dispone de un contador de 8 bits en su entrada de la tabla de páginas, que se actualiza en cada tick. Si dos páginas empatan, se expulsa la que tiene el acceso más antiguo. El parámetro de reloj fija la resolución temporal: con ticks frecuentes se registran los cambios más rápido y con ticks espaciados cada bit R se conserva por más referencias."
   ],
   "lectura": [
    "El Aging terminó con 12 fallos, dos menos que el LRU, aunque su objetivo es aproximarlo. La diferencia se explica porque el contador solo registra en qué intervalos de 4 pasos se usó cada página y no el instante exacto, con lo que a veces conserva páginas que el LRU habría expulsado. En el bloque 3 tuvo 2 fallos contra 4 del LRU.",
    "No debe leerse como que el Aging sea mejor que el LRU en general, sino que esta cadena y este valor de tick lo favorecieron. Con otro tick o con otra secuencia el orden podría invertirse."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que Aging quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que Aging quedó cerca del promedio."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 2 fallos y 3 aciertos. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que Aging le fue mejor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que Aging le fue mejor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que Aging quedó cerca del promedio."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que Aging quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 1 = 00000000, página 2 = 00000000, página 3 = 00000000. El menor valor es el de la página 1 (si hay empate sale la de acceso más antiguo). Sale la página 1, y la página 4 entra en el marco 1. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Cada contador se desplaza un bit a la derecha y entra el bit R por la izquierda. Contadores ahora: página 4 = 10000000, página 2 = 10000000, página 3 = 10000000. Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3, se reflejará en su contador en el próximo tick. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3, se reflejará en su contador en el próximo tick. Marcos: 4, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 4 = 10000000, página 2 = 10000000, página 3 = 10000000. El menor valor es el de la página 2 (si hay empate sale la de acceso más antiguo). Sale la página 2, y la página 1 entra en el marco 2. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 2, es un acierto. Se activa R en la página 1, se reflejará en su contador en el próximo tick. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 0,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Cada contador se desplaza un bit a la derecha y entra el bit R por la izquierda. Contadores ahora: página 4 = 01000000, página 1 = 10000000, página 3 = 11000000. Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 4 = 01000000, página 1 = 10000000, página 3 = 11000000. El menor valor es el de la página 4 (si hay empate sale la de acceso más antiguo). Sale la página 4, y la página 5 entra en el marco 1. Marcos: 5, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3, se reflejará en su contador en el próximo tick. Marcos: 5, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3, se reflejará en su contador en el próximo tick. Marcos: 5, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 0,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 5 = 00000000, página 1 = 10000000, página 3 = 11000000. El menor valor es el de la página 5 (si hay empate sale la de acceso más antiguo). Sale la página 5, y la página 2 entra en el marco 1. Marcos: 2, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "2",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Cada contador se desplaza un bit a la derecha y entra el bit R por la izquierda. Contadores ahora: página 2 = 10000000, página 1 = 01000000, página 3 = 11100000. Se pide la página 1. Ya está en el marco 2, es un acierto. Se activa R en la página 1, se reflejará en su contador en el próximo tick. Marcos: 2, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 1,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 2 = 10000000, página 1 = 01000000, página 3 = 11100000. El menor valor es el de la página 1 (si hay empate sale la de acceso más antiguo). Sale la página 1, y la página 6 entra en el marco 2. Marcos: 2, 6, 3.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. Se activa R en la página 3, se reflejará en su contador en el próximo tick. Marcos: 2, 6, 3.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "2",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 2, es un acierto. Se activa R en la página 6, se reflejará en su contador en el próximo tick. Marcos: 2, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 0,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Cada contador se desplaza un bit a la derecha y entra el bit R por la izquierda. Contadores ahora: página 2 = 01000000, página 6 = 10000000, página 3 = 11110000. Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 2 = 01000000, página 6 = 10000000, página 3 = 11110000. El menor valor es el de la página 2 (si hay empate sale la de acceso más antiguo). Sale la página 2, y la página 7 entra en el marco 1. Marcos: 7, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 2, es un acierto. Se activa R en la página 6, se reflejará en su contador en el próximo tick. Marcos: 7, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. Se activa R en la página 7, se reflejará en su contador en el próximo tick. Marcos: 7, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. Se activa R en la página 7, se reflejará en su contador en el próximo tick. Marcos: 7, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "7",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Cada contador se desplaza un bit a la derecha y entra el bit R por la izquierda. Contadores ahora: página 7 = 10000000, página 6 = 11000000, página 3 = 01111000. Se pide escribir en la página 6. Ya está en el marco 2, es un acierto. Se activa R en la página 6, se reflejará en su contador en el próximo tick. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 7, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "7",
      "6",
      "2"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 7 = 10000000, página 6 = 11000000, página 3 = 01111000. El menor valor es el de la página 3 (si hay empate sale la de acceso más antiguo). Sale la página 3, y la página 2 entra en el marco 3. Marcos: 7, 6, 2.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "7",
      "6",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 3, es un acierto. Se activa R en la página 2, se reflejará en su contador en el próximo tick. Marcos: 7, 6, 2.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "7",
      "6",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 2, es un acierto. Se activa R en la página 6, se reflejará en su contador en el próximo tick. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 7, 6, 2.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "6",
      "2"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 0,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Cada contador se desplaza un bit a la derecha y entra el bit R por la izquierda. Contadores ahora: página 7 = 01000000, página 6 = 11100000, página 2 = 10000000. Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 7 = 01000000, página 6 = 11100000, página 2 = 10000000. El menor valor es el de la página 7 (si hay empate sale la de acceso más antiguo). Sale la página 7, y la página 3 entra en el marco 1. Marcos: 3, 6, 2.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "6",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. Se activa R en la página 3, se reflejará en su contador en el próximo tick. Marcos: 3, 6, 2.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "3",
      "6",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 3, es un acierto. Se activa R en la página 2, se reflejará en su contador en el próximo tick. Marcos: 3, 6, 2.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "6",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. Se activa R en la página 3, se reflejará en su contador en el próximo tick. Marcos: 3, 6, 2.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "3",
      "7",
      "2"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 1,
     "texto": "Antes de este acceso ocurre una interrupción de reloj. Cada contador se desplaza un bit a la derecha y entra el bit R por la izquierda. Contadores ahora: página 3 = 10000000, página 6 = 01110000, página 2 = 11000000. Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Contadores de 8 bits: página 3 = 10000000, página 6 = 01110000, página 2 = 11000000. El menor valor es el de la página 6 (si hay empate sale la de acceso más antiguo). Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 7 entra en el marco 2. Marcos: 3, 7, 2.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "3",
      "7",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 2, es un acierto. Se activa R en la página 7, se reflejará en su contador en el próximo tick. Marcos: 3, 7, 2.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 12,
    "escrituras": 1,
    "aciertos": 18,
    "tasa": "40,0 %",
    "lentitud": "34668"
   },
   "porBloque": [
    4,
    2,
    2,
    1,
    2,
    1
   ]
  },
  {
   "n": 9,
   "nombre": "LFU (menos frecuentemente usada)",
   "corto": "LFU",
   "criterio": "Sale la que tiene menos usos",
   "dato": "Contador de usos",
   "debil": "Conserva páginas viejas muy usadas",
   "que_hace": [
    "El LFU cuenta las referencias de cada página desde que se cargó y reemplaza la de menor frecuencia, bajo la hipótesis de que una página muy usada seguirá siendo necesaria (Silberschatz et al., 2018). Su debilidad es que puede quedar sesgado por accesos antiguos: una página muy usada al inicio conserva un contador alto aunque el proceso haya cambiado de fase.",
    "En el simulador el contador freq aumenta en cada referencia y se reinicia cuando la página sale de memoria, y los empates se resuelven expulsando la página más antigua según su instante de carga. Existen variantes del LFU con envejecimiento de contadores que no son exactamente iguales a esta implementación."
   ],
   "lectura": [
    "El LFU terminó con 16 fallos y 2 escrituras a disco, el máximo de escrituras entre los doce. Su debilidad se ve en el bloque 4: las páginas 1 y 3 llegaron al cambio de fase con contadores 3 y 6 y se quedaron en memoria, aunque el programa ya solo usaba las páginas 6 y 7. Estas dos tuvieron que turnarse en un único marco, con contadores de 1 o 2 que siempre las volvían candidatas a salir.",
    "El resultado fueron 3 fallos en el bloque 4 y otros 3 en el bloque 5. La lección es que contar usos sin olvidar el pasado hace que una página muy usada en una fase anterior ocupe un marco que otra fase necesita."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que LFU quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que LFU quedó cerca del promedio."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 2 fallos y 3 aciertos. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que LFU le fue mejor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 3 fallos y 2 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que LFU le fue peor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 3 fallos y 2 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que LFU le fue peor que a la mayoría."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 2 fallos y 3 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que LFU le fue peor que a la mayoría."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 1 = 1, página 2 = 1, página 3 = 1. La menos usada es la página 1 (hubo empate de contador y se eligió la más antigua). Sale la página 1, y la página 4 entra en el marco 1. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 2. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 3. Marcos: 4, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 4 = 1, página 2 = 1, página 3 = 3. La menos usada es la página 2 (hubo empate de contador y se eligió la más antigua). Sale la página 2, y la página 1 entra en el marco 2. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 2, es un acierto. El contador de la página 1 sube a 2. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 0,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 4 = 1, página 1 = 2, página 3 = 3. La menos usada es la página 4. Sale la página 4, y la página 5 entra en el marco 1. Marcos: 5, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 4. Marcos: 5, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 5. Marcos: 5, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 0,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 5 = 1, página 1 = 2, página 3 = 5. La menos usada es la página 5. Sale la página 5, y la página 2 entra en el marco 1. Marcos: 2, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "2",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 2, es un acierto. El contador de la página 1 sube a 3. Marcos: 2, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 0,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 2 = 1, página 1 = 3, página 3 = 5. La menos usada es la página 2. Sale la página 2, y la página 6 entra en el marco 1. Marcos: 6, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 6. Marcos: 6, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 1, es un acierto. El contador de la página 6 sube a 2. Marcos: 6, 1, 3.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 0,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 6 = 2, página 1 = 3, página 3 = 6. La menos usada es la página 6. Sale la página 6, y la página 7 entra en el marco 1. Marcos: 7, 1, 3.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 0,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 7 = 1, página 1 = 3, página 3 = 6. La menos usada es la página 7. Sale la página 7, y la página 6 entra en el marco 1. Marcos: 6, 1, 3.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 0,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 6 = 1, página 1 = 3, página 3 = 6. La menos usada es la página 6. Sale la página 6, y la página 7 entra en el marco 1. Marcos: 7, 1, 3.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. El contador de la página 7 sube a 2. Marcos: 7, 1, 3.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 0,
     "texto": "Se pide escribir en la página 6. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 7 = 2, página 1 = 3, página 3 = 6. La menos usada es la página 7. Sale la página 7, y la página 6 entra en el marco 1. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 1, 3.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 0,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 6 = 1, página 1 = 3, página 3 = 6. La menos usada es la página 6. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 2 entra en el marco 1. Marcos: 2, 1, 3.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 1, es un acierto. El contador de la página 2 sube a 2. Marcos: 2, 1, 3.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 0,
     "texto": "Se pide escribir en la página 6. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 2 = 2, página 1 = 3, página 3 = 6. La menos usada es la página 2. Sale la página 2, y la página 6 entra en el marco 1. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 1, 3.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 7. Marcos: 6, 1, 3.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 8. Marcos: 6, 1, 3.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "2",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 0,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 6 = 1, página 1 = 3, página 3 = 8. La menos usada es la página 6. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 2 entra en el marco 1. Marcos: 2, 1, 3.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "2",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 9. Marcos: 2, 1, 3.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 0,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 2 = 1, página 1 = 3, página 3 = 9. La menos usada es la página 2. Sale la página 2, y la página 7 entra en el marco 1. Marcos: 7, 1, 3.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. El contador de la página 7 sube a 2. Marcos: 7, 1, 3.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 16,
    "escrituras": 2,
    "aciertos": 14,
    "tasa": "53,3 %",
    "lentitud": "48001"
   },
   "porBloque": [
    4,
    2,
    2,
    3,
    3,
    2
   ]
  },
  {
   "n": 10,
   "nombre": "MFU (más frecuentemente usada)",
   "corto": "MFU",
   "criterio": "Sale la que tiene más usos",
   "dato": "Contador de usos",
   "debil": "Expulsa páginas que se siguen usando",
   "que_hace": [
    "El MFU expulsa la página con el contador de referencias más alto. Su argumento es que una página con pocas referencias podría ser nueva y todavía tener usos pendientes, mientras que una muy usada ya pudo completar su etapa de actividad. Es la hipótesis opuesta a la del LFU y no es una regla universal, pero su inclusión permite comparar cómo una decisión distinta sobre el mismo dato cambia el resultado (Silberschatz et al., 2018).",
    "En el simulador el MFU comparte el contador freq con el LFU. Cada referencia lo incrementa, vuelve a cero cuando la página deja la memoria, la víctima es la página con el valor mayor y los empates se resuelven por antigüedad. Ambos algoritmos reciben la misma cadena, los mismos marcos y las mismas condiciones iniciales."
   ],
   "lectura": [
    "El MFU terminó con 15 fallos y sin escrituras a disco, porque ninguna página modificada tuvo que salir. Expulsa la página más usada, y en este caso eso suele significar sacar justo la que el programa vuelve a pedir, por eso tuvo 4, 3 y 4 fallos en los bloques 1 a 3.",
    "Le fue bien en los bloques 5 y 6, con un fallo en cada uno, pero eso se debe a la forma de la cadena y no a que sea una buena política. Su inclusión sirve para contrastar con el LFU: el mismo contador, interpretado al revés, produce otro comportamiento."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que MFU quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 3 fallos y 2 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que MFU le fue peor que a la mayoría."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 4 fallos y 1 acierto. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que MFU le fue peor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que MFU quedó cerca del promedio."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que MFU le fue mejor que a la mayoría."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que MFU quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 1 = 1, página 2 = 1, página 3 = 1. La más usada es la página 1 (hubo empate de contador y se eligió la más antigua). Sale la página 1, y la página 4 entra en el marco 1. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 2. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El contador de la página 3 sube a 3. Marcos: 4, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "2",
      "1"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 4 = 1, página 2 = 1, página 3 = 3. La más usada es la página 3. Sale la página 3, y la página 1 entra en el marco 3. Marcos: 4, 2, 1.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "2",
      "1"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 3, es un acierto. El contador de la página 1 sube a 2. Marcos: 4, 2, 1.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "4",
      "2",
      "5"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 2,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 4 = 1, página 2 = 1, página 1 = 2. La más usada es la página 1. Sale la página 1, y la página 5 entra en el marco 3. Marcos: 4, 2, 5.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "3",
      "5"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 4 = 1, página 2 = 1, página 5 = 1. La más usada es la página 2 (hubo empate de contador y se eligió la más antigua). Sale la página 2, y la página 3 entra en el marco 2. Marcos: 4, 3, 5.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "3",
      "5"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 2, es un acierto. El contador de la página 3 sube a 2. Marcos: 4, 3, 5.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "4",
      "2",
      "5"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 4 = 1, página 3 = 2, página 5 = 1. La más usada es la página 3. Sale la página 3, y la página 2 entra en el marco 2. Marcos: 4, 2, 5.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "5"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 4 = 1, página 2 = 1, página 5 = 1. La más usada es la página 4 (hubo empate de contador y se eligió la más antigua). Sale la página 4, y la página 1 entra en el marco 1. Marcos: 1, 2, 5.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 2,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 1 = 1, página 2 = 1, página 5 = 1. La más usada es la página 5 (hubo empate de contador y se eligió la más antigua). Sale la página 5, y la página 6 entra en el marco 3. Marcos: 1, 2, 6.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "3",
      "6"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 1 = 1, página 2 = 1, página 6 = 1. La más usada es la página 2 (hubo empate de contador y se eligió la más antigua). Sale la página 2, y la página 3 entra en el marco 2. Marcos: 1, 3, 6.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 3, es un acierto. El contador de la página 6 sube a 2. Marcos: 1, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "1",
      "3",
      "7"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 1 = 1, página 3 = 1, página 6 = 2. La más usada es la página 6. Sale la página 6, y la página 7 entra en el marco 3. Marcos: 1, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 1 = 1, página 3 = 1, página 7 = 1. La más usada es la página 1 (hubo empate de contador y se eligió la más antigua). Sale la página 1, y la página 6 entra en el marco 1. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. El contador de la página 7 sube a 2. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. El contador de la página 7 sube a 3. Marcos: 6, 3, 7.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "3",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. El contador de la página 6 sube a 2. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 3, 7.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "3",
      "2"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 2,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 6 = 2, página 3 = 1, página 7 = 3. La más usada es la página 7. Sale la página 7, y la página 2 entra en el marco 3. Marcos: 6, 3, 2.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "3",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 3, es un acierto. El contador de la página 2 sube a 2. Marcos: 6, 3, 2.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "6",
      "3",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 1, es un acierto. El contador de la página 6 sube a 3. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 6, 3, 2.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "3",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 2, es un acierto. El contador de la página 3 sube a 2. Marcos: 6, 3, 2.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "3",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 2, es un acierto. El contador de la página 3 sube a 3. Marcos: 6, 3, 2.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "6",
      "3",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 3, es un acierto. El contador de la página 2 sube a 3. Marcos: 6, 3, 2.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "6",
      "3",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 2, es un acierto. El contador de la página 3 sube a 4. Marcos: 6, 3, 2.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "7",
      "2"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 1,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Contadores de uso: página 6 = 3, página 3 = 4, página 2 = 3. La más usada es la página 3. Sale la página 3, y la página 7 entra en el marco 2. Marcos: 6, 7, 2.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "6",
      "7",
      "2"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 2, es un acierto. El contador de la página 7 sube a 2. Marcos: 6, 7, 2.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 15,
    "escrituras": 0,
    "aciertos": 15,
    "tasa": "50,0 %",
    "lentitud": "40001"
   },
   "porBloque": [
    4,
    3,
    4,
    2,
    1,
    1
   ]
  },
  {
   "n": 11,
   "nombre": "Conjunto de trabajo (Working Set)",
   "corto": "Conjunto de trabajo",
   "criterio": "Sale una página fuera de la ventana de n referencias",
   "dato": "Último uso y ventana",
   "debil": "Si el conjunto no cabe, falla mucho",
   "que_hace": [
    "El conjunto de trabajo de un proceso es el conjunto de páginas distintas referenciadas dentro de una ventana reciente de n referencias. La idea es mantener en memoria las páginas que forman la localidad activa del proceso. Si ese conjunto no cabe en los marcos asignados, la tasa de fallos aumenta y aparece la hiperpaginación. El tamaño de la ventana es una decisión importante: una ventana corta reacciona rápido a los cambios y una larga conserva páginas de fases anteriores (Carretero et al., 2001, pp. 205-206). Sobre la hiperpaginación también puede verse Gate Smashers (2018a).",
    "El simulador implementa una versión simplificada con una ventana predeterminada de 5 referencias. Cuando necesita espacio, busca páginas que ya quedaron fuera de esa ventana y prefiere las no modificadas y las más antiguas. Si todas las páginas residentes siguen dentro de la ventana, registra un posible evento de hiperpaginación y expulsa la más antigua para continuar la simulación. También informa el tamaño medio observado del conjunto de trabajo."
   ],
   "lectura": [
    "El conjunto de trabajo terminó con 14 fallos, igual que el LRU y con la misma secuencia de víctimas. Con una ventana de 5 referencias y solo 3 marcos, casi siempre las tres páginas residentes estaban dentro del conjunto de trabajo, y en ese caso el algoritmo expulsa la más antigua, como hace el LRU. El simulador registró 6 veces esa situación, que indica una posible hiperpaginación.",
    "El tamaño medio del conjunto de trabajo fue de 3,10 páginas, muy cerca de los 3 marcos disponibles. Cuando el conjunto de trabajo no cabe en los marcos, ningún algoritmo puede evitar los fallos, y esa es la idea central de la hiperpaginación (Carretero et al., 2001, p. 205)."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 4 fallos y 1 acierto. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que Conjunto de trabajo quedó cerca del promedio."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que Conjunto de trabajo quedó cerca del promedio."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 4 fallos y 1 acierto. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que Conjunto de trabajo le fue peor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que Conjunto de trabajo le fue mejor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 2 fallos y 3 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que Conjunto de trabajo quedó cerca del promedio."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 1 fallo y 4 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que Conjunto de trabajo quedó cerca del promedio."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 1 se usó hace 3 pasos (dentro), página 2 se usó hace 2 pasos (dentro), página 3 se usó hace 1 pasos (dentro). Todas están dentro del conjunto de trabajo, es un posible caso de hiperpaginación, y se expulsa la más antigua. Sale la página 1, y la página 4 entra en el marco 1. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 4 páginas distintas. Marcos: 4, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "4",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 4, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 4 se usó hace 3 pasos (dentro), página 2 se usó hace 5 pasos (fuera), página 3 se usó hace 1 pasos (dentro). Entre las que están fuera de la ventana se prefiere la no modificada y, si hay empate, la más antigua. Sale la página 2, y la página 1 entra en el marco 2. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "4",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 2, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 4, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 0,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 4 se usó hace 5 pasos (fuera), página 1 se usó hace 1 pasos (dentro), página 3 se usó hace 3 pasos (dentro). Entre las que están fuera de la ventana se prefiere la no modificada y, si hay empate, la más antigua. Sale la página 4, y la página 5 entra en el marco 1. Marcos: 5, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 5, 1, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 5, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 5 se usó hace 3 pasos (dentro), página 1 se usó hace 4 pasos (dentro), página 3 se usó hace 1 pasos (dentro). Todas están dentro del conjunto de trabajo, es un posible caso de hiperpaginación, y se expulsa la más antigua. Sale la página 1, y la página 2 entra en el marco 2. Marcos: 5, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "5",
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 5 se usó hace 4 pasos (dentro), página 2 se usó hace 1 pasos (dentro), página 3 se usó hace 2 pasos (dentro). Todas están dentro del conjunto de trabajo, es un posible caso de hiperpaginación, y se expulsa la más antigua. Sale la página 5, y la página 1 entra en el marco 1. Marcos: 1, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 1 se usó hace 1 pasos (dentro), página 2 se usó hace 2 pasos (dentro), página 3 se usó hace 3 pasos (dentro). Todas están dentro del conjunto de trabajo, es un posible caso de hiperpaginación, y se expulsa la más antigua. Sale la página 3, y la página 6 entra en el marco 3. Marcos: 1, 2, 6.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "3",
      "6"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 1 se usó hace 2 pasos (dentro), página 2 se usó hace 3 pasos (dentro), página 6 se usó hace 1 pasos (dentro). Todas están dentro del conjunto de trabajo, es un posible caso de hiperpaginación, y se expulsa la más antigua. Sale la página 2, y la página 3 entra en el marco 2. Marcos: 1, 3, 6.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "1",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 4 páginas distintas. Marcos: 1, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 1 se usó hace 4 pasos (dentro), página 3 se usó hace 2 pasos (dentro), página 6 se usó hace 1 pasos (dentro). Todas están dentro del conjunto de trabajo, es un posible caso de hiperpaginación, y se expulsa la más antigua. Sale la página 1, y la página 7 entra en el marco 1. Marcos: 7, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 7, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 7, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 1, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 2 páginas distintas. Marcos: 7, 3, 6.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "7",
      "3",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 2 páginas distintas. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 7, 3, 6.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "7",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 7 se usó hace 2 pasos (dentro), página 3 se usó hace 7 pasos (fuera), página 6 se usó hace 1 pasos (dentro, modificada). Entre las que están fuera de la ventana se prefiere la no modificada y, si hay empate, la más antigua. Sale la página 3, y la página 2 entra en el marco 2. Marcos: 7, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "7",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 7, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "7",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide escribir en la página 6. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 7, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "6"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 0,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 7 se usó hace 5 pasos (fuera), página 2 se usó hace 2 pasos (dentro), página 6 se usó hace 1 pasos (dentro, modificada). Entre las que están fuera de la ventana se prefiere la no modificada y, si hay empate, la más antigua. Sale la página 7, y la página 3 entra en el marco 1. Marcos: 3, 2, 6.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 3, 2, 6.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "3",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 3, 2, 6.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "3",
      "2",
      "6"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 1, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 3, 2, 6.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Ventana de 5 referencias. página 3 se usó hace 1 pasos (dentro), página 2 se usó hace 2 pasos (dentro), página 6 se usó hace 5 pasos (fuera, modificada). Entre las que están fuera de la ventana se prefiere la no modificada y, si hay empate, la más antigua. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 7 entra en el marco 3. Marcos: 3, 2, 7.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "3",
      "2",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. El conjunto de trabajo de las últimas 5 referencias tiene 3 páginas distintas. Marcos: 3, 2, 7.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 14,
    "escrituras": 1,
    "aciertos": 16,
    "tasa": "46,7 %",
    "lentitud": "40001"
   },
   "porBloque": [
    4,
    2,
    4,
    1,
    2,
    1
   ]
  },
  {
   "n": 12,
   "nombre": "MRU (más recientemente usada)",
   "corto": "MRU",
   "criterio": "Sale la usada más recientemente",
   "dato": "Instante del último uso",
   "debil": "Rinde mal si se reutilizan páginas recientes",
   "que_hace": [
    "El MRU es el opuesto del LRU: expulsa la página que se usó hace menos tiempo. Parece contradecir la proximidad temporal de las referencias, pero resulta adecuado en recorridos cíclicos: en un bucle, la página usada más recientemente es la que tardará más en volver a necesitarse, de modo que el MRU conserva las que se usarán pronto. Chou y DeWitt (1985) señalan que, para referencias cíclicas secuenciales, el MRU es más adecuado que el LRU. Con referencias que reutilizan enseguida las páginas recientes, en cambio, rinde mal. Un video sobre este algoritmo es Gate Smashers (2020).",
    "En el simulador se recorre la tabla de marcos y se elige el marco cuya página tiene el mayor valor de last_use, el instante del último acceso."
   ],
   "lectura": [
    "El MRU terminó con 17 fallos, el mayor del caso. Pensado para recorridos cíclicos, igualó al Óptimo en el bloque 3 con 2 fallos, frente a 4 del FIFO y del LRU. Junto con el LIFO tuvo el peor bloque 1, con 5 fallos, y fue el único peor en el bloque 6, con 3 fallos.",
    "En el bloque 6, al volver a las páginas 3 y 2, expulsó justo la usada más recientemente: en el paso 27 salió la 3, en el 28 salió la 2 y en el 29 volvió a salir la 3, con tres fallos seguidos. Muestra que el MRU conviene a ciclos largos y perjudica cuando se reutilizan las páginas recientes."
   ],
   "bloques": [
    {
     "n": 1,
     "nombre": "Arranque en frío",
     "desde": 1,
     "hasta": 5,
     "resumen": "Resumen del bloque 1: 5 fallos y 0 aciertos. El Óptimo tuvo 4 fallos en este bloque y el promedio de los doce algoritmos fue 4,2, de modo que MRU le fue peor que a la mayoría."
    },
    {
     "n": 2,
     "nombre": "Localidad de referencia",
     "desde": 6,
     "hasta": 10,
     "resumen": "Resumen del bloque 2: 1 fallo y 4 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que MRU le fue mejor que a la mayoría."
    },
    {
     "n": 3,
     "nombre": "Recorrido de cuatro páginas",
     "desde": 11,
     "hasta": 15,
     "resumen": "Resumen del bloque 3: 2 fallos y 3 aciertos. El Óptimo tuvo 2 fallos en este bloque y el promedio de los doce algoritmos fue 3,0, de modo que MRU le fue mejor que a la mayoría."
    },
    {
     "n": 4,
     "nombre": "Cambio de fase",
     "desde": 16,
     "hasta": 20,
     "resumen": "Resumen del bloque 4: 3 fallos y 2 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 1,7, de modo que MRU le fue peor que a la mayoría."
    },
    {
     "n": 5,
     "nombre": "Escrituras",
     "desde": 21,
     "hasta": 25,
     "resumen": "Resumen del bloque 5: 3 fallos y 2 aciertos. El Óptimo tuvo 1 fallo en este bloque y el promedio de los doce algoritmos fue 2,0, de modo que MRU le fue peor que a la mayoría."
    },
    {
     "n": 6,
     "nombre": "Regreso a páginas antiguas",
     "desde": 26,
     "hasta": 30,
     "resumen": "Resumen del bloque 6: 3 fallos y 2 aciertos. El Óptimo tuvo 0 fallos en este bloque y el promedio de los doce algoritmos fue 1,2, de modo que MRU le fue peor que a la mayoría."
    }
   ],
   "pasos": [
    {
     "paso": 1,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      null,
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 0,
     "texto": "Se pide la página 1. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 1. Marcos: 1, libre, libre.",
     "bloque": 1
    },
    {
     "paso": 2,
     "ref": "2",
     "w": false,
     "marcos": [
      "1",
      "2",
      null
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 2. Marcos: 1, 2, libre.",
     "bloque": 1
    },
    {
     "paso": 3,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": null,
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo, y hay un marco libre, así que entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 4,
     "ref": "4",
     "w": false,
     "marcos": [
      "1",
      "2",
      "4"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 4. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 3 en el paso 3. La usada más recientemente es la página 3. Sale la página 3, y la página 4 entra en el marco 3. Marcos: 1, 2, 4.",
     "bloque": 1
    },
    {
     "paso": 5,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "4",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 1 en el paso 1, página 2 en el paso 2, página 4 en el paso 4. La usada más recientemente es la página 4. Sale la página 4, y la página 3 entra en el marco 3. Marcos: 1, 2, 3.",
     "bloque": 1
    },
    {
     "paso": 6,
     "ref": "3",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. MRU actualiza el último uso de la página 3 al paso 6, ahora es la candidata a salir. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 7,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. MRU actualiza el último uso de la página 1 al paso 7, ahora es la candidata a salir. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 8,
     "ref": "1",
     "w": false,
     "marcos": [
      "1",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 1. Ya está en el marco 1, es un acierto. MRU actualiza el último uso de la página 1 al paso 8, ahora es la candidata a salir. Marcos: 1, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 9,
     "ref": "5",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 0,
     "texto": "Se pide la página 5. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 1 en el paso 8, página 2 en el paso 2, página 3 en el paso 6. La usada más recientemente es la página 1. Sale la página 1, y la página 5 entra en el marco 1. Marcos: 5, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 10,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. MRU actualiza el último uso de la página 3 al paso 10, ahora es la candidata a salir. Marcos: 5, 2, 3.",
     "bloque": 2
    },
    {
     "paso": 11,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. MRU actualiza el último uso de la página 3 al paso 11, ahora es la candidata a salir. Marcos: 5, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 12,
     "ref": "2",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. MRU actualiza el último uso de la página 2 al paso 12, ahora es la candidata a salir. Marcos: 5, 2, 3.",
     "bloque": 3
    },
    {
     "paso": 13,
     "ref": "1",
     "w": false,
     "marcos": [
      "5",
      "1",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide la página 1. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 2 en el paso 12, página 3 en el paso 11. La usada más recientemente es la página 2. Sale la página 2, y la página 1 entra en el marco 2. Marcos: 5, 1, 3.",
     "bloque": 3
    },
    {
     "paso": 14,
     "ref": "6",
     "w": false,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "1",
     "marco_nuevo": 1,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 1 en el paso 13, página 3 en el paso 11. La usada más recientemente es la página 1. Sale la página 1, y la página 6 entra en el marco 2. Marcos: 5, 6, 3.",
     "bloque": 3
    },
    {
     "paso": 15,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. MRU actualiza el último uso de la página 3 al paso 15, ahora es la candidata a salir. Marcos: 5, 6, 3.",
     "bloque": 3
    },
    {
     "paso": 16,
     "ref": "6",
     "w": false,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 6. Ya está en el marco 2, es un acierto. MRU actualiza el último uso de la página 6 al paso 16, ahora es la candidata a salir. Marcos: 5, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 17,
     "ref": "7",
     "w": false,
     "marcos": [
      "5",
      "7",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 1,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 6 en el paso 16, página 3 en el paso 15. La usada más recientemente es la página 6. Sale la página 6, y la página 7 entra en el marco 2. Marcos: 5, 7, 3.",
     "bloque": 4
    },
    {
     "paso": 18,
     "ref": "6",
     "w": false,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 1,
     "texto": "Se pide la página 6. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 7 en el paso 17, página 3 en el paso 15. La usada más recientemente es la página 7. Sale la página 7, y la página 6 entra en el marco 2. Marcos: 5, 6, 3.",
     "bloque": 4
    },
    {
     "paso": 19,
     "ref": "7",
     "w": false,
     "marcos": [
      "5",
      "7",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 1,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 6 en el paso 18, página 3 en el paso 15. La usada más recientemente es la página 6. Sale la página 6, y la página 7 entra en el marco 2. Marcos: 5, 7, 3.",
     "bloque": 4
    },
    {
     "paso": 20,
     "ref": "7",
     "w": false,
     "marcos": [
      "5",
      "7",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 2, es un acierto. MRU actualiza el último uso de la página 7 al paso 20, ahora es la candidata a salir. Marcos: 5, 7, 3.",
     "bloque": 4
    },
    {
     "paso": 21,
     "ref": "6",
     "w": true,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "7",
     "marco_nuevo": 1,
     "texto": "Se pide escribir en la página 6. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 7 en el paso 20, página 3 en el paso 15. La usada más recientemente es la página 7. Sale la página 7, y la página 6 entra en el marco 2. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 5, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 22,
     "ref": "2",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": true,
     "sale": "6",
     "marco_nuevo": 1,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 6 en el paso 21, página 3 en el paso 15. La usada más recientemente es la página 6. Sale la página 6, que estaba modificada y se escribe primero a disco, y la página 2 entra en el marco 2. Marcos: 5, 2, 3.",
     "bloque": 5
    },
    {
     "paso": 23,
     "ref": "2",
     "w": false,
     "marcos": [
      "5",
      "2",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 2. Ya está en el marco 2, es un acierto. MRU actualiza el último uso de la página 2 al paso 23, ahora es la candidata a salir. Marcos: 5, 2, 3.",
     "bloque": 5
    },
    {
     "paso": 24,
     "ref": "6",
     "w": true,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 1,
     "texto": "Se pide escribir en la página 6. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 2 en el paso 23, página 3 en el paso 15. La usada más recientemente es la página 2. Sale la página 2, y la página 6 entra en el marco 2. Como es una escritura, la página queda marcada como modificada (M=1). Marcos: 5, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 25,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. MRU actualiza el último uso de la página 3 al paso 25, ahora es la candidata a salir. Marcos: 5, 6, 3.",
     "bloque": 5
    },
    {
     "paso": 26,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 3. Ya está en el marco 3, es un acierto. MRU actualiza el último uso de la página 3 al paso 26, ahora es la candidata a salir. Marcos: 5, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 27,
     "ref": "2",
     "w": false,
     "marcos": [
      "5",
      "6",
      "2"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 2. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 6 en el paso 24, página 3 en el paso 26. La usada más recientemente es la página 3. Sale la página 3, y la página 2 entra en el marco 3. Marcos: 5, 6, 2.",
     "bloque": 6
    },
    {
     "paso": 28,
     "ref": "3",
     "w": false,
     "marcos": [
      "5",
      "6",
      "3"
     ],
     "fallo": true,
     "sale": "2",
     "marco_nuevo": 2,
     "texto": "Se pide la página 3. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 6 en el paso 24, página 2 en el paso 27. La usada más recientemente es la página 2. Sale la página 2, y la página 3 entra en el marco 3. Marcos: 5, 6, 3.",
     "bloque": 6
    },
    {
     "paso": 29,
     "ref": "7",
     "w": false,
     "marcos": [
      "5",
      "6",
      "7"
     ],
     "fallo": true,
     "sale": "3",
     "marco_nuevo": 2,
     "texto": "Se pide la página 7. No está en memoria, es un fallo y no quedan marcos libres. Último uso de cada página residente: página 5 en el paso 9, página 6 en el paso 24, página 3 en el paso 28. La usada más recientemente es la página 3. Sale la página 3, y la página 7 entra en el marco 3. Marcos: 5, 6, 7.",
     "bloque": 6
    },
    {
     "paso": 30,
     "ref": "7",
     "w": false,
     "marcos": [
      "5",
      "6",
      "7"
     ],
     "fallo": false,
     "sale": null,
     "marco_nuevo": null,
     "texto": "Se pide la página 7. Ya está en el marco 3, es un acierto. MRU actualiza el último uso de la página 7 al paso 30, ahora es la candidata a salir. Marcos: 5, 6, 7.",
     "bloque": 6
    }
   ],
   "total": {
    "fallos": 17,
    "escrituras": 1,
    "aciertos": 13,
    "tasa": "56,7 %",
    "lentitud": "48001"
   },
   "porBloque": [
    5,
    1,
    2,
    3,
    3,
    3
   ]
  }
 ],
 "caso": [
  [
   "1",
   "1 a 5",
   "1, 2, 3, 4, 3",
   "Arranque en frío"
  ],
  [
   "2",
   "6 a 10",
   "3, 1, 1, 5, 3",
   "Localidad de referencia"
  ],
  [
   "3",
   "11 a 15",
   "3, 2, 1, 6, 3",
   "Recorrido de cuatro páginas"
  ],
  [
   "4",
   "16 a 20",
   "6, 7, 6, 7, 7",
   "Cambio de fase"
  ],
  [
   "5",
   "21 a 25",
   "6w, 2, 2, 6w, 3",
   "Escrituras"
  ],
  [
   "6",
   "26 a 30",
   "3, 2, 3, 7, 7",
   "Regreso a páginas antiguas"
  ]
 ]
};
