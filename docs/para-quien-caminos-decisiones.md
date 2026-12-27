# Para quién — caminos claros (pensado, no cerrado)

**Fecha:** 26 dic 2026  
**Páginas:** `/para-quien` y `/en/para-quien`  
**Preview:** `http://localhost:4321/para-quien`  
**Retomar:** *«vamos a ver qué hacemos en la micro de para quien»* · *«para quien caminos»* · *«paraQuienCaminos»*

Este documento recoge lo hablado el 26 dic 2026. No sustituye al código. La página no se ha tocado. No hay commit de página.

Cuando llegue el momento de abrir esta micro, leer esto antes de proponer o cambiar nada.

## 🔹 Lo que pidió el fundador

Medio diseñado, pensado: poner y mejorar la micro de Para quién con caminos claros, **después** de enseñar lo que pone ahora. Que se pueda hacer clic ahí. Badges del tipo *Soy trader individual*, *Soy academia*, etc.

Esa frase de los badges es del fundador. No estaba escrita en las notas del 21 dic.

## 🔹 Estado real al documentar

Mirado en la vista previa en español, el 26 dic 2026 noche. Código: `src/pages/para-quien.astro`, `src/pages/en/para-quien/index.astro`, chips en `src/i18n/home.js`.

### Home

Tras la definición, *No es un solo perfil.* y la lista:

- **Trader individual** → `/para-quien`
- **Academias** → `/company/academias`
- **Swing / overnight** → sin enlace
- **Fondeo** → `/para-quien`
- **Empresas** → `/company/empresas`
- Debajo, *Para quién →* → `/para-quien`

Trader y Fondeo llegan al mismo sitio. Swing no tiene clic.

### La micro `/para-quien`

Lo que sí está:

- Título: *No es un solo perfil. Es el cuadro entero en MT5.*
- Tres bloques de lectura: *Freno y precisión*, *Intradía y swing*, *Enseñanza y verificación*. Las pastillas no se pulsan.
- Enlaces de profundidad: HyperClose, Evidencia, *Operación en curso — sigues protegido*.
- Cuatro capas clicables: Precisión, HyperClose, Evidencia, SML.
- Caja *Equipos e instituciones*: habla de academias, props y quien revisa ejecución. El enlace principal es *Hablar por canal empresas →*.
- Cierre: mapa a Cómo funciona y botón de demo.

Lo que no está:

- Caminos claros después de enseñar el cuadro.
- Badges para pulsar del tipo *Soy trader individual* o *Soy academia*.
- Una página propia de fondeo. El fondeo vive como una línea dentro de *Intradía y swing*.

La página enseña el cuadro y ahí se corta. Quien llega desde la home no puede decir «yo soy esto» y seguir.

### Notas anteriores, para no mezclarlas

- 28 jun 2026: la micro se dio por cerrada como página del cuadro entero. Eso no incluye estos caminos.
- 18 dic 2026: quedó aparcado el mapa de clics por segmento (trader, academia, fondeo, swing, overnight). Un clic de academia no debía ir a un formulario.
- 21 dic 2026, `docs/cableado-home-decisiones.md` § *Clics de la home*: trader individual abre una micropágina cuya idea es el cuadro entero; trader y fondeo van al mismo sitio; Empresas, destino por decidir. Esa nota está desfasada en dos puntos: Empresas ya va a `/company/empresas`, y Academias ya no va a Empresas, va a `/company/academias`.

## 🔹 Cómo se propuso el 26 dic

Esto es la propuesta dicha en el chat. **No está cerrado.** El fundador pidió dejarlo documentado para cuando se retome. No pidió implementarlo.

1. Primero se queda lo que pone ahora. El cuadro entero, antes de pedir que se elija quién eres.
2. Después, los caminos, para pulsar.
3. El texto de cada badge se cierra antes de ponerlo. *Soy…* sirve si quien llega elige. En la home pueden seguir los nombres cortos.
4. La caja *Equipos e instituciones* no puede ser la única puerta de una academia. Ahora junta academia y canal empresas.

Caminos propuestos, pendientes de sí o no:

1. *Soy trader individual* → Cómo funciona. Quien ya está en Para quién no gana nada si el clic le devuelve a la misma página.
2. *Soy academia* → `/company/academias`. No al formulario de Empresas.
3. Fondeo → no tiene página propia. Mientras no exista, el clic puede ir a Cómo funciona, tramo intradía. No inventar una micro de fondeo en esta pasada.
4. *Swing / overnight* → el bloque de swing en Cómo funciona.
5. *Empresas* → `/company/empresas`.

Si el orden de caminos vale, el siguiente paso es la frase exacta de cada badge.

## 🔹 Dónde entra

No pide grabar. Se puede cerrar el mapa de clics en conversación. La página no se toca hasta que estén dichos los badges y el destino de cada uno.

SML y Evidencia siguen aparcadas. Son otra faena.

## 🔹 Qué no cierra este documento

- No aprueba las frases *Soy trader individual*, *Soy academia* ni el resto.
- No aprueba los destinos de la lista de arriba.
- No cambia la home, ni Academias, ni Empresas, ni Cómo funciona.
- No reabre el copy cerrado de junio, salvo este añadido de caminos cuando se retome.
- No hay commit.
