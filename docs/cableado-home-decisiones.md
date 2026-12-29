# Cableado de la home y de Cómo funciona — decisiones

**Fecha:** 21 dic 2026  
**Preview:** `http://localhost:4321/`

Este documento recoge lo acordado para el cableado: el bloque intradía de Cómo funciona, y lo que queda pendiente de cablear con la misma imagen.

No sustituye al código. Donde la página de ahora no coincide, se dice en cada punto.

No se ha tocado la página al escribir esto. No hay commit.

El documento anterior `docs/como-funciona-intradia-decisiones.md` queda como nota de la pasada previa. Si hay diferencia, manda este archivo: aquí el orden con Lunes primero ya no está abierto, está pendiente de implementar.

## 🔹 Imagen común

Limpio, minimalista, elegante. Sin cajas. Transiciones limpias. Anclas. Letra de máquina, con flecha ámbar al pasar el ratón.

Esa es la imagen de intradía. Lo pendiente de más abajo tiene que seguirla.

## 🔹 Intradía en Cómo funciona

Páginas: `/como-funciona#intradia` y `/en/como-funciona#intradia`.

### 1. Un solo rectángulo

Acordado: un solo rectángulo de vídeo. Cambia de clip según la pestaña activa: Preparar la protección, Ya estás protegido, Operación en curso. No se alarga la página con scroll a bloques nuevos.

Estado: no está hecho. Solo Preparar tiene el vídeo. Las otras dos pestañas siguen siendo texto.

### 2. Miniaturas en carril horizontal

Acordado: las miniaturas van en un carril horizontal con scroll.

- Escritorio: tres completas y un trozo de la cuarta.
- Portátil: dos completas y un trozo.

**Pendiente de implementar.** Ahora las miniaturas son verticales: en escritorio, columna a la derecha del vídeo; en ventana estrecha, debajo del vídeo. Hoy solo hay tres miniaturas, y solo en Preparar. No hay cuarta.

### 3. Clic en la miniatura

Acordado: al pulsar una miniatura, el vídeo grande cambia y se reproduce al instante.

Estado: hecho en Preparar, en español y en inglés.

### 4. Primera miniatura: Lunes, con póster

Acordado: la primera miniatura es Lunes, con su póster como vista previa. El clip es *Lunes: entra la protección que programaste* / *Monday: the protection you scheduled kicks in*.

**Pendiente de implementar el orden.** Ahora la lista empieza por *Fin de semana: deja la protección lista para el lunes*. Lunes es la segunda. Al cargar, el vídeo grande sí arranca en Lunes, con su póster, y esa miniatura es la marcada.

### 5. Sin marco y sin título repetido

Acordado: sin marco redondeado y sin el título interior que repetía la pestaña. Vídeo y miniaturas sobre el fondo oscuro.

Estado: hecho en Preparar. Las otras dos pestañas todavía muestran su título interior.

### 6. Título

Acordado: subrayado ámbar a gris, desde la ó de *Cómo*, al ancho del texto. En inglés, después de la H de *How*. Tamaño de *Capital*.

Estado: hecho en español y en inglés.

### 7. Pestañas

Acordado: estilo de los perfiles de la home. Letra de máquina, gris, flecha ámbar al pasar el ratón, ámbar en la activa. Tamaño 15 px.

Estado: hecho en español y en inglés.

### 8. Frases

En la página, Preparar:

- ES: *Primero preparas la protección. Después, con los límites activos, ves qué pasa mientras operas.*
- EN: *First you prepare protection. Then, with the limits on, you see what happens while you trade.*

Provisional, sujeta a revisión, **aún no aplicada** en Ya estás protegido:

- ES: *Con la protección ya puesta, ves qué pasa si retocas o ajustas.*
- EN: *With protection already on, you see what happens if you retouch or adjust.*

Ahora esa pestaña dice *Límites activos. Qué pasa si operas o retocas.* / *Limits on. What happens if you trade or adjust.*

### 9. Ancla desde la home

Acordado: el clic de *intradía* / *intraday* lleva a `#intradia`, con la misma transición de llegada que *¿Cómo sabemos qué pasó en tu operativa?*

Esa transición es el fundido corto al llegar con ancla. No es un scroll lento por la home.

Estado: el destino y el fundido están puestos.

### 10. Texto bajo el vídeo

Acordado: *Vídeo central · 40s* es placeholder. En la página el texto real es *Vídeo central · unos 40 s* / *Main video · about 40 s*, y cambia al pulsar otra miniatura.

### 11. Separador gris

Acordado: el separador gris entre las pestañas y la frase de entrada tiene unos 31 px de aire arriba y abajo. Grosor y color no cambian.

Estado: hecho en español y en inglés.

## 🔹 Pendiente de cablear

Misma imagen que intradía: limpio, minimalista, elegante, sin cajas, transiciones limpias, anclas, letra de máquina con flecha ámbar al pasar el ratón.

Swing y los clics de la home siguen abiertos. El corte de Tu ID se cambió el 29 dic 2026, tarde: ver el punto 2. Sin commit.

### 1. Swing

Ajustar la página de swing y sus clics a esta imagen.

Ahora el clic *swing* de la home lleva a `/como-funciona#overnight-laborable`. El perfil *Swing / overnight* de la home no tiene enlace. El bloque de swing en Cómo funciona sigue con su presentación actual, distinta de la de intradía.

### 2. Tu ID tevsys

En el dictado llegó como «tu idea de tevsys». El bloque de la página es **Tu ID tevsys**.

Desde el 29 dic 2026, tarde, el corte cian dice *Identidad de cada caso*, con las dos rayas. Debajo queda *Tu ID tevsys*. Ya no dice *Aquí comienza la fase de auditoría*, y el rótulo interior se quitó para no repetirlo. Vista previa local, sin commit. El bloque de hechos, debajo, sigue aparte: la recepción pública no está abierta.

### 3. Clics de la home

- **Trader individual** abre una micropágina. La idea de esa página: no es solo un perfil, es el cuadro entero en MT5. Esa frase es la idea, no un texto ya aprobado para publicar.
- **Trader individual** y **Fondeo** van al mismo sitio.
- **Empresas**: destino por decidir.

Ahora *Trader individual* y *Fondeo* van los dos a `/para-quien`. *Empresas* tiene la flecha y el destino vacío. *Academias* sigue yendo a `/company/empresas`; este acuerdo no lo cambia.

**Estado visto el 26 dic 2026, sin cambiar esta nota del 21 dic:** *Empresas* ya va a `/company/empresas`. *Academias* ya va a `/company/academias`. *Swing / overnight* sigue sin enlace. Lo pensado para después, dentro de la micro Para quién, está en `docs/para-quien-caminos-decisiones.md`. No está cerrado.

## 🔹 Qué no cierra este documento

- No implementa el carril horizontal ni pone Lunes primero.
- No monta el rectángulo único ni la cuarta miniatura.
- No aplica la frase provisional de Ya estás protegido.
- No cambia swing, Tu ID tevsys ni los clics de la home.
- No hay commit.
