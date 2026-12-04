# Guía: avisos de cobro con Firebase (gratis) y sonido propio

Explicada como para un niño. Ve **en orden**, sin saltarte nada. Tiempo: 30 a 40 minutos.
Versión de la app: **3.29**.

---

## 0. La historia corta (para entender qué estás armando)

Imagina tres amigos:

1. **La libreta (Firestore, de Google).** Tu app escribe ahí: «el viernes a las 8:00 avisa que vence la cuota de María».
2. **El reloj despertador (GitHub Actions).** Cada 15 minutos mira la libreta. Si ya es la hora, le dice al cartero que mande el aviso.
3. **El cartero (Firebase Cloud Messaging, o FCM).** Lleva el aviso al celular, aunque la app esté cerrada.

Los tres son **gratis** (planes Spark de Firebase y minutos gratis de GitHub). No pide tarjeta.

### Y el sonido, ¿cómo funciona?

| Situación | Qué suena | Quién lo escoge |
|---|---|---|
| **App abierta** (en pantalla o en segundo plano reciente) | Uno de los **7 sonidos de la app** (campana, moneda, doble tono, alarma suave, timbre de puerta, burbuja, fanfarria) o **un archivo tuyo** | **Tú, dentro de la app** (Ajustes → Sonido de aviso) |
| **App cerrada** | El sonido de notificaciones del celular o computador | **El sistema** (Android, iPhone, Windows, Mac). Tú escoges cuál (Parte 12) |

Por qué la app no puede poner su sonido con la app cerrada: Google, Apple y Microsoft no dejan que una página web lo haga (regla de seguridad). No existe truco gratis para saltarla. Pero sí puedes dejar **un sonido único** para esta app en los ajustes del celular, y así se identifica igual.

---

## 1. Lista de control (tacha cada cosa)

Marca ✅ cuando termines cada parte.

- [ ] Parte 1 — Crear el proyecto en Firebase
- [ ] Parte 2 — Copiar las 6 claves de la app web
- [ ] Parte 3 — Sacar la llave de avisos (VAPID)
- [ ] Parte 4 — Crear la libreta (Firestore) y pegar las reglas
- [ ] Parte 5 — Descargar la llave secreta
- [ ] Parte 6 — Guardar la llave secreta en GitHub
- [ ] Parte 7 — Subir los archivos a GitHub y crear el reloj
- [ ] Parte 8 — Probar el reloj
- [ ] Parte 9 — Activar los avisos en la app (en cada dispositivo)
- [ ] Parte 10 — Escoger el sonido en la app
- [ ] Parte 11 — Probar un aviso de verdad
- [ ] Parte 12 — Escoger el sonido del sistema (app cerrada)

## Lo que necesitas antes
- Una cuenta de Google (Gmail).
- Tu cuenta de GitHub con la app ya publicada en **GitHub Pages**.
- Un computador para la configuración (con celular se puede, pero es más difícil).
- El ZIP **descomprimido** en una carpeta.
- Un **Bloc de notas** abierto para ir pegando datos.

---

## PARTE 1 — Crear el proyecto en Firebase

1. Abre el navegador y entra a **https://console.firebase.google.com**
2. Entra con tu cuenta de Google.
3. Toca el botón grande **«Crear un proyecto»** (en inglés: *Create a project*).
4. En «Nombre del proyecto» escribe `prestamos-cobros` (o el que quieras). Toca **Continuar**.
5. Si pregunta por Gemini o asistente de IA, déjalo como está y toca **Continuar**.
6. Si pregunta por **Google Analytics**, **apaga el interruptor** (no lo necesitamos). Toca **Crear proyecto**.
7. Espera unos segundos a que diga «Tu nuevo proyecto está listo» y toca **Continuar**.

✅ **Cómo sabes que salió bien:** ves el «Panel» de tu proyecto, con el nombre arriba a la izquierda.

## PARTE 2 — Copiar las 6 claves de tu app web

1. Arriba a la izquierda, junto a «Descripción general del proyecto», toca la **rueda dentada ⚙️** y luego **«Configuración del proyecto»**.
2. Baja hasta **«Tus apps»**.
3. Toca el icono redondo **`</>`** (es el de «Web»).
4. En «Sobrenombre de la app» escribe `prestamos`. **No marques** «Firebase Hosting». Toca **Registrar app**.
5. Aparece un cuadro con un texto que empieza con `const firebaseConfig = {`. Ahí hay 6 datos. **Cópialos al Bloc de notas**:

| Dato | Se parece a |
|---|---|
| `apiKey` | `AIzaSy...` |
| `authDomain` | `prestamos-cobros.firebaseapp.com` |
| `projectId` | `prestamos-cobros` |
| `storageBucket` | `prestamos-cobros.firebasestorage.app` |
| `messagingSenderId` | un número largo, ej. `123456789012` |
| `appId` | `1:123456789012:web:abc123...` |

6. Toca **«Continuar a la consola»**.

> Estas claves **no son secretas**: son como la dirección de tu casa. El secreto de verdad es otra llave (Parte 5).
> Si cierras esta ventana, vuelve a verlas en ⚙️ → Configuración del proyecto → «Tus apps» → tu app `prestamos` → «Configuración del SDK».

## PARTE 3 — Sacar la llave de avisos (VAPID)

1. Sigue en ⚙️ **Configuración del proyecto**.
2. Arriba toca la pestaña **«Cloud Messaging»**.
3. Baja hasta **«Configuración web»** → **«Certificados push web»** (*Web Push certificates*).
4. Toca **«Generar par de claves»** (*Generate key pair*).
5. Aparece una fila con una **clave larga que empieza con `B`**. Cópiala al Bloc de notas con el nombre `VAPID`.

✅ **Cómo sabes que salió bien:** la fila muestra una clave de unos 87 caracteres.

> Si ves un aviso que dice que la «API de Cloud Messaging (heredada)» está desactivada, **no hagas nada**: nosotros usamos la API moderna (v1), que viene activa.

## PARTE 4 — Crear la libreta (Firestore) y ponerle las reglas

1. En el menú de la izquierda toca **«Compilación»** (*Build*) → **«Firestore Database»**.
2. Toca **«Crear base de datos»**.
3. Si pregunta la edición, elige **Standard**. El ID déjalo en `(default)`. Toca **Siguiente**.
4. **Ubicación:** elige **southamerica-east1 (São Paulo)**, la más cercana a Colombia. Toca **Siguiente**. *(Esto no se puede cambiar después.)*
5. Elige **«Comenzar en modo de producción»**. Toca **Crear** y espera.
6. Arriba toca la pestaña **«Reglas»** (*Rules*).
7. **Borra todo** lo que hay (Ctrl+A, Suprimir) y pega **exactamente** esto (también está en `firestore.rules`):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /dispositivos/{id} {
      allow create, update: if request.resource.data.keys().hasOnly(['token','items','hour','updated','sent'])
                            && request.resource.data.items.size() <= 40;
      allow read, delete: if false;
    }
    match /{document=**} { allow read, write: if false; }
  }
}
```

8. Toca **Publicar**.

✅ **Cómo sabes que salió bien:** arriba dice «Publicado» con la hora. Estas reglas dicen: «la app puede escribir su propia nota, pero **nadie puede leer** la libreta desde internet».

## PARTE 5 — Descargar la llave secreta (¡guárdala bien!)

1. ⚙️ **Configuración del proyecto** → pestaña **«Cuentas de servicio»** (*Service accounts*).
2. Toca **«Generar nueva clave privada»** y confirma con **«Generar clave»**.
3. Se descarga un archivo `.json` (ej. `prestamos-cobros-firebase-adminsdk-xxxx.json`). Guárdalo.

⚠️ **Este archivo SÍ es secreto.** Con él se pueden mandar avisos a tu nombre. **Nunca** lo subas al repositorio ni lo mandes por WhatsApp. Solo lo pegarás en un lugar seguro de GitHub (Parte 6).

## PARTE 6 — Guardar la llave secreta en GitHub

1. Abre tu repositorio en GitHub (donde está la app).
2. Toca **Settings** (arriba a la derecha).
3. A la izquierda: **Secrets and variables** → **Actions**.
4. Toca **«New repository secret»**.
5. En **Name** escribe exactamente (mayúsculas y guion bajo): `FIREBASE_SERVICE_ACCOUNT`
6. Abre el archivo `.json` con el Bloc de notas, **selecciona todo** (Ctrl+A), **copia** (Ctrl+C) y **pégalo** en **Secret**.
7. Toca **Add secret**.
8. **Borra el `.json` de tu computador** (y de Descargas y la papelera).

✅ **Cómo sabes que salió bien:** en la lista aparece `FIREBASE_SERVICE_ACCOUNT` (el valor no se puede volver a ver; es normal).

## PARTE 7 — Subir los archivos a GitHub y crear el reloj

### 7.1 Poner tus claves en `firebase-config.js`
1. En tu repositorio abre **`firebase-config.js`** (si aún no está, súbelo primero con el 7.2).
2. Toca el **lápiz ✏️** (Edit).
3. Entre las comillas `""` pega cada dato de la Parte 2. En `FB_VAPID` pega la clave de la Parte 3.
4. Toca **Commit changes** → **Commit changes**.

Debe quedar así (con tus datos):
```js
window.FB_CONFIG={
  apiKey:"AIza...",
  authDomain:"prestamos-cobros.firebaseapp.com",
  projectId:"prestamos-cobros",
  storageBucket:"prestamos-cobros.firebasestorage.app",
  messagingSenderId:"123456789012",
  appId:"1:123456789012:web:abc..."
};
window.FB_VAPID="BK3x...";
```
Cuidado: cada dato va **entre comillas**, y las líneas terminan en **coma** (menos la última).

### 7.2 Subir los archivos sueltos
1. En el repositorio: **Add file → Upload files**.
2. Arrastra **todos los archivos sueltos** del ZIP (`index.html`, `sw.js`, `manifest.webmanifest`, `enviar-avisos.mjs`, los iconos, etc.).
3. ⚠️ **Si ya llenaste `firebase-config.js` en GitHub, NO lo arrastres** (el del ZIP está vacío y borraría tus claves).
4. Escribe un mensaje («Avisos con Firebase y sonido») y toca **Commit changes**.

### 7.3 Crear el reloj (el archivo escondido)
La carpeta `.github` es «escondida» y a veces no se sube arrastrando. Se crea a mano:
1. **Add file → Create new file**.
2. En el cuadro del nombre escribe: `.github/workflows/avisos.yml` (al escribir cada `/` GitHub crea la carpeta solo).
3. Abre **`avisos.yml.txt`** del ZIP con el Bloc de notas, copia **todo** y pégalo en el cuadro grande.
4. Toca **Commit changes** → **Commit changes**.

> Si tu repositorio es **privado**, cambia `'*/15 * * * *'` por `'0,30 * * * *'` para no gastar los minutos gratis. Si es **público**, déjalo igual.

## PARTE 8 — Probar que el reloj funciona

1. En el repositorio toca la pestaña **Actions**.
2. Si aparece un botón verde «I understand my workflows, go ahead and enable them», tócalo.
3. A la izquierda toca **«Enviar avisos de cobro»**.
4. Toca **«Run workflow»** → **«Run workflow»** (botón verde).
5. Espera 1 minuto y recarga. Debe aparecer un **✅ verde**.
6. Toca esa fila → toca **enviar** (el trabajo) → abre el paso **«Enviar avisos»**. Debe decir:
   `Listo: 0 avisos enviados, 0 dispositivos limpiados.`

❌ Si sale rojo y dice «Falta el secreto FIREBASE_SERVICE_ACCOUNT», repite la Parte 6 (el nombre debe ser idéntico).

## PARTE 9 — Activar los avisos en la app (en CADA dispositivo)

1. Espera 1–2 minutos a que GitHub Pages publique los cambios.
2. Abre la app. Cuando salga **«Hay una mejora lista»**, toca **Actualizar**. (Si no sale: Ajustes → **Buscar actualización**.)
3. Ve a **Ajustes → «Avisos con Firebase»**.
4. Toca **«Activar avisos con Firebase»**.
5. El celular pregunta si permites notificaciones: toca **Permitir**.
6. Debe decir **«Activos en este dispositivo. Programados N avisos…»**.

📱 **iPhone:** primero instala la app (Compartir → «Agregar a pantalla de inicio»), ábrela **desde ese icono** y luego haz los pasos 3–5. Necesita iOS 16.4 o más nuevo.

🔁 Para tener avisos en **otro dispositivo** (tablet, computador), repite esta parte allí. Cada dispositivo recibe sus propios avisos.

## PARTE 10 — Escoger el sonido en la app

Hazlo en cada dispositivo; cada uno guarda su elección.

1. Ve a **Ajustes → «Sonido de aviso»**.
2. En **Sonido** abre la lista y elige uno. Al elegir, suena una muestra:
   - Campana · Moneda · Doble tono · Alarma suave · Timbre de puerta · Burbuja · Fanfarria
   - **Mi propio sonido** (tu archivo)
   - **Solo el del sistema** (la app no suena)
3. Mueve **Volumen** con el dedo. Al soltar, suena otra vez.
4. Toca **Probar sonido** las veces que quieras.

### Poner tu propio sonido
1. Escoge «Mi propio sonido» en la lista.
2. Toca **«Elegir archivo»** y busca tu audio (**mp3, ogg o wav**).
3. Debe pesar **menos de 400 KB** (unos 20 segundos). Si pesa más, recórtalo con cualquier app de «recortar audio».
4. Dice «Sonido guardado» y suena.

✅ Si no suena nada: sube el volumen del celular (el de **multimedia**), quita el modo silencio y toca una vez la pantalla (los navegadores exigen un toque antes de permitir sonido).

## PARTE 11 — Probar un aviso de verdad

**Prueba del sistema completo:**
1. En la app: **Ajustes → Avisos con Firebase → «Enviar aviso de prueba»**.
2. Con la app **abierta**, espera 15–20 minutos: aparece «Aviso de prueba · ¡Funciona!» y suena **tu sonido**.
3. Repite con la app **cerrada**: aparece el aviso y suena **el sonido del sistema** (Parte 12).

**Prueba inmediata (solo para ver que Firebase llega al celular):**
1. En la app: **Ajustes → Avisos con Firebase → «Copiar token»**.
2. En Firebase: menú **Ejecución** (*Run*) → **Messaging** → crea una campaña de **notificación** → **«Enviar mensaje de prueba»** → pega el token → **Probar**.
3. Debe sonar el celular.

## PARTE 12 — Escoger el sonido del sistema (para la app cerrada)

**Android**
1. Deja presionado el icono de la app → **Información de la app** (ℹ️).
2. Toca **Notificaciones**.
3. Toca la categoría que aparece (a veces se llama **«Cobros»** o lleva el nombre del navegador).
4. Toca **Sonido** y elige uno de la lista, o «Agregar» para usar un archivo tuyo.
5. Deja **Importancia** en «Alta» o «Urgente».

Atajo: cuando llegue un aviso, **mantenlo presionado** → ⚙️ → **Sonido**.

**iPhone / iPad**
1. **Ajustes → Notificaciones → Préstamos** → activa **Sonidos**.
2. Apple **no deja** elegir un sonido distinto por app web: usa el tono estándar de notificaciones.

**Windows (Chrome o Edge)**
1. **Configuración → Sistema → Notificaciones** → busca Chrome/Edge o la app instalada → activa **«Reproducir un sonido cuando llegue una notificación»**.
2. Para cambiar el sonido: **Panel de control → Sonido → pestaña Sonidos → «Notificación»**.

**Mac**
1. **Ajustes del Sistema → Notificaciones** → elige Chrome/Safari/la app → activa **«Reproducir sonido para notificaciones»**.

**Para que nunca se pierda un aviso (todos los dispositivos)**
- Quita **No molestar / Silencio / Concentración** para esta app.
- Android: Ajustes → Batería → la app → **Sin restricciones**.
- Sube el volumen de **notificaciones** (no solo el multimedia).

---

## Si algo sale mal

| Problema | Qué hacer |
|---|---|
| La tarjeta dice «Aún no está configurado» | Falta llenar `firebase-config.js` (Parte 7.1). Recarga la app. |
| «No se pudo activar» / «permission-denied» | Revisa las reglas (Parte 4) y que hayas tocado **Publicar**. |
| «Este navegador no admite avisos de Firebase» | Usa Chrome/Edge/Safari actualizado, y en iPhone abre la app desde el icono de pantalla de inicio. |
| El reloj sale rojo en Actions | Abre el paso fallido: si dice «Falta el secreto…», repite la Parte 6. |
| No llegan avisos | Mira que **Actions** esté en verde (Parte 8) y que el permiso de notificaciones esté en «Permitir». |
| Llegan tarde | GitHub puede demorar hasta unos 30 minutos en revisar. Es normal. |
| Suena pero no es mi sonido | Con la app cerrada suena el del sistema (Parte 12). El de la app solo suena con la app abierta. |
| No suena nada con la app abierta | Revisa que en «Sonido de aviso» no esté «Solo el del sistema», y el volumen multimedia. |
| Dejaron de llegar después de meses | GitHub apaga los relojes de repos sin actividad por 60 días. Entra a **Actions** y toca **Enable workflow**. |

## Cosas que debes saber (honestidad)
- **Todo es gratis** con Firebase Spark y los minutos gratis de GitHub, sin tarjeta.
- Los avisos se programan **30 días** hacia adelante y se **renuevan cada vez que abres la app**.
- Por defecto el aviso **no trae nombres ni valores**, solo cuántas cuotas vencen (puedes activar «Incluir nombres y valores»). El texto queda en tu Firestore, que es tuyo.
- Si dejas de abrir la app más de **120 días**, el sistema borra tu dispositivo de la libreta (se vuelve a crear al abrir la app).
- Puedes usar los avisos de **ntfy** y de **Firebase** a la vez, pero conviene elegir uno para no recibir el aviso doble.
- El sonido propio de la app solo suena con la app abierta; con la app cerrada manda el sistema.
