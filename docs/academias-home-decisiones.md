# Academias en la home — decisiones del 20 dic 2026

Documento de la pasada de la píldora de academias en la home (`/` y `/en/`). Preview usada: `http://localhost:4321/`.

Este texto recoge lo acordado hoy. No sustituye al código: el estado vivo está en `src/i18n/home.js`, `src/components/pages/HomePageView.astro` y `src/styles/home-page.css`.

## 🔹 Estado real al documentar

Al abrir el repo para escribir esto, el árbol de trabajo estaba limpio y `main` coincidía con `origin/main`.

El código de academias de esta pasada **ya está commiteado y ya está en el remoto**. No queda pendiente de commit. Lo que no está en git es este documento, creado después.

Commits de la pasada, en orden:

1. `c35ec67` — `web(tevsys): reordena academias en la home: seguimiento, oportunidad con datos reales y no juzgamos`
2. `30227fb` — `web(tevsys): completa el título de academias en inglés y activa el subrayado`
3. `d4894a2` — `web(tevsys): traduce al inglés el seguimiento de academias y iguala el aire de la tercera frase`
4. `9881f87` — `Update home.js` (tercera frase en inglés y su subrayado)

Fuera de esta píldora, el mismo día también quedó `bc75a17` (`Update home.js`): se quitó de la home la frase «Cada cierre deja dos tiempos trazables» / «Each close leaves two traceable times.» No forma parte del bloque de academias.

## 🔹 Decisiones y porqué

### 1. Orden de las tres frases

Orden final, igual en español y en inglés:

1. Seguimiento individualizado de los alumnos.
2. La oportunidad de demostrar calidad con datos reales.
3. No juzgamos la estrategia.

Porqué: ese fue el orden pedido, para que el bloque abra por el seguimiento, siga con la oportunidad demostrable y cierre en que no juzgamos la estrategia. El mismo orden se aplicó en inglés.

En el mismo paso, la segunda frase dejó de ser «Con todo el proceso demostrable, curva de aprendizaje real.» y pasó a:

- ES: *Una oportunidad que ninguna academia había tenido: demostrar su calidad con datos reales.*
- EN: *An opportunity no academy had before: proving its quality with real data.*

Porqué de esa frase: se acordó como oportunidad nueva, no como exigencia, y con datos reales. Sustituye a la curva de aprendizaje que había antes.

Al reordenar, los retrasos de entrada se recolocaron para que la primera frase visible siguiera apareciendo primero.

### 2. Título completo en inglés, con el mismo subrayado

Antes, en inglés el título era solo *Academies*. El subrayado solo se pintaba si el título empezaba por `Academias. `.

Quedó:

*Academies. The student proves it, and so do you.*

El subrayado va en *The student proves it, and so do you.*, igual que en español va en *El alumno lo demuestra, vosotros también.*

Porqué: el título español dice que el alumno lo demuestra y la academia también. El inglés tenía que decir lo mismo, no quedarse en la etiqueta sola. El corte del título ya no depende de que la frase esté en español: si hay un punto y un espacio, la segunda parte lleva la raya.

### 3. Primera frase en inglés, traducción fiel

La primera frase inglesa era *Let the student prove it — agreed limits and evidence, not a story.* No correspondía al español.

Español, sin tocar:

*Seguimiento individualizado de los alumnos, con todo el recorrido consultable.*

Inglés aplicado:

*Individualized follow-up of the students, with the full journey available to consult.*

Mismo corte visual que el español: cabeza más marcada y remate subrayado.

Porqué: la home inglesa tiene que decir lo mismo que la española, en el mismo orden.

### 4. Tercera frase en inglés, con subrayado

Español, sin tocar:

*No juzgamos vuestra estrategia: te mostramos qué ocurre en la cuenta bajo las reglas de la academia.*

En español el subrayado no cubre toda la frase. Cubre solo *te mostramos qué ocurre en la cuenta bajo las reglas de la academia.*

Inglés aplicado, con el texto pedido:

*We don’t judge the strategy. We see what they do under your academy rules.*

El subrayado inglés queda en *We see what they do under your academy rules.*, el mismo papel que el remate español.

Porqué: en inglés la tercera frase iba entera, sin raya. Si el español subraya el remate, el inglés también.

### 5. Aire entre las tres frases

Tras el reorden, la tercera frase había quedado pegada a la segunda. La causa: la frase de cierre seguía con margen inferior a cero, porque antes era la última.

Se añadió margen superior a la tercera frase, el mismo `0.72rem` que separa la primera de la segunda. Vale para español e inglés, porque el estilo es común.

Medida en la home en español, después del ajuste:

- Escritorio, 1920 px de ancho: 14,39 px entre la primera y la segunda, y 14,39 px entre la segunda y la tercera.
- Móvil, 390 px de ancho: el margen aplicado es 12,96 px. La medida visual dio 12,95 px y 12,96 px; esa centésima es redondeo, no un hueco distinto.

Porqué: las tres frases tienen que respirar igual. Si la tercera queda más junta, el bloque se lee apelotonado.

### 6. «student», no «alum»

En una propuesta se habló de meter al alumno en la frase de la oportunidad. No se usó *alum*.

Porqué: en inglés *alum* es exalumno. El alumno de la academia es *student*. Esa palabra no entró en el copy publicado. El título inglés usa *student*. La primera frase inglesa usa *students*.

## 🔹 Estado final de los tres archivos

Los números de abajo son el diff acumulado de esta pasada, desde el padre de `c35ec67` hasta `9881f87`. No son cambios sin commitear.

### `src/i18n/home.js` — 13 líneas añadidas, 6 quitadas

- Español: la segunda frase pasa a la oportunidad con datos reales. El seguimiento y «no juzgamos» no cambian de texto.
- Inglés: título completo; primera frase traducida, con cabeza y remate; segunda frase de la oportunidad; tercera frase nueva, con cabeza y remate para el subrayado.

### `src/components/pages/HomePageView.astro` — 16 líneas añadidas, 13 quitadas

- Las tres frases se pintan en este orden: seguimiento, oportunidad, no juzgamos.
- El título parte por el primer punto y espacio, así el subrayado funciona en español y en inglés.

El recuento `+33/−30` no coincide con este diff. Ese número no sale del historial de estos commits.

### `src/styles/home-page.css` — 19 líneas añadidas, 15 quitadas

- Los retrasos de entrada siguen el orden nuevo: primero el seguimiento, luego la oportunidad, al final «no juzgamos».
- La tercera frase recupera el mismo aire que hay entre las dos primeras.

## 🔹 Qué no se tocó

- El texto español de la píldora, salvo el cambio ya citado de la segunda frase al reordenar.
- No se hizo commit ni push al escribir este documento.
