---
idx: 36
title: "De Santa Tecla a la Luna en ocho historias de 2026"
date: 2026-12-18
lang: es
translationOf: "the-world-online-in-2026"
tags: ["tecnología", "ia", "educación", "seguridad", "El Salvador"]
excerpt: "Un cuaderno de sexto grado en Santa Tecla, un videojuego salvadoreño sobre Marte y una tarde de Python en una pizzería del Salvador del Mundo."
featuredImage: "../../../assets/images/2026-in-review.webp"
draft: false
unlisted: true
featured: false
---

En el cuaderno de un niño de sexto grado, a la par de un 5/6, todavía se alcanza a leer un 2/5 medio tachado. Le habían pedido que sumara un medio y un tercio.

Es fácil imaginar de dónde salió el 2/5. Sumó los dos números de arriba y después los dos de abajo. Lo que ya cuesta un poco más es adivinar qué lo hizo cambiar de opinión.

Digamos que estaba haciendo la tarea con un tutor de IA. A lo mejor le pidió que le resolviera la suma y copió el resultado. O quizá bastó con que el tutor le preguntara cómo era posible que, si tenía media pizza y le acababan de dar otro pedazo, ahora tuviera menos de media pizza.

En el cuaderno nos queda el mismo tachón.

## Una clase de sexto grado en Santa Tecla

Lo de la pizza es un ejemplo, pero en Santa Tecla, El Salvador, ya hay niños de sexto grado que hacen sus ejercicios de lectura y matemática con un tutor de IA.

En octubre, [el Banco Mundial contó cómo trabajan en el Centro Escolar Organización de los Estados Iberoamericanos](https://www.bancomundial.org/es/news/feature/2026/10/08/aprender-futuro-el-salvador-utiliza-inteligencia-artificial-transformar-educacion). Mientras los alumnos resuelven los ejercicios, el tutor les va dando pistas y su maestro, Luis Gustavo Escalante Santillana, puede ver en qué parte se traban. Escalante cuenta que así le resulta más fácil identificar a tiempo quién necesita ayuda.

Hay una diferencia bastante grande entre encontrar veinte veces el mismo error el viernes por la tarde, cuando te llevas los cuadernos a casa, y darte cuenta el lunes, cuando todavía tienes a los veinte niños ahí y puedes dedicarle un rato más a las fracciones.

En julio, [1198 alumnos de 171 escuelas salvadoreñas que participan en el programa de modernización educativa](https://blogs.worldbank.org/es/latinamerica/el-salvador-sistema-alineado-educacion-tecnologia-servicio-aprendizajes-pueden-acelerar-cambios) hicieron la prueba PISA for Schools. En lectura promediaron 492 puntos, bastante por encima de los 366 del promedio nacional que tomó como referencia el Banco Mundial.

Da gusto ver ese resultado, aunque todavía queda por averiguar cuánto ayudó el tutor. Los alumnos se ofrecieron como voluntarios y, para saber cuánto avanzaron, haría falta conocer cómo les iba antes a esos mismos muchachos. En sus escuelas también cambiaron los materiales de clase y la formación de los maestros.

Una manera de averiguarlo sería darles a dos grupos del mismo grado la misma clase y el mismo tiempo para practicar. Por sorteo, uno de los grupos usaría el tutor. Una semana después, todos resolverían ejercicios nuevos sin ayuda.

En una secundaria de Turquía hicieron algo parecido con casi mil estudiantes y [dos versiones de un tutor basado en GPT-4](https://www.pnas.org/doi/10.1073/pnas.2422633122). Según el estudio, publicado en 2025, a quienes usaron un chat parecido a ChatGPT les fue mejor durante la práctica que a sus compañeros que trabajaron sin IA. El día del examen, ya sin el chat, sacaron en promedio un 17 % menos.

La otra versión daba pistas que los maestros habían preparado de antemano. Con esa ayuda, la desventaja en el examen prácticamente desapareció, aunque tampoco se observó una mejora clara frente al grupo que practicó sin IA.

En Benin City, Nigeria, varias escuelas ofrecieron [un programa de inglés de seis semanas](https://documents1.worldbank.org/curated/en/099548105192529324/pdf/IDU-c09f40d8-9ff8-42dc-b315-591157499be7.pdf) en 2024. Los muchachos que consiguieron un cupo por sorteo sacaron mejores notas que sus compañeros incluso en el examen del trimestre, que incluía temas de todo el año.

Además de tener un tutor de IA, esos muchachos se quedaron doce tardes después de clases a practicar inglés con sus maestros. A la hora de repartir el mérito, también cuentan esas 18 horas de práctica.

## El correo que le llegó a Daniel Stenberg

El 5 de noviembre por la mañana, Daniel Stenberg recibió un correo automático de Anthropic. Según el asunto, la herramienta de la empresa había encontrado 45 vulnerabilidades en curl.

El equipo de curl había pedido la revisión. Lo que cuesta imaginar, con el año que llevaban, es de dónde iban a sacar tiempo para leer los 45 reportes.

En enero, [Stenberg había anunciado el fin del programa de recompensas](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/). Se les iba buena parte del día investigando vulnerabilidades que resultaban ser falsas alarmas. Para abril, [la calidad de los reportes había mejorado muchísimo](https://daniel.haxx.se/blog/2026/04/22/high-quality-chaos/), aunque Stenberg sospechaba que casi todos seguían usando IA para prepararlos.

Para entonces los reportes llegaban con casi el doble de frecuencia que en 2025. Y cada vez que alguien daba con un problema de verdad, al equipo le quedaba por delante corregirlo, revisar el parche y publicar una nueva versión.

[En julio dejaron de recibir reportes de seguridad por un mes](https://daniel.haxx.se/blog/2026/08/03/what-the-bliss-taught-us/). Al contar cómo les fue, Stenberg habla del gusto que les dio volver a revisar los pull requests que tenían pendientes, arreglar detalles del sitio web y completar la documentación. Hacía rato que no tenían tiempo para esas cosas.

Así que en noviembre Stenberg se tomó varios días para ir abriendo los 45 issues en GitHub y que al equipo no le cayeran todos de un solo. Cada reporte traía una forma de reproducir el supuesto problema y muchos venían hasta con una propuesta para corregirlo.

> [!TABLE] La primera revisión del equipo de curl, publicada el 18 de noviembre
>
> | Qué encontraron | Reportes |
> | --- | ---: |
> | Vulnerabilidades confirmadas | 5 |
> | Errores sin consecuencias para la seguridad, a juicio del equipo | 36 |
> | El código funcionaba correctamente | 3 |
> | El cambio propuesto habría introducido la vulnerabilidad | 1 |

{% embed https://daniel.haxx.se/blog/2026/11/18/curl-on-oss-scanner/ %}

De los 45 reportes, 41 señalaban problemas reales. Es un muy buen resultado para una herramienta que busca errores. Ahora, entre encontrar un error y poder decir que ese error pone en riesgo a alguien hay un trecho. De ahí que en el correo aparecieran 45 vulnerabilidades y en la lista de Stenberg quedaran cinco.

## El delantero que no tocó la pelota

En el fútbol podemos pasarnos un buen rato discutiendo si valía un gol aun cuando todos estamos de acuerdo en que el delantero estaba adelantado.

Pensemos en un remate desde fuera del área que entra pegado al poste derecho. Junto al otro poste hay un delantero en posición adelantada que ni siquiera toca la pelota. Ahora veamos la misma jugada con el delantero un par de metros más hacia el centro, justo entre el portero y la pelota.

El delantero sigue igual de adelantado. Lo que cambia, y ahí es donde entra [la regla 11](https://www.theifab.com/es/laws/latest/offside/), es que ahora hay que ver si le tapó la vista al portero al punto de impedirle jugar la pelota.

[Una de las novedades de este Mundial](https://inside.fifa.com/es/innovation/news/como-innovacion-mejorando-experiencia-copa-mundial-2026) fue que, en los casos claros, el sistema semiautomatizado podía avisarles directamente a los árbitros en la cancha. En 2022, el aviso le llegaba al VAR. Decidir si un jugador que no tocó la pelota interfirió en la jugada siguió siendo tarea de los árbitros.

También se podía seguir el Mundial desde las gráficas de tráfico de internet. Al medio tiempo del [partido entre Argelia y Austria](https://blog.cloudflare.com/2026-world-cup-internet-traffic/), el tráfico subió en Austria y bajó en Argelia. Al separar los datos por servicio, Cloudflare encontró que buena parte del tráfico adicional en Argelia venía del streaming.

Una posible explicación tiene que ver con la pantalla que cada quien tenía enfrente. Si estabas viendo el partido en la tele, el medio tiempo se prestaba para agarrar el celular y comentar la jugada con los amigos. Si lo estabas viendo en el celular, era el primer rato que tenías para soltarlo.

## Todo lo que pasó antes de reiniciar Firefox

Para quienes usan Firefox, la actualización de abril pudo pasar tan desapercibida como cualquier otra. Por dentro, la versión 150 traía [correcciones para 271 vulnerabilidades](https://blog.mozilla.org/en/firefox/ai-security-zero-day-vulnerabilities/) que Mozilla había identificado con una versión preliminar de Claude Mythos.

En mayo, los ingenieros de Mozilla contaron que al principio les había pasado algo muy parecido a lo que le pasó al equipo de curl. Le daban a leer el código al modelo y luego les tocaba pasar tanto tiempo descartando falsas alarmas que resultaba poco práctico revisar así todo el navegador.

{% embed https://hacks.mozilla.org/2026/05/behind-the-scenes-hardening-firefox/ %}

Por suerte ya tenían dónde correr pruebas automáticas. Aprovecharon esa infraestructura para que el agente pudiera escribir una prueba y ejecutarla. Así, quien recibía el reporte podía correr la misma prueba, ver cómo fallaba Firefox y, más adelante, comprobar si el cambio que acababa de hacer resolvía el problema.

Todavía quedaba por averiguar cuántas de esas pruebas tropezaban con el mismo error, si alguien ya lo estaba corrigiendo y qué tan urgente era publicar la corrección. Más de cien personas aportaron código. Otras se encargaron de revisar los reportes, probar los cambios y coordinar las versiones.

## Tres astronautas compartiendo una página de OneNote

Por esos mismos días, tres astronautas tuvieron que ponerse de acuerdo para no contar dos veces lo que habían visto por la ventana.

En los diez días que duró la misión Artemis II, [la nave Orion intercambió 484 GB con la Tierra por láser](https://www.nasa.gov/missions/artemis/artemis-2/nasa-laser-terminal-enhances-views-during-artemis-ii-mission/). Pero el 6 de abril, al pasar por la cara oculta de la Luna, [la tripulación perdió contacto con la Tierra durante unos 40 minutos](https://www.nasa.gov/blogs/missions/2026/04/06/artemis-ii-flight-day-6-crew-wraps-historic-lunar-flyby/), tal como estaba previsto. Fue en ese rato cuando alcanzaron a ver unos destellos muy tenues en la superficie lunar.

Entre las imágenes que [publicó la NASA](https://ciencia.nasa.gov/feature/informe-preliminar-ciencia-lunar-artemis-ii/) hay una captura de pantalla de una tableta. Sobre una imagen de la Luna en OneNote, Reid Wiseman marcó en azul los destellos que había visto, Victor Glover hizo lo mismo en verde y Jeremy Hansen en rojo. Donde dos marcas parecen corresponder al mismo impacto, alguien se tomó la molestia de encerrarlas en un círculo.

El equipo científico descartó que fueran reflejos de la nave o efectos de los rayos cósmicos y confirmó cinco destellos de impacto. Los habían visto desde unos 74 000 kilómetros de distancia.

## Un viaje a Marte desde San Salvador

A Valeria Monserrat Alvayero Guardado y Chrístian Noé Chámul García se les ocurrió hacer un videojuego sobre otra misión de la NASA. Para cuando se sentaron a programar, hacía ocho años que se había perdido el contacto con el protagonista del juego.

En 2004, la NASA puso en Marte un vehículo que debía durar unos 90 días. Se llamaba Opportunity, funcionaba con energía solar y [anduvo por ahí casi quince años](https://ciencia.nasa.gov/sistema-solar/en-20-anos-rovers-de-la-nasa-transformaron-la-ciencia-marciana/), hasta que en 2018 una tormenta de polvo cubrió el planeta.

Valeria y Chrístian tenían un fin de semana para contar esos quince años. El 14 y 15 de noviembre participaron en el [NASA Space Apps Challenge de San Salvador](https://www.spaceappschallenge.org/2026/local-events/san-salvador/) y convirtieron algunos de los obstáculos que encontró Opportunity en Marte en parte del recorrido que le toca hacer al jugador.

El domingo 15 publicaron *Opportunity: The Last Journey*. Hicieron el prototipo en Godot y se puede jugar desde el navegador.

{% embed https://cchamul.itch.io/opportunity-the-last-journey %}

[Valeria contó que era la primera vez que participaban](https://es.linkedin.com/posts/valeria-monserrat-alvayero-guardado_nasaspaceapps-nasa-spaceappschallenge-activity-7530628973580664832-yBY9). Según su relato, de una conversación entre los dos salió el juego que les dio el primer lugar en El Salvador y una nominación para la ronda internacional.

## A los programadores también les tocó hacer examen

A principios de año, [Anthropic publicó los resultados de un experimento con 52 programadores](https://www.anthropic.com/research/AI-assistance-coding-skills). La mayoría estaba empezando su carrera. Todos usaban Python con frecuencia, pero ninguno había trabajado con Trio, la biblioteca de programación asíncrona que iban a usar ese día.

Tenían que agregarle dos funciones a un programa. Un grupo podía pedirle ayuda a la IA y el otro tenía que arreglárselas sin ella. En promedio, los que tenían asistente terminaron un par de minutos antes, una diferencia que no fue estadísticamente significativa.

Después les quitaron el asistente y les hicieron un examen sobre el código con el que acababan de trabajar. Quienes habían practicado con IA acertaron, en promedio, el 50 % de las preguntas. Sus compañeros acertaron el 67 %. Donde más se notó la diferencia fue a la hora de encontrar y explicar errores.

El estudio fue pequeño y los programadores apenas estaban conociendo la biblioteca. Habría sido interesante volver a reunirlos una semana después y pedirles que hicieran un cambio en su propio código. A veces basta con que pase un fin de semana para que cueste un poquito entender lo que uno mismo escribió el viernes.

## Un sábado por la tarde en el Salvador del Mundo

El sábado 7 de noviembre, en una pizzería del Salvador del Mundo, también se habló de cómo hacer varias cosas a la vez en Python. Carlos Mario Ayala Amaya dio una charla sobre concurrencia y paralelismo en Python 3.15, la última de cuatro que hubo esa tarde.

Después de un tiempo sin reunirse, [Python El Salvador abrió la convocatoria para veinte personas](https://python.org.sv/eventos/reactivacion-2026/). En el programa habían dejado cinco minutos entre la bienvenida con pizza y la charla de Héctor Zelaya sobre cómo hacer un servidor TURN con Python y eBPF. Antes del café también hubo tiempo para una introducción a FastAPI con Emilio Serrano y otra a AWS Lambda con Victor Ascencio.

[Al día siguiente, Josué Gómez Baquedano contó cómo se vivió el encuentro desde el lado de los organizadores](https://es.linkedin.com/posts/josue-gomez_python-pythonelsalvador-comunidadtech-activity-7525260347985985537-BIOJ). Esta vez le tocó conseguir apoyo, armar el programa y presentar a los ponentes. Junto con Victor y Kriscia Alfaro se encargó de buena parte del trabajo que uno rara vez ve cuando llega a sentarse a escuchar una charla.

Un mes después, el 5 de diciembre, [también volvió el DevFest a San Salvador](https://gdg.community.dev/events/details/google-gdg-san-salvador-presents-devfest-2026-desarrollo-y-creacion-en-la-era-de-los-agentes/). En uno de los talleres, [Ricardo Chavarria y los asistentes](https://es.linkedin.com/posts/ricardochl21_devfestsv-devfest2026-googledeveloperexperts-activity-7536909319464734720-g_Iw) armaron paso a paso un equipo de agentes de IA para planificar maratones.

Uno puede pasar toda la semana trabajando con Python y no tener a nadie cerca a quien enseñarle el error que lleva dos días tratando de resolver. Qué bueno que en San Salvador vuelva a haber un lugar donde sentarse a verlo con alguien más, aunque sea un sábado entre la pizza y el café.

Josué dejó abierta la invitación de [Python El Salvador](https://python.org.sv/) tanto para quien se anime a dar su primera charla como para quien solo quiera llegar a aprender.
