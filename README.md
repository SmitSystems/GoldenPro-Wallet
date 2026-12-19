# Préstamos y Cobros

Aplicación web para controlar una cartera de préstamos: clientes, intereses, cuotas, pagos, capital disponible y recordatorios. Funciona sin servidor: todo se guarda en el navegador del dispositivo.

## Funciones

- Clientes con notas y observaciones, búsqueda y edición. Al guardar un cliente nuevo la app ofrece crear su préstamo, y cada cliente tiene el atajo «Crear préstamo».
- Cada préstamo es independiente: se elige el cliente de forma explícita (sin cliente preseleccionado por defecto), lleva su propio código (P-001, P-002…), sus cuotas y sus pagos, y se confirma antes de crearlo.
- Verificación de datos (v3.35): en Reportes hay un resumen único (préstamos activos, finalizados, en mora, total prestado histórico, capital en la calle, saldo, vencido) con una «huella de datos». Si migras el mismo archivo a dos apps con esta versión, la huella debe ser igual: si lo es, los datos son idénticos. Al importar, la app compara el resumen que trae el archivo con lo que calcula y avisa si algo cambió; al exportar, el respaldo ya incluye ese resumen. Fusionar ya no une clientes distintos que solo comparten el nombre.
- Préstamos con interés simple o sobre saldo, mora, observaciones y filtros por estado.
- Cuotas en verde cuando se pagan, estado "Abonó" en pagos parciales y "Finalizado" al saldar la deuda.
- Capital: aportes, retiros, dinero disponible para prestar, capital en la calle y ganancias.
- Aviso un día antes del cobro (notificación del navegador) y botón de WhatsApp para avisar al cliente, con mensaje opcional por préstamo.
- Avisos con Firebase (gratis): FCM + Firestore + GitHub Actions como reloj; 30 días programados; sigue `GUIA-FIREBASE.md`.
- Avisos gratis en todos tus dispositivos (Ajustes > «Avisos en todos tus dispositivos»): con la app gratuita ntfy llegan al celular, tablet y computador aunque la app esté cerrada. Se crea un código privado, se programan los avisos de los próximos 3 días en ntfy.sh y se renuevan cada vez que se abre la app o cambian los datos. Por defecto no incluyen nombres ni valores; hora configurable, aviso de prueba y cambio de código.
- Al crear un préstamo aparece su aprobación: valor aprobado, número de cuotas y todas las fechas de pago, como imagen para compartir (también desde «Ver aprobación» en el préstamo).
- Pago en un toque: la próxima cuota aparece ya lista con su valor y el botón «Pagar»; también «Pagar todo el saldo». El pago manual o abono queda en «Otro valor o abono».
- «Pagar solo intereses»: si el cliente no puede pagar la cuota completa, abona solo el interés de la cuota (valor editable). No baja capital ni saldo, cuenta como ganancia, aplaza un período esa cuota y las siguientes (no queda en mora) y genera su recibo. Se deshace eliminando ese pago.
- Recibo de pago como imagen para compartir (cuotas pagadas y pendientes, saldo y próximo pago), con opción de deshacer el pago recién hecho y de imprimir el recibo clásico.
- Colores de estado: cuota pagada en verde, cuota atrasada en rojo con alerta en el Panel.
- Varios préstamos por cliente, cada uno independiente (código P-001, P-002…): el formulario avisa si el cliente ya tiene otros y se salta de uno a otro desde el cliente o desde el préstamo.
- Recibo por WhatsApp (imagen y texto) con el estado de todos los préstamos del cliente; al terminar de pagar uno avisa que quedó finalizado y cuáles siguen vigentes.
- Botón de llamada (y WhatsApp) junto a cada cliente, préstamo y aviso.
- Botones con volumen, relieve y destello de color sutil en los bordes; en Ajustes > Apariencia se elige entre 8 estilos (Ópalo, Aurora, Oro champán, Zafiro, Cuarzo rosa, Ámbar, Plata, Sin color) y la intensidad (sutil, media, apagado). 6 gamas de color principal (verde, azul, violeta, rosa, naranja y dorado).
- Perfil con nombre y foto con encuadre circular; aparece en el menú y en los recibos.
- Botón de sol/luna en la cabecera para cambiar entre tema claro y oscuro.
- Diseño tipo dashboard: menú lateral con iconos en el computador y barra inferior en el celular. Tema claro con fondo blanco y tema oscuro casi negro.
- Recibos imprimibles, reportes, exportar e importar respaldo (.json): al importar se elige «Fusionar» (agrega lo que falta) o «Reemplazar todo».
- Cada cuota del cronograma tiene su botón «Pagar» (si hay cuotas anteriores pendientes, se pagan también).
- Reportes > «Estado de clientes»: filtros Al día, Por finalizar, Finalizados y En mora; «Recibo» envía por WhatsApp el estado de cuenta (o paz y salvo) como imagen o texto, las veces que quieras; «Nuevo crédito» abre el formulario con el cliente elegido. «🎁 Ofrecer crédito» abre un mensaje cordial editable (con valor disponible opcional) para enviar por WhatsApp como texto o imagen; la app anota la fecha y las veces que se envió. El Panel avisa de los clientes por terminar (faltan N cuotas, ajustable en Reportes) o finalizados en los últimos 30 días para ofrecerles un nuevo crédito.
- Copias internas: una automática al día (las últimas 5) más una antes de importar, restaurar, borrar o actualizar; se restauran desde Ajustes o Reportes.
- Huella / Face ID con «Mantener la huella siempre activa» y «Reasignar huella» (Ajustes). Requiere abrir la app desde https.
- Aviso de actualización con la casilla «Notificaciones pendientes por aplicar» y botones Aceptar / Soporte.
- Interruptor remoto `estado.json` (ver abajo).
- Contraseña con código de recuperación de 4 a 6 dígitos.
- Temas claro, oscuro o automático, con varios colores y fondos.

## Cómo usarla

1. Abre `index.html` en el navegador, o publícala con GitHub Pages: Settings > Pages > Deploy from a branch > `main` / `root`.
2. Desde el móvil puedes instalarla con "Agregar a pantalla de inicio".

## Estructura

**Todos los archivos van sueltos en la raíz del repositorio, sin carpetas.** Es importante que `index.html`, `manifest.webmanifest`, `sw.js`, `favicon.ico` y todos los `icon-*.png` estén juntos; si falta alguno, el navegador no deja instalar la app.

```
index.html              La app completa (HTML, CSS y JS)
manifest.webmanifest    Datos para instalarla como app
sw.js                   Funcionamiento sin conexión y actualizaciones con aviso
favicon.ico             Icono de la pestaña
estado.json             Interruptor remoto (activa: true / false)
icon-*.png              Icono «Esmeralda neón» (32 a 2048 px, PNG transparente), maskable, monocromo y apple-touch
screenshot-*.png        Capturas para el diálogo de instalación
firebase-config.js      Claves públicas de Firebase (se llenan una vez)
enviar-avisos.mjs       Script que envía los avisos (lo ejecuta GitHub Actions)
.github/workflows/avisos.yml  Reloj gratis cada 15 minutos (carpeta oculta)
firestore.rules         Reglas de Firestore (se pegan en la consola)
avisos.yml.txt          Copia en texto del reloj, para pegarla en .github/workflows/avisos.yml
GUIA-FIREBASE.md        Guía paso a paso
```

## Actualizaciones futuras

- Los datos se guardan con una versión de esquema (`VER`) y una función `migrate()` que completa lo que falte. Para agregar campos nuevos, añade una migración en `MIG` y sube `VER`; los datos de los usuarios no se pierden.
- La clave de almacenamiento (`prestamos_v1`) no cambia entre versiones.
- Al publicar una versión nueva, cambia el valor de `V` en `sw.js` (y `APPV` en `index.html`). Cuando el cliente abre la app con internet, la versión nueva se descarga sola y aparece el aviso «Hay una mejora lista»; se aplica al tocar «Actualizar». Hasta entonces sigue funcionando la versión anterior. También hay un botón «Buscar actualización» en Ajustes.
- Las novedades de cada versión se escriben en `NEWS` (index.html) y se muestran una sola vez.
- Haz siempre un respaldo desde Reportes antes de reemplazar archivos.

## Historial

- 3.6: corrige que los préstamos nuevos quedaran asignados al primer cliente de la lista (el selector del formulario lo preseleccionaba). Se añade código por préstamo y migración de datos (`VER` 4); los datos existentes se conservan.

- 3.7: aprobación del préstamo con cuotas y fechas de pago; pago en un toque; recibos y aprobación como imagen para compartir; actualizaciones con aviso de aceptación; la fecha de «hoy» ahora usa la hora local (antes usaba UTC); plural correcto de la frecuencia («mensuales»). No cambia el esquema de datos (`VER` 4): los datos existentes se conservan.

- 3.8: se reponen las mejoras que se perdieron con la actualización: botón «Pagar» por cuota (con columna Mora), copias internas y restauración, importar con fusión, huella / Face ID, interruptor remoto `estado.json` y casilla «Notificaciones pendientes por aplicar» con Aceptar / Soporte. No cambia el esquema de datos (`VER` 4).

- 3.14: Reportes > «Estado de clientes» (Al día / Por finalizar / Finalizados / En mora), recibo de estado de cuenta y paz y salvo por WhatsApp, atajo «Nuevo crédito», aviso en el Panel de clientes para ofrecer nuevo crédito y tarjeta «Clientes al día». Los estados se calculan con los datos existentes; solo se guarda el ajuste `cfg.finN` (cuotas para «por finalizar»). No cambia el esquema de datos (`VER` 4).

- 3.15: botón «🎁 Ofrecer crédito» en Panel y Reportes para clientes finalizados, por finalizar o al día: mensaje cordial editable, valor disponible opcional (sugiere el último préstamo), imagen «Crédito disponible» para compartir y registro de la última oferta enviada (`oferta`, `nOf` en el cliente, campos opcionales). No cambia el esquema de datos (`VER` 4): los datos existentes se conservan.

- 3.16: botón «Pagar solo intereses» (pago con `tipo:'int'`, campo opcional): aplaza la cuota pendiente y las siguientes un período por cada pago, sin tocar capital ni saldo; suma a ganancias y capital recibido; recibo «Abono a intereses · cuota aplazada al…»; aviso desde 3 aplazamientos; no cobra la mora ya generada. No cambia el esquema de datos (`VER` 4): los datos y copias existentes se conservan.

- 3.17: la aprobación del préstamo (imagen y mensaje de WhatsApp) ya no muestra el interés ni el «Total a pagar»; el cliente solo ve valor aprobado, cuotas, valor de cada cuota y fechas de pago. **No volver a agregar esas filas en `approval()`.** El resumen interno del préstamo no cambia. No cambia el esquema de datos (`VER` 4).

- 3.18: nuevo diseño tipo dashboard: menú lateral con iconos en escritorio y barra inferior en el móvil; tema claro con fondo blanco y tema oscuro casi negro (`--bg`, `--soft`, `--card`, `--line`). Solo cambia el aspecto (HTML/CSS y la función `nav()`); no se toca la lógica ni los datos. No cambia el esquema de datos (`VER` 4): los datos existentes se conservan.

- 3.19: icono dorado «Cristal negro» (todos los tamaños, maskable, monocromo Android, apple-touch y favicon.ico); varios préstamos independientes por cliente (aviso en el formulario y chips para saltar entre ellos); recibo por WhatsApp con el estado de todos los préstamos y aviso de préstamo finalizado / vigentes (`loanLines()`); botón de llamada (`callA()`) en clientes, préstamos y avisos; botones con relieve y destello y sexta gama de color «dorado»; perfil con nombre (`S.biz`) y foto (`S.profile.foto`, campo opcional) con encuadre circular. No cambia el esquema de datos (`VER` 4): los datos y copias existentes se conservan.

- 3.20: botones con más volumen y borde con destello de color sutil, con selector de 8 estilos e intensidad en Ajustes > Apariencia (`cfg.bs`, `cfg.bi`, campos opcionales con valor por defecto); los botones redondos de llamada y WhatsApp usan el mismo relieve; el botón de llamada (`callA()`, enlace `tel:`) abre la app de teléfono del dispositivo y `telNum()` ya no antepone +57 a números cortos. No cambia el esquema de datos (`VER` 4): los datos y copias existentes se conservan. `sw.js` pasa a `cartera-v25`.

- 3.21: relieve 3D en el resto de botones: menú lateral y barra inferior (el activo se ve hundido), chips de préstamos (`.lch`), selector de color (`.swb`, esfera con brillo), botón de tema (`.tgl`), perfil (`.sbp`, `.avi`), cerrar de avisos (`.x`) y «Otro valor o abono». Hunden al tocarse, tienen modo oscuro y reutilizan `--edge`, `--ro` y la intensidad de Ajustes > Apariencia (`data-bi`); respetan `prefers-reduced-motion`. Solo cambia el CSS (bloque «v3.21» al final de `<style>`). No cambia el esquema de datos (`VER` 4). `sw.js` pasa a `cartera-v26`.

- 3.22: nuevo icono «Alto relieve» dorado sobre cristal negro, completo y sin recortes (el dibujo queda dentro de la zona segura para Android adaptable). Se regeneran todos los `icon-*.png` (32 a 2048 px), maskable 192/512 (a sangre completa), monocromo 512 limpio, `apple-touch-icon.png` 180 y `favicon.ico` (16 a 256), y se actualiza la constante `IC` de `index.html`. Se sube `?v=13` y `sw.js` pasa a `cartera-v27`. No cambia el esquema de datos (`VER` 4).

- 3.23: las tarjetas del Panel (indicadores y bloques de cobros) usan el mismo volumen y luminosidad que los botones: relieve 3D, borde con destello de color (`--edge`) y brillo suave en los indicadores, con modo oscuro, `data-bi` y `prefers-reduced-motion`. El Panel se envuelve en `.pn`; solo cambia el CSS (bloque «v3.23») y esa envoltura. No cambia el esquema de datos (`VER` 4). `sw.js` pasa a `cartera-v28`.

- 3.24: nuevo icono «Esmeralda neón» (tarjeta, ondas, flecha y barras en verde sobre cristal negro) en la app, el menú, los recibos, el escritorio, Android (adaptable y monocromo limpio), iPhone y `favicon.ico`; el dibujo queda completo y dentro de la zona segura. **Avisos gratis en todos los dispositivos** con ntfy.sh: `ntfCard()`, `ntfPlan()`, `ntfSync()`, `ntfSend()`, `ntfDel()` en `index.html`; ajuste opcional `cfg.ntf` (`on`, `topic`, `hour`, `names`, `sch`). Cada aviso usa un `sequence_id` por día (`cAAAAMMDD`) y se cancela o reemplaza si los pagos cambian. `sw.js` suma `notificationclick` y pasa a `cartera-v29`; `?v=14`. No cambia el esquema de datos (`VER` 4).

- 3.25: avisos con Firebase (plan gratis Spark): `fbCard()`, `fbPlan()`, `fbSync()`, `fbEnable()` en `index.html` (ajuste opcional `cfg.fb`: `on`, `id`, `token`, `hour`, `names`). La app guarda en Firestore (`dispositivos/{id}`) los avisos de 30 días y `enviar-avisos.mjs` los envía por FCM cada 15 min desde GitHub Actions (secreto `FIREBASE_SERVICE_ACCOUNT`). `sw.js` suma el evento `push`, lee `firebase-config.js` siempre de la red y pasa a `cartera-v30`; `?v=15`. No cambia el esquema de datos (`VER` 4).

- 3.26: un poco más de volumen 3D (sin cambiar colores): botones (`.btn`, `.ghost`, `.ofb`, `.pgb`, `.chb`, llamar/WhatsApp y menú) con borde inferior más marcado, brillo superior y sombra suave; tarjetas del Panel con relieve más profundo y tinte sutil del color principal; la vista Capital se envuelve en `.pn` y recibe el mismo diseño; campos de texto hundidos dentro de `.pn`. Solo CSS (bloque «v3.26» al final de `<style>`) y la envoltura `.pn` en `capital()`. No cambia el esquema de datos (`VER` 4). `sw.js` pasa a `cartera-v31`.

- 3.27: sonido de identificación para los avisos de Firebase: tarjeta Ajustes > «Sonido de aviso» (`sndCard()`, `sndBind()`, `sndPlay()`), con 4 sonidos generados (campana, moneda, doble tono, alarma suave), volumen, archivo propio (máx. 400 KB) o «solo el del sistema»; se guarda por dispositivo en `localStorage` (`cartera_snd`, `cartera_snd_custom`), no en el respaldo. `sw.js` envía el mensaje `SONAR` a la app abierta cuando llega un push, añade vibración y `renotify`, y pasa a `cartera-v32`. Con la app cerrada el sonido lo decide el sistema (GUIA-FIREBASE.md, parte 11). No cambia el esquema de datos (`VER` 4).

- 3.28: icono «Esmeralda 3D» con más volumen: borde biselado con luz arriba-izquierda, brillo de cristal en la parte superior, relieve extra en la tarjeta, flecha y barras, y sombra de botón; se regeneran todos los `icon-*.png` (32 a 2048 px), maskable 192/512, monocromo 512, `apple-touch-icon.png`, `favicon.ico` y la constante `IC`. Se sube `?v=16` y `sw.js` pasa a `cartera-v33`. No cambia el esquema de datos (`VER` 4).

- 3.33: corrección del importador de datos. El selector ya no filtra por extensión (antes solo dejaba elegir `.json` y no se veían otros archivos) y reconoce exportaciones de versiones anteriores: claves en español o inglés (`clientes`, `prestamos`, `pagos`…), listas anidadas, montos con formato colombiano ($1.000.000), fechas dd/mm/aaaa, respaldos de `rescate.html`, y listas de clientes en `.csv`. Si el archivo es de Excel (.xlsx) avisa que debe guardarse como CSV. «Fusionar» evita duplicar clientes por documento o por nombre y teléfono. Revisión ortográfica completa.
- 3.29: tres sonidos más en «Sonido de aviso» (timbre de puerta, burbuja, fanfarria; ahora 7 más archivo propio), se incluye `.github/workflows/avisos.yml` (copia `avisos.yml.txt`, con `firebase-admin@12`) y `GUIA-FIREBASE.md` rehecha con lista de control y partes 10–12 (sonido). `sw.js` pasa a `cartera-v34`. No cambia el esquema de datos (`VER` 4).

- 3.34: mora por persona (sin lista repetida en el Panel) y nueva lista «Clientes en mora» en Reportes, con revisión de posibles pagos de intereses mal registrados y préstamos repetidos; tolerancia de redondeo (máx. $100 por cuota); «solo intereses» corre uno o varios períodos según el valor (campo opcional `per`), se puede registrar desde el pago manual y convertir pagos guardados; las fechas mensuales de fin de mes ya no se desbordan; las ganancias por mes usan la fecha del pago e incluyen los pagos de intereses. No cambia el esquema de datos (`VER` 4). `sw.js` pasa a `cartera-v39`.

## Interruptor remoto (estado.json)

`estado.json` va en la raíz junto a `index.html`. Para bloquear la app: `{"activa": false, "mensaje": "Texto que verá el usuario"}`. Para reactivarla: `{"activa": true}`. Se consulta al abrir, al volver a la app y cada 5 minutos. Si el archivo no existe o no se puede leer, la app sigue funcionando. Aun bloqueada, el usuario puede exportar su respaldo. `sw.js` nunca guarda este archivo en caché.

## Notas

- La contraseña protege el acceso en el dispositivo; no cifra los datos ni los respaldos.
- Los avisos locales del navegador se muestran mientras la app está abierta o instalada. Para recibirlos con la app cerrada y en todos los dispositivos se usa ntfy (ver arriba); ntfy.sh limita el envío programado a 3 días, por eso conviene abrir la app al menos cada 3 días. Los avisos pasan por el servidor público ntfy.sh: el código es secreto y, por defecto, el texto no incluye nombres ni valores. Se puede usar un servidor ntfy propio cambiando `NTF_HOST`.
- Verifica que la tasa de interés no supere el límite legal (usura) vigente en tu país.

## Instalar como app (computador, Android, iPhone)

La instalación solo funciona abriendo la dirección https publicada en GitHub Pages; si abres `index.html` desde el disco no se puede instalar. Los navegadores no permiten instalar sin que la persona toque un botón, por eso la app muestra un aviso "Instalar" con un toque.

- Computador (Chrome o Edge): botón "Instalar" del aviso, icono de instalar en la barra de direcciones, o menú > Instalar "Préstamos y Cobros".
- Android: botón "Instalar" del aviso, o menú > Instalar app.
- iPhone: Compartir > Agregar a pantalla de inicio.
- En Ajustes > "Diagnóstico de instalación" ves qué falta si no deja instalar.
- Si ya la tenías instalada con otro icono, desinstálala y vuelve a instalarla.

Icono maestro: `icon-2048.png` (PNG transparente). Para cambiar el logo, reemplaza los `icon-*.png`, el icono incrustado en `index.html` (constante `IC`) y sube el número `v` (ahora `?v=16`) en `manifest.webmanifest` e `index.html`, y el valor de `V` en `sw.js`.

- 3.38: corrige el conteo de «Clientes en mora» (y saldo, intereses, vencido y finalizados). Los préstamos pueden traer `ov` (valor real de una cuota, p. ej. `{"2":770000}`): la app ahora lo aplica en `calc()` repartiendo capital e interés en proporción, igual que la app anterior. Sin esto, cuotas pagadas completas por un valor acordado distinto (o por unos pesos de redondeo) quedaban como vencidas. Si se edita monto, interés, tipo, cuotas o frecuencia de un préstamo, sus `ov` se descartan. No cambia el esquema de datos (`VER` 4); no se modifican los datos guardados.

- 3.39: el mensaje de aprobación del préstamo («¡Préstamo aprobado! ✅ … Fechas de pago») vuelve a mostrar el nombre del negocio (si el perfil está vacío usa «GoldenPro Prestamos») y ahora es editable: cuadro de mensaje para WhatsApp, nota adicional que también va en la imagen y botón «Restablecer mensaje». `cardDialog` permite volver a crear la imagen. No cambia el esquema de datos (`VER` 4).
- 3.40: se restaura el botón «✎ Editar» por cuota en el detalle del préstamo (Préstamos > Abrir), columna «Editar cuota», junto a «Pagar». Guarda el valor en `ov` del préstamo (mecanismo de 3.38); escribir el valor calculado restablece la cuota. No cambia el esquema de datos (`VER` 4) ni modifica pagos, clientes o préstamos.
- 3.41: aviso sutil de recargo por mora al pie de los recibos de pago (imagen, texto de WhatsApp y recibo impreso) y del estado de cuenta. Se define una sola vez en `MORA_AV` / `MORA_WA`. No se muestra cuando el préstamo queda finalizado. Solo cambia la presentación: no modifica datos ni esquema (`VER` 4).
- 3.41 (ajuste): el aviso de mora ahora va en franja roja con texto blanco más grande, y también en la aprobación del préstamo (imagen y texto de WhatsApp). Se oculta en préstamos finalizados.
- 3.41 (ajuste 2): el aviso de mora pasa de franja roja a texto rojo en negrita sobre el fondo blanco del recibo (imagen e impreso).
