# Cómo funciona — intradía: decisiones del bloque de miniaturas

**Fecha:** 21 dic 2026  
**Páginas:** `/como-funciona#intradia` y `/en/como-funciona#intradia`  
**Preview:** `http://localhost:4321/como-funciona#intradia`

Este documento no va en `academias-home-decisiones.md`. Aquel recoge la píldora de academias en la home. Este recoge el bloque intradía de Cómo funciona.

Recoge lo que el fundador pide dejar acordado. No sustituye al código. Donde la página de ahora no coincide, se dice abajo, en **Estado real al documentar**.

No se ha tocado la página al escribir esto. No hay commit.

## 🔹 Estado real al documentar

Mirado en el código de `src/pages/como-funciona.astro` y `src/pages/en/como-funciona.astro`, y en la vista previa en español tras recargar.

Lo que sí está en la página:

- Tres pestañas: Preparar la protección, Ya estás protegido, Operación en curso.
- El vídeo grande y las miniaturas solo existen dentro de **Preparar la protección**.
- Hay tres miniaturas, en columna a la derecha del vídeo en escritorio. No hay carril horizontal ni scroll.
- El orden de esa lista es: fin de semana, lunes, error de límite.
- Al cargar, el vídeo grande y la miniatura marcada son **Lunes: entra la protección que programaste**, con el póster de ese clip.
- Pulsar una miniatura cambia el vídeo grande y lo reproduce.
- El marco redondeado y el título interior repetido de Preparar ya no están.
- El título de la sección, las pestañas, la frase de Preparar y el clic desde la home sí coinciden con los puntos 6, 7 (solo Preparar) y 8.

Lo que **no** está en la página:

- Un solo rectángulo de vídeo que cambie al pasar de pestaña.
- El carril horizontal: tres miniaturas completas y un trozo de la cuarta en escritorio; dos completas y un trozo en portátil.
- Una cuarta miniatura. Hoy solo hay tres, y solo en Preparar.
- La frase provisional de Ya estás protegido. Sigue *Límites activos. Qué pasa si operas o retocas.* / *Limits on. What happens if you trade or adjust.*
- Las pestañas Ya estás protegido y Operación en curso siguen con su título interior.

## 🔹 Decisiones a dejar escritas

### 1. Un solo rectángulo, sin alargar la página

Acordado: un solo rectángulo de vídeo. Cambia de clip según la pestaña activa: Preparar la protección, Ya estás protegido, Operación en curso. No se baja a bloques nuevos con scroll.

Porqué: la página no debe crecer un bloque por cada tramo. El visitante cambia de tramo y el mismo sitio enseña el vídeo de ese tramo.

Estado: no está hecho. Cambiar de pestaña enseña otro panel de texto. Solo Preparar tiene el vídeo.

### 2. Miniaturas en carril horizontal

Acordado: las miniaturas van en un carril horizontal con scroll.

- En escritorio se ven tres completas y un trozo de la cuarta.
- En portátil se ven dos completas y un trozo.

Porqué: el trozo avisa de que hay más clips, sin llenar la página con una lista larga.

Estado: no está hecho. Las tres miniaturas de Preparar están en columna, a la derecha del vídeo. No hay scroll horizontal. El móvil, por debajo de 760 px, las pone debajo del vídeo, también en columna. No se ha fijado aquí cuántas se ven en el teléfono.

### 3. Pulsar una miniatura reproduce el vídeo grande

Acordado: al pulsar una miniatura, el vídeo grande cambia y se reproduce solo, como en YouTube.

Estado: hecho en Preparar, en español y en inglés. La miniatura pulsada queda marcada. El título y la duración bajo el vídeo se actualizan. Todavía no aplica a las otras dos pestañas, porque ahí no hay vídeo.

### 4. La primera miniatura visible

Texto pedido para este documento: la primera miniatura visible es «Lunes» (deja la protección lista para el lunes), con su frame congelado o póster como vista previa.

Hay dos clips distintos en la página, y esa frase mezcla los dos nombres:

- *Fin de semana: deja la protección lista para el lunes* — es la primera de la lista. No es la que arranca marcada.
- *Lunes: entra la protección que programaste* — es la que arranca en el vídeo grande, con su póster, y es la segunda de la lista.

Hasta que se diga cuál de los dos abre el carril, no se da por cerrado el orden. El póster como vista previa sí es el criterio: la miniatura enseña un frame del clip, no un hueco vacío.

### 5. Sin marco redondeado y sin título repetido

Acordado: se quitan el marco redondeado y el título interior que repetía la pestaña. El vídeo y las miniaturas van sobre el fondo oscuro.

Estado: hecho en Preparar, en español y en inglés. Las otras dos pestañas todavía muestran su título interior, porque aún no tienen el rectángulo de vídeo.

### 6. Título y pestañas

Acordado: el título de la sección usa el subrayado ámbar a gris. En español arranca en la ó de *Cómo* y mide el ancho del texto. En inglés arranca después de la H de *How*.

Las pestañas usan el estilo de los perfiles de la home: letra de máquina, gris en reposo, flecha ámbar al pasar el ratón, ámbar en la activa. Van un punto más pequeñas que esos perfiles: 15 px, frente a 16 px en la home.

Estado: hecho en español y en inglés.

### 7. Frases de entrada

Acordado para Preparar la protección, y ya está en la página:

- ES: *Primero preparas la protección. Después, con los límites activos, ves qué pasa mientras operas.*
- EN: *First you prepare protection. Then, with the limits on, you see what happens while you trade.*

Frase provisional de Ya estás protegido, sujeta a revisión, **no aplicada**:

- ES: *Con la protección ya puesta, ves qué pasa si retocas o ajustas.*
- EN: *With protection already on, you see what happens if you retouch or adjust.*

En la página sigue el texto de espera: *Límites activos. Qué pasa si operas o retocas.* / *Limits on. What happens if you trade or adjust.*

### 8. Clic de intradía desde la home

Acordado: el clic de *intradía* / *intraday* en la home lleva a `/como-funciona#intradia` (inglés `/en/como-funciona#intradia`), con la misma transición de llegada que *¿Cómo sabemos qué pasó en tu operativa?*

Esa transición es el fundido corto al llegar con ancla: la página entra y se aclara en unos 200 ms. No es un scroll lento por la home.

Estado: el destino `#intradia` está puesto. La llegada con ancla usa el mismo fundido de la web. El aterrizaje queda al inicio del bloque intradía.

## 🔹 Qué no cierra este documento

- No implementa el carril, ni el rectángulo único, ni la cuarta miniatura.
- No cambia la frase provisional de Ya estás protegido.
- No fija el orden del carril mientras el punto 4 mezcle el clip de fin de semana y el de lunes.
- No dice cuántas miniaturas se ven en el teléfono.
- No hay commit.
