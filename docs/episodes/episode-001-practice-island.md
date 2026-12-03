# Episodio 001 — La primera prueba

**Tipo:** video de presentación de combate, no episodio de lore  
**Escenario:** isla de práctica de Isle Survivors  
**Duración objetivo:** 30–35 segundos  
**Formato principal:** vertical 9:16  
**Personajes:** protagonista con espada + esqueleto arquero

## Idea

La isla de práctica parece tranquila. El protagonista recorre el terreno con su espada, hasta que un esqueleto arquero aparece y dispara. El jugador esquiva con un desplazamiento rápido y responde con un corte. El video presenta el combate y los dos modelos reales sin inventar todavía una historia de origen.

## Guion de voz

> En la isla de práctica, todo parece sencillo.  
> Caminás, preparás tu espada y aprendés a sobrevivir.  
> Pero no estás solo.  
> Un arquero esqueleto acaba de encontrarte.  
> Una flecha. Un movimiento. Un contraataque.  
> En Isle Survivors, hasta el entrenamiento puede convertirse en una batalla.

Cierre en pantalla: **ISLE SURVIVORS — CREATÉ. SOBREVIVÍ. CONVERTITE EN LEYENDA.**

## Plan de planos

| Tiempo | Acción | Modelo / animación |
|---|---|---|
| 0–4 s | Plano general de la isla de práctica; cámara avanza hacia el personaje | Escenario 3D de práctica |
| 4–8 s | El protagonista entra caminando, espada visible | Base Character — `walk` |
| 8–12 s | El esqueleto aparece a media distancia y toma posición | Skeleton Archer — `idle` |
| 12–16 s | Primer plano del arco y disparo de la flecha | Skeleton Archer — `disparo` |
| 16–21 s | El protagonista se desplaza rápido para evitar el proyectil | Base Character — `sprintArmed` |
| 21–27 s | El protagonista acorta distancia y ejecuta un corte | Base Character — `slash` |
| 27–32 s | Plano de tensión con ambos personajes; corte al título del juego | Ambos — `idle` |
| 32–35 s | Logo y llamada a jugar | Gráfica final |

## Dirección visual y técnica

- Mantener el diseño, materiales, proporciones y armamento de los dos GLB originales.
- Usar cámara cinematográfica en Three.js: plano general, seguimiento lateral, detalle de la flecha y plano de combate.
- Construir una ambientación de isla de práctica reconocible. Hasta contar con el escenario 3D original, usar una reconstrucción temporal con terreno, vegetación, rocas y elementos de entrenamiento.
- Añadir flecha/proyectil, impacto en suelo, polvo y sonido de cuerda, vuelo y espada.
- No inventar una animación de muerte o de impacto del esqueleto: el catálogo actual no confirma que exista. Resolver el final con encuadre, corte y reacción de cámara.
- No mostrar textos en la zona inferior donde irán los subtítulos.
- No revelar nombres, facciones, profecías ni sucesos de lore en este primer video.

## Checklist antes del render

- [ ] Confirmar visualmente orientación, escala y posición de ambos modelos.
- [ ] Comprobar que las animaciones de los dos GLB se reproducen correctamente con `THREE.AnimationMixer`.
- [ ] Ajustar el punto de empuñadura/arma del protagonista.
- [ ] Verificar que el arco y la flecha del esqueleto se vean al disparar.
- [ ] Sincronizar el proyectil con el clip `disparo`.
- [ ] Verificar la trayectoria de cámara y exportar una prueba antes del render final.

## Separación del lore

Este video funciona como primer contacto con el combate. La mini serie narrativa y los episodios de lore se producirán después, con continuidad entre capítulos y sin contradecir el mundo oficial del juego.
