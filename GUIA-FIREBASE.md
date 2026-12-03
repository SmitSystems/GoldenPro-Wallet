# Guía: avisos de cobro con Firebase (gratis) — paso a paso

Explicada como para un niño. Ve en orden, sin saltarte nada. Tiempo: unos 30 minutos.

## ¿Cómo funciona? (la historia corta)

Imagina que Firebase es una **oficina de correos gratis de Google** y GitHub es un **reloj despertador gratis**.

1. Tu app escribe en una libreta (Firestore): «a las 8:00 avisa que mañana vence la cuota de María».
2. Cada 15 minutos el reloj (GitHub) mira la libreta.
3. Si ya es la hora, le dice a la oficina de correos (Firebase Cloud Messaging) que mande el aviso al celular.
4. El celular muestra el aviso aunque la app esté cerrada.

Importante: Firebase **solo** no puede avisar a una hora. Necesita el reloj de GitHub. Los dos son gratis.

## Lo que necesitas antes
- Una cuenta de Google (Gmail).
- Tu cuenta de GitHub con la app publicada en GitHub Pages (como ya la tienes).
- Un computador para hacer la configuración (el celular también sirve, pero es más difícil).
- Los archivos del ZIP **descomprimidos** en una carpeta.

---

## PARTE 1 — Crear el proyecto en Firebase

1. Abre el navegador y entra a **https://console.firebase.google.com**
2. Entra con tu cuenta de Google.
3. Toca el botón grande **«Crear un proyecto»** (en inglés: *Create a project*).
4. En «Nombre del proyecto» escribe: `prestamos-cobros` (o el que quieras). Toca **Continuar**.
5. Si pregunta por Gemini o asistente de IA, déjalo como esté y toca **Continuar**.
6. Si pregunta por **Google Analytics**, apaga el interruptor (no lo necesitamos). Toca **Crear proyecto**.
7. Espera a que termine (unos segundos) y toca **Continuar**.

✅ Ya tienes tu proyecto. Estás en el «Panel» del proyecto.

## PARTE 2 — Copiar las claves de tu app web

1. Arriba a la izquierda, junto a «Descripción general del proyecto», toca la **rueda dentada ⚙️** y luego **«Configuración del proyecto»**.
2. Baja hasta **«Tus apps»**.
3. Toca el icono redondo **`</>`** (es la app Web).
4. En «Sobrenombre de la app» escribe `prestamos`. **No marques** «Firebase Hosting». Toca **Registrar app**.
5. Aparece un cuadro con un texto que empieza con `const firebaseConfig = {`. Ahí hay 6 datos:
   `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`.
6. **Déjalo abierto** o cópialo a un bloc de notas. Lo usarás en la Parte 7. (Toca «Continuar a la consola».)

> Estas claves **no son secretas**. Son como la dirección de tu casa: se pueden ver. El secreto de verdad es otra llave (Parte 5).

## PARTE 3 — Sacar la «llave de avisos» (VAPID)

1. Sigue en ⚙️ **Configuración del proyecto**.
2. Arriba toca la pestaña **«Cloud Messaging»**.
3. Baja hasta **«Configuración web»** → **«Certificados push web»** (*Web Push certificates*).
4. Toca **«Generar par de claves»** (*Generate key pair*).
5. Aparece una fila con una **clave larga** (empieza con `B...`). Cópiala al bloc de notas. Es tu `FB_VAPID`.

## PARTE 4 — Crear la libreta (Firestore) y ponerle las reglas

1. En el menú de la izquierda toca **«Compilación»** (*Build*) → **«Firestore Database»**.
2. Toca **«Crear base de datos»**.
3. Si pregunta la edición, elige **Standard**. El ID de la base déjalo en `(default)`. Toca **Siguiente**.
4. **Ubicación**: elige **southamerica-east1 (São Paulo)** (la más cercana a Colombia). Toca **Siguiente**.
5. Elige **«Comenzar en modo de producción»**. Toca **Crear** y espera.
6. Arriba toca la pestaña **«Reglas»** (*Rules*).
7. **Borra todo** lo que hay y pega **exactamente** esto (también está en el archivo `firestore.rules`):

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

✅ Estas reglas dicen: «la app puede escribir su propia nota, pero **nadie puede leer** la libreta desde internet».

## PARTE 5 — La llave secreta para el reloj (¡guárdala bien!)

1. ⚙️ **Configuración del proyecto** → pestaña **«Cuentas de servicio»** (*Service accounts*).
2. Toca **«Generar nueva clave privada»** y confirma con **«Generar clave»**.
3. Se descarga un archivo `.json` (por ejemplo `prestamos-cobros-firebase-adminsdk-xxxx.json`). **Guárdalo.**

⚠️ **Este archivo SÍ es secreto.** Con él se pueden mandar avisos a tu nombre. **Nunca** lo subas al repositorio, ni lo mandes por WhatsApp. Solo lo vas a pegar en un lugar seguro de GitHub (Parte 6).

## PARTE 6 — Guardar la llave secreta en GitHub

1. Abre tu repositorio en GitHub (donde está la app).
2. Toca **Settings** (arriba a la derecha).
3. A la izquierda: **Secrets and variables** → **Actions**.
4. Toca **«New repository secret»**.
5. En **Name** escribe exactamente: `FIREBASE_SERVICE_ACCOUNT`
6. Abre el archivo `.json` que descargaste con el Bloc de notas, **selecciona todo** (Ctrl+A), **copia** (Ctrl+C) y **pégalo** en **Secret**.
7. Toca **Add secret**.
8. Ahora **borra el archivo .json de tu computador** (o guárdalo en un lugar muy seguro).

## PARTE 7 — Subir los archivos nuevos a GitHub

### 7.1 Poner tus claves en `firebase-config.js`
1. En tu repositorio abre el archivo **`firebase-config.js`** (si aún no está, súbelo primero con el paso 7.2).
2. Toca el **lápiz ✏️** (Edit).
3. Entre las comillas `""` pega cada dato de la Parte 2: `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`.
4. En `FB_VAPID` pega la clave larga de la Parte 3.
5. Toca **Commit changes** → **Commit changes**.

Debe quedar así (con tus datos):
```js
window.FB_CONFIG={
  apiKey:"AIza...",
  authDomain:"prestamos-cobros.firebaseapp.com",
  projectId:"prestamos-cobros",
  storageBucket:"prestamos-cobros.firebasestorage.app",
  messagingSenderId:"123456789",
  appId:"1:123456789:web:abc..."
};
window.FB_VAPID="BK3x...";
```

### 7.2 Subir todos los archivos sueltos
1. En el repositorio: **Add file → Upload files**.
2. Arrastra **todos** los archivos del ZIP **que están sueltos** (index.html, sw.js, manifest.webmanifest, firebase-config.js, enviar-avisos.mjs, los iconos, etc.).
3. Escribe un mensaje (ej. «Avisos con Firebase») y toca **Commit changes**.

### 7.3 Crear el reloj (el archivo escondido)
La carpeta `.github` es «escondida» y a veces no se sube arrastrando. Se crea a mano:
1. **Add file → Create new file**.
2. En el cuadro del nombre escribe: `.github/workflows/avisos.yml`
   (al escribir cada `/` GitHub crea la carpeta solo).
3. Abre el archivo `avisos.yml` del ZIP con el Bloc de notas, copia todo y pégalo en el cuadro grande.
4. Toca **Commit changes** → **Commit changes**.

> Si tu repositorio es **privado**, cambia en el archivo `'*/15 * * * *'` por `'0,30 * * * *'` para no gastar los minutos gratis de GitHub. Si es **público**, déjalo igual.

## PARTE 8 — Probar que el reloj funciona

1. En el repositorio toca la pestaña **Actions**.
2. Si aparece un botón verde «I understand my workflows, go ahead and enable them», tócalo.
3. A la izquierda toca **«Enviar avisos de cobro»**.
4. Toca **«Run workflow»** → **«Run workflow»** (botón verde).
5. Espera 1 minuto y recarga. Debe aparecer un **✅ verde**.
6. Toca esa fila y luego **enviar**; en el registro debe decir: `Listo: 0 avisos enviados, 0 dispositivos limpiados.`

❌ Si sale rojo y dice «Falta el secreto FIREBASE_SERVICE_ACCOUNT», repite la Parte 6 (el nombre debe ser idéntico).

## PARTE 9 — Activarlo en la app

1. Espera 1–2 minutos a que GitHub Pages publique los cambios.
2. Abre la app. Cuando salga **«Hay una mejora lista»**, toca **Actualizar**. (Si no sale: Ajustes → **Buscar actualización**.)
3. Ve a **Ajustes → «Avisos con Firebase»**.
4. Toca **«Activar avisos con Firebase»**.
5. El celular pregunta si permites notificaciones: toca **Permitir**.
6. Debe decir **«Activos en este dispositivo. Programados N avisos…»**.

📱 **iPhone:** primero instala la app (Compartir → «Agregar a pantalla de inicio»), ábrela **desde ese icono** y luego haz los pasos 3–5. Necesita iOS 16.4 o más nuevo.

🔁 Si quieres avisos en **otro dispositivo** (tablet, computador), repite la Parte 9 en ese dispositivo. Cada uno recibe sus avisos.

## PARTE 10 — Probar un aviso de verdad

**Prueba inmediata (con Firebase):**
1. En la app: **Ajustes → Avisos con Firebase → «Copiar token»**.
2. En Firebase: menú **Ejecución** (*Run*) → **Messaging** → crea una campaña de **notificación** → busca **«Enviar mensaje de prueba»** → pega el token → **Probar**.
3. Debe sonar el celular.

**Prueba del sistema completo:**
1. En la app toca **«Enviar aviso de prueba»**.
2. En 15–20 minutos llega «Aviso de prueba · ¡Funciona!».

---

## PARTE 11 — Sonido de identificación (versión 3.27)

### La verdad corta (léela primero)
Hay **dos situaciones**:

| Situación | Qué suena | Quién lo decide |
|---|---|---|
| **App abierta** (en pantalla o en segundo plano reciente) | El sonido que elijas en la app (campana, moneda, doble tono, alarma suave o **tu propio archivo**) | **Tú, en la app** |
| **App cerrada** | El sonido de notificaciones del celular o computador | **El sistema** (Android, Windows, Mac) |

Los navegadores **no permiten** que una página web ponga su propio sonido a un aviso cuando está cerrada. Es una regla de seguridad de Google, Apple y Microsoft; no hay truco gratis para saltársela. Lo que sí puedes hacer es elegir **tú** qué sonido del sistema usa esta app (pasos abajo) para que sea único.

### 11.1 Elegir el sonido dentro de la app (en cada dispositivo)
1. Sube a GitHub los archivos nuevos: **index.html** y **sw.js** (Parte 7.2, igual que antes).
2. Espera 1–2 minutos. Abre la app y toca **Actualizar** cuando salga «Hay una mejora lista».
3. Ve a **Ajustes → «Sonido de aviso»**.
4. En **Sonido** elige uno. Cada vez que cambias, suena una muestra.
5. Mueve **Volumen** si quieres más o menos fuerte.
6. Toca **Probar sonido** para oírlo otra vez.
7. **Sonido propio:** elige «Mi propio sonido» → toca **«Elegir archivo»** → escoge un mp3, ogg o wav de **menos de 400 KB** (unos 20 segundos). Dice «Sonido guardado» y suena.
8. Repite en cada dispositivo (celular, tablet, computador): cada uno guarda su propia elección.

> Tip: si el archivo pesa mucho, recórtalo (en el celular sirve cualquier app de «recortar audio») o pásalo a mp3 de baja calidad.

### 11.2 Elegir el sonido del sistema para cuando la app está cerrada

**Android (celular o tablet)**
1. Deja presionado el icono de la app → **Información de la app** (ℹ️).
2. Toca **Notificaciones**.
3. Toca la categoría que aparece (ej. **«Cobros»** o el nombre del navegador, si la instalaste como app web suele ser el de Chrome).
4. Toca **Sonido** y elige uno de la lista, o **«Agregar»** para escoger un archivo tuyo.
5. Deja **Importancia** en «Alta» o «Urgente» para que suene y aparezca arriba.
Atajo: cuando llegue un aviso, **mantén presionado el aviso** → ⚙️ → **Sonido**.

**iPhone / iPad**
1. Instala la app (Compartir → «Agregar a pantalla de inicio») y ábrela desde ese icono.
2. **Ajustes del iPhone → Notificaciones → Préstamos** → activa **Sonidos**.
3. Apple **no deja** elegir un sonido distinto por app web: usa el tono de notificación estándar. (Sí puedes dejar el timbre fuerte.)

**Windows (Chrome o Edge)**
1. **Configuración → Sistema → Notificaciones** → busca Chrome/Edge o la app instalada → activa **«Reproducir un sonido cuando llegue una notificación»**.
2. Para cambiar el sonido: **Panel de control → Sonido → pestaña Sonidos → «Notificación»** → elige el que quieras.

**Mac**
1. **Ajustes del Sistema → Notificaciones** → elige Chrome/Safari/la app → activa **«Reproducir sonido para notificaciones»**.

### 11.3 Que no se pierda el aviso
- Quita el modo **No molestar / Silencio / Concentración** para esta app.
- Android: Ajustes → Batería → la app → **Sin restricciones**.
- Sube el volumen de **notificaciones** (no solo el de multimedia).

### 11.4 Probar
1. En la app: **Ajustes → Avisos con Firebase → «Enviar aviso de prueba»**.
2. Mantén la app abierta: en 15–20 minutos suena **tu** sonido y aparece el aviso.
3. Cierra la app y repite: suena el **sonido del sistema** que dejaste en 11.2.

---

## Si algo sale mal

| Problema | Qué hacer |
|---|---|
| La tarjeta dice «Aún no está configurado» | Falta llenar `firebase-config.js` (Parte 7.1). Recarga la app. |
| «No se pudo activar» / «permission-denied» | Revisa las reglas (Parte 4) y que diga **Publicar** hecho. |
| No llegan avisos | Mira que **Actions** esté en verde (Parte 8) y que el permiso de notificaciones esté en «Permitir». |
| Llegan tarde | GitHub puede demorar hasta unos 30 minutos en revisar. Es normal. |
| Dejaron de llegar después de meses | GitHub apaga los relojes de repos sin actividad por 60 días. Entra a **Actions** y toca **Enable workflow**. |

## Cosas que debes saber (honestidad)
- **Todo es gratis** con los planes Spark de Firebase y los minutos gratis de GitHub, sin tarjeta.
- Los avisos se programan **30 días** hacia adelante y se **renuevan cada vez que abres la app**.
- Por defecto el aviso **no trae nombres ni valores**, solo cuántas cuotas vencen (puedes activar «Incluir nombres y valores»). El texto queda guardado en tu Firestore, que es tuyo.
- Si dejas de abrir la app por más de 120 días, el sistema borra tu dispositivo de la libreta (se vuelve a crear al abrir la app).
- Puedes usar a la vez los avisos de **ntfy** y de **Firebase**, pero es mejor elegir uno para no recibir el aviso doble.
