# Pendientes móvil — web tevsys

**Fecha:** 18 dic 2026  
**Repo:** `tevsys-landiing`  
**Estado:** abierto. No tocar código hasta revisar cada punto en una prueba real y dar OK.

Este documento recoge lo que queda por mirar en ventanas estrechas y en móvil. La prueba en un teléfono real se cortó. La sección final queda abierta para completar lo que se vea.

---

## 1. Hero — frases recortadas en ventana estrecha

**Qué pasa:** las cuatro frases del hero se recortan por los lados cuando la columna se centra y la ventana es estrecha. El recuadro del hero tiene `overflow: hidden`, así que el texto que se sale no se lee.

**Dónde se vio:** captura de escritorio en ventana estrecha, 18 dic 2026. Se leía solo el final o el principio de las frases, por ejemplo «us reglas», «Automat…» y «on MT5».

**Frases afectadas:**

- Gobernamos tu cuenta bajo tus reglas
- Automatizamos la disciplina en tiempo real
- Todo lo que pasa, contrastable con MT5
- Protección activa en toda la cuenta

**Qué comprobar:**

- Anchos por debajo del escritorio amplio, sobre todo cuando la columna del hero se centra.
- Si el corte ocurre solo mientras las frases entran desde los lados, o también cuando ya han aterrizado.
- Que las cuatro frases se lean enteras, sin tapar el chevron.

**Criterio de cierre:** en ventana estrecha, las cuatro frases se leen completas al aterrizar. El escritorio amplio no cambia.

**Estado:** pendiente.

---

## 2. Diagrama de atribución — apilado en móvil

**Qué pasa:** por debajo de 768 px el diagrama deja de ir en horizontal. El título, las dos preguntas y el cierre se apilan. Las flechas del árbol se ocultan y el cierre lleva `=`.

**Qué revisar en pantalla:**

- Que el apilado se lea en orden: título, pregunta de TEVSYS, pregunta de MT5, cierre.
- Que «¿Cuánta ejecución en MT5?» no quede cortada ni pegada al borde de la caja.
- Que el centrado de esa frase, hecho para el diagrama horizontal, no descoloque el apilado móvil.
- Que la caja no se salga del ancho de la pantalla.

**Criterio de cierre:** en un móvil real, el bloque se lee entero, sin scroll horizontal y sin frases cortadas.

**Estado:** pendiente de revisión visual. En la vista previa estrecha el apilado no se salía de la caja; falta la prueba en teléfono.

---

## 3. Scroll — las cuatro frases y los puntos grises

**Qué revisar:** al bajar y subir la home en móvil, el bloque de las cuatro frases con los puntos grises.

**Qué mirar:**

- Si el scroll corta el movimiento o deja frases a medias.
- Si los puntos grises pequeños siguen junto a cada frase y no se separan ni desaparecen.
- Si, al volver arriba, el bloque se ve igual que al cargar.
- Si el scroll no provoca un salto brusco entre el hero y el texto de debajo.

**Criterio de cierre:** se puede bajar y volver sin perder frases, sin puntos huérfanos y sin un salto raro.

**Estado:** pendiente.

---

## 4. Prueba real en móvil — lo que falta anotar

La prueba se cortó al empezar a decir «realmente». Completar aquí lo que se vea en el teléfono, con captura si ayuda.

- Dispositivo y ancho aproximado:
- Navegador:
- Página (home u otra):
- Qué se ve mal:
- Qué se ve bien:
- ¿Se repite al girar el teléfono o al recargar?:

### Observaciones

- 

### Siguiente paso

Cuando esta lista esté completa, decidir un solo punto, aplicarlo y volver a mirarlo en el mismo teléfono antes de pasar al siguiente.
