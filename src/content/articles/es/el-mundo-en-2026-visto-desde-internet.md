---
idx: 36
title: "De Santa Tecla a la Luna en seis historias de 2026"
date: 2026-12-18
lang: es
translationOf: "the-world-online-in-2026"
tags: ["tecnología", "ia", "educación", "seguridad", "El Salvador"]
excerpt: "En Santa Tecla ya hay alumnos que resuelven ejercicios con un tutor de IA. ¿Qué pasa cuando llega el examen y les toca trabajar solos? Este año también les tocó hacer la prueba a los programadores."
featuredImage: "../../../assets/images/2026-in-review.webp"
draft: false
unlisted: true
featured: false
---

Un alumno de sexto grado escribe en su cuaderno que 1/2 + 1/3 = 2/5. Un rato después tacha el 2/5 y escribe 5/6.

Es bastante fácil adivinar cómo llegó a la respuesta equivocada. Sumó los dos números de arriba y los dos de abajo.

¿Y a la correcta?

Supongamos que usó un tutor de IA. El tutor pudo haberle dado el resultado. O pudo haberle hecho una pregunta que ni siquiera requiere saber sumar fracciones.

*Si tenías media pizza y te dieron otro pedazo, ¿cómo terminaste con menos de media pizza?*

En el cuaderno, las dos conversaciones dejan exactamente el mismo tachón.

## Una clase de sexto grado en Santa Tecla

El ejercicio es inventado. En Santa Tecla, El Salvador, los alumnos de sexto grado del Centro Escolar Organización de los Estados Iberoamericanos ya cuentan con un tutor de IA que les da pistas mientras resuelven ejercicios de lectura y matemática.

Su maestro, Luis Gustavo Escalante Santillana, puede ver en qué parte se traban mientras todavía están trabajando. En octubre [le contó al Banco Mundial](https://www.bancomundial.org/es/news/feature/2026/10/08/aprender-futuro-el-salvador-utiliza-inteligencia-artificial-transformar-educacion) que así se da cuenta antes de qué necesita reforzar con cada alumno.

¿Cuánto cambia lo que aprende un alumno según el tipo de ayuda que recibe?

En [un estudio publicado en 2025](https://www.pnas.org/doi/10.1073/pnas.2422633122), casi mil estudiantes de una secundaria de Turquía participaron en un experimento con dos versiones de un tutor basado en GPT-4. Al grupo que usó un chat parecido a ChatGPT le fue mejor en la práctica que a sus compañeros que trabajaron sin IA. En el examen, ya sin ayuda, **sacó un 17 % menos que esos mismos compañeros**. Con la versión que daba pistas preparadas por los docentes, esa desventaja prácticamente desapareció, aunque tampoco se observó una ventaja clara.

En Benin City, Nigeria, en 2024 se sortearon entre los alumnos interesados los cupos para [un programa de inglés de seis semanas](https://documents1.worldbank.org/curated/en/099548105192529324/pdf/IDU-c09f40d8-9ff8-42dc-b315-591157499be7.pdf). Quienes consiguieron cupo tuvieron doce sesiones de 90 minutos después de clases, con docentes y un tutor de IA. Les fue mejor incluso en el examen de inglés del trimestre, que abarcaba temas de todo el año. El experimento midió el efecto del programa completo. Esas 18 horas adicionales de clase también cuentan.

¿Y en El Salvador? En julio de 2026, [1198 voluntarios de 171 escuelas del programa de modernización educativa](https://blogs.worldbank.org/es/latinamerica/el-salvador-sistema-alineado-educacion-tecnologia-servicio-aprendizajes-pueden-acelerar-cambios) hicieron la prueba PISA for Schools. En lectura promediaron 492 puntos. El Banco Mundial usó como referencia el promedio nacional de 366.

Sería buenísimo poder decir que esos alumnos mejoraron 126 puntos. Para empezar, ¿cuánto sacaban antes? Estamos comparando a un grupo de voluntarios con el promedio de todo el país. Y aun si supiéramos cuánto mejoraron, también cambiaron los materiales de clase y la formación de los maestros. Queda por averiguar cuánto aportó el tutor.

Valdría la pena hacer una prueba con alumnos del mismo grado. Todos reciben la misma clase y tienen el mismo tiempo para practicar. Por sorteo, la mitad usa el tutor. A la semana siguiente, todos resuelven problemas nuevos sin ayuda. ¿Qué errores se repiten en cada grupo? Con esa información el maestro ya puede preparar la clase del lunes.

## Las 45 vulnerabilidades de curl

El 5 de noviembre, Daniel Stenberg recibió un correo automático de Anthropic. En el asunto le avisaban que habían encontrado **45 vulnerabilidades en curl**.

Esta vez el equipo de curl había pedido la revisión. Para entender por qué importa ese detalle, hay que volver a enero.

Ese mes, [Stenberg anunció el fin del programa de recompensas](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/). El equipo perdía demasiado tiempo investigando vulnerabilidades inexistentes. Para abril, [los reportes basura casi habían desaparecido](https://daniel.haxx.se/blog/2026/04/22/high-quality-chaos/), aunque Stenberg sospechaba que casi todos seguían usando IA.

Los reportes llegaban con casi el doble de frecuencia que en 2025. Y si el error era real, después de comprobarlo todavía faltaba corregirlo, revisar el parche y publicar una versión nueva. En julio, [el equipo dejó de recibir reportes de seguridad por un mes](https://daniel.haxx.se/blog/2026/08/03/what-the-bliss-taught-us/) para poder atender el resto del proyecto.

El correo de noviembre venía con instrucciones para reproducir los problemas y, en muchos casos, hasta con el parche. Stenberg repartió el trabajo de abrir los 45 issues en GitHub a lo largo de varios días para que al equipo no le cayeran todos de un solo.

El 18 de noviembre publicó el resultado de la revisión inicial.

> [!TABLE] ¿Qué encontró el equipo de curl?
>
> | Resultado | Reportes |
> | --- | ---: |
> | Vulnerabilidades confirmadas | 5 |
> | Errores sin impacto de seguridad según el equipo | 36 |
> | El código funcionaba correctamente | 3 |
> | El cambio propuesto habría introducido la vulnerabilidad | 1 |

{% embed https://daniel.haxx.se/blog/2026/11/18/curl-on-oss-scanner/ %}

¿Acertó la herramienta en 5 de 45 o en 41 de 45? Depende de si le encargaste buscar vulnerabilidades o encontrar errores. A quien le toca decidir si hay que sacar una actualización de emergencia le importa bastante la diferencia.

## ¿Estaba adelantado? Sí. ¿Era gol? Depende.

Un error en el código puede ser perfectamente real y aun así no ser una vulnerabilidad. En el fútbol hasta hay una regla muy parecida. [La regla 11](https://www.theifab.com/es/laws/latest/offside/) permite que un jugador esté en posición de fuera de juego sin cometer una infracción.

Para el Mundial de 2022, el sistema semiautomatizado de detección del fuera de juego enviaba la información al VAR. [En 2026, la FIFA cambió a quién le llegaba el aviso](https://inside.fifa.com/es/innovation/news/como-innovacion-mejorando-experiencia-copa-mundial-2026). En las jugadas claras, los árbitros en la cancha podían recibirlo directamente.

Ahora imagina un remate desde fuera del área. Hay un delantero adelantado junto al poste izquierdo. El balón entra por el derecho y el delantero ni lo toca. Cambia una sola cosa. Pon al delantero justo delante del portero, tapándole la vista al momento del remate.

En las dos jugadas el sistema puede ubicar al delantero con la misma precisión. En la segunda hace falta determinar si le impidió al portero jugar el balón al obstruirle claramente la visión. La FIFA dejó esa decisión en manos del equipo arbitral.

Algo parecido pasa con los datos de quienes vieron el Mundial desde casa. ¿Una caída en el tráfico de internet al medio tiempo significa que la gente dejó de prestarle atención al partido? [En el encuentro entre Argelia y Austria](https://blog.cloudflare.com/2026-world-cup-internet-traffic/), el tráfico subió en Austria y bajó en Argelia. Buena parte del tráfico adicional en Argelia venía de los servicios de streaming. Si estás viendo el partido en la tele, al medio tiempo tal vez agarras el celular. Si lo estás viendo en el celular, por fin lo sueltas.

## Cómo llegaron 271 correcciones a Firefox

En abril, [Mozilla publicó Firefox 150 con correcciones para 271 vulnerabilidades](https://blog.mozilla.org/en/firefox/ai-security-zero-day-vulnerabilities/) que había identificado con una versión preliminar de Claude Mythos. ¿Cómo se revisa semejante cantidad de reportes sin pasar el resto del año contestando correos?

En mayo, los ingenieros de Mozilla explicaron qué cambiaron. En sus primeros intentos, el modelo leía código y señalaba posibles problemas. Había tantas falsas alarmas que no valía la pena extender la revisión a todo el navegador.

{% embed https://hacks.mozilla.org/2026/05/behind-the-scenes-hardening-firefox/ %}

Mozilla ya tenía infraestructura para ejecutar pruebas automáticas. La aprovechó para que el agente pudiera escribir y ejecutar una prueba que demostrara el fallo. Si cinco pruebas provocaban el mismo error, todavía había que darse cuenta de que se trataba de un solo problema, averiguar si ya estaba reportado y decidir qué tan grave era.

Más de cien personas contribuyeron con código. Otras se encargaron de clasificar los hallazgos, probar las correcciones y coordinar las versiones. De todo ese trabajo, al usuario tal vez solo le tocó reiniciar el navegador.

## Tres astronautas y una libreta de OneNote

En abril, [la nave Orion intercambió 484 GB con la Tierra por láser](https://www.nasa.gov/missions/artemis/artemis-2/nasa-laser-terminal-enhances-views-during-artemis-ii-mission/). En varias ocasiones el enlace alcanzó los 260 Mbps. Durante el vuelo de Artemis II por la cara oculta de la Luna, [la tripulación pasó unos 40 minutos sin comunicación](https://www.nasa.gov/blogs/missions/2026/04/06/artemis-ii-flight-day-6-crew-wraps-historic-lunar-flyby/).

Fue en ese rato cuando los astronautas vieron unos destellos muy tenues en la superficie lunar. ¿Cómo se ponen de acuerdo tres personas para saber si vieron el mismo destello?

Vale la pena detenerse en [la captura de pantalla que publicó la NASA](https://ciencia.nasa.gov/feature/informe-preliminar-ciencia-lunar-artemis-ii/). Sobre una imagen de la Luna en OneNote, cada astronauta marcó dónde había visto los destellos. Reid Wiseman usó azul, Victor Glover verde y Jeremy Hansen rojo. Alguien encerró en un círculo las marcas que probablemente correspondían al mismo impacto.

Tras descartar reflejos de la nave y rayos cósmicos, el equipo científico confirmó cinco destellos de impacto. A unos 74 000 kilómetros de la Luna también hace falta eliminar duplicados.

## El examen que les tocó a los programadores

En enero, [Anthropic publicó un experimento con 52 desarrolladores](https://www.anthropic.com/research/AI-assistance-coding-skills). La mayoría tenía poca experiencia profesional. Todos usaban Python, pero ninguno conocía Trio, la biblioteca de programación asíncrona que les tocó usar para implementar dos funciones.

El grupo que pudo usar IA terminó, en promedio, dos minutos antes. La diferencia de tiempo no fue estadísticamente significativa. En el examen que hicieron enseguida, ya sin asistente, ese grupo promedió un 50 % de aciertos. El que programó sin IA promedió un 67 %. **La mayor diferencia estuvo en las preguntas que pedían encontrar y explicar errores.**

Es un experimento pequeño con una biblioteca nueva. Pero resulta que una de las tareas que más les costó a esos programadores es justo la que el equipo de curl tuvo que hacer 45 veces en noviembre.

Volvamos al cuaderno de sexto grado. Al día siguiente, sin el tutor, al mismo alumno le toca sumar media taza de leche y un cuarto de taza. Escribe 2/6.

¿Lo tachará por su cuenta?
