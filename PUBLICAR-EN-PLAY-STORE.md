# Cómo usar y publicar «Português do dia»

## Opción rápida y gratis: instalarla sin Play Store

Haz solo el **Paso 1** de abajo (subirla a GitHub Pages). Luego abre `https://tuusuario.github.io/` en el celular:
- **Android:** en Chrome, menú ⋮ → «Instalar app» o «Agregar a la pantalla principal».
- **iPhone:** en Safari, botón de compartir → «Agregar a pantalla de inicio».

Comparte ese enlace con tu familia por WhatsApp para que cada uno la instale. Funciona sin internet, salvo el botón «Revisar mi texto», que necesita conexión.

# Cómo publicarla en la Play Store

La app es una página web instalable (PWA). Google Play permite publicarla como app de Android envolviéndola con una herramienta gratuita llamada **PWABuilder**. Para quien la descarga, la app es gratis. Tú pagas solo la cuenta de desarrollador de Google.

## Lo que necesitas

- Una cuenta de **GitHub** (gratis), para alojar la app en internet.
- Una cuenta de **Google Play Console**: **25 USD una sola vez**, más tu cédula o pasaporte y una tarjeta a tu nombre.
- Un celular Android, para verificar la cuenta y probar la app.
- **12 personas** con Android que acepten probar la app durante **14 días seguidos**. Google exige esta prueba en las cuentas personales nuevas. Tus hijas, sobrinos y amigos de la iglesia sirven.

## Paso 1 · Subir la app a internet (gratis, con GitHub Pages)

1. Crea una cuenta en github.com. Supongamos que tu usuario es `tuusuario`.
2. Crea un repositorio público con el nombre exacto **`tuusuario.github.io`**. Tiene que llamarse así para que el Paso 4 funcione.
3. Sube **todo el contenido** de esta carpeta: index.html, privacy.html, manifest.webmanifest, sw.js, .nojekyll y las carpetas content, icons y tienda.
4. Ve a **Settings → Pages**. En «Branch», elige `main` y la carpeta `/ (root)`, y guarda.
5. En 1 o 2 minutos la app queda en `https://tuusuario.github.io/`.

**Pruébala:** ábrela en Chrome desde el celular y revisa que suene la voz y que funcione «Grabar mi voz». Chrome te ofrecerá «Instalar app». Si quieres, desde ya pueden usarla así, sin Play Store.

## Paso 2 · Crear el paquete de Android con PWABuilder

1. Entra a **pwabuilder.com**, pega `https://tuusuario.github.io/` y pulsa **Start**.
2. Pulsa **Package for stores → Android → Generate Package**.
   - **Package ID**: por ejemplo `io.github.tuusuario.portugues`. Este nombre no se puede cambiar después.
   - **App name**: Português do dia.
3. Descarga el .zip. Adentro vienen:
   - **El archivo .aab**: es la app que vas a subir a Google Play.
   - **La llave de firma (signing key) y su contraseña**: guárdalas en un lugar seguro. Sin ellas no podrás actualizar la app nunca más.
   - **assetlinks.json**: lo necesitas en el paso siguiente.

## Paso 3 · Conectar la app con tu página

1. En tu repositorio, crea la carpeta **`.well-known`** y sube ahí el archivo **assetlinks.json**.
2. Comprueba que abra en `https://tuusuario.github.io/.well-known/assetlinks.json`.

Sin este paso, la app se abre mostrando una barra de navegador arriba.

## Paso 4 · Crear la cuenta en Google Play Console

1. Entra a play.google.com/console, elige **cuenta personal** y paga los 25 USD.
2. Verifica tu identidad y tu celular Android con la app Play Console. La verificación puede tardar unos días.

## Paso 5 · Crear la app en la Play Console

1. Pulsa **Crear app**: nombre «Português do dia», idioma español, tipo **App**, **Gratis**.
2. **Ficha de Play Store**:
   - **Descripción corta** (máximo 80 caracteres): *Portugués de Brasil de cero a avanzado, con gramática y exámenes.*
   - **Descripción completa**: *Aprende portugués de Brasil paso a paso, desde cero. Cada unidad trae vocabulario con imágenes y voz, la regla gramatical explicada en español, un diálogo de la vida diaria, práctica de pronunciación con el micrófono y un examen para avanzar a la siguiente unidad. Incluye lecciones con vocabulario cristiano y un versículo del día. Varias personas de la familia pueden estudiar en el mismo celular, cada una con su progreso. Funciona sin internet, sin publicidad y sin crear cuenta.*
   - **Ícono**: `tienda/icono-tienda-512.png`.
   - **Gráfico destacado**: `tienda/grafico-destacado-1024x500.png`.
   - **Capturas de pantalla**: mínimo 2, tomadas en tu celular con la app abierta.
3. **Política de privacidad**: `https://tuusuario.github.io/privacy.html`. Antes de subirla, cambia **[tu correo electrónico]** en privacy.html por tu correo real.
4. **Seguridad de los datos**: el progreso se queda en el teléfono. Declara que, cuando el usuario toca «Revisar mi texto», el texto escrito se envía a LanguageTool para corregirlo (no se guarda ni se asocia a la persona).
5. **Clasificación de contenido**: llena el cuestionario. Categoría: educación.
6. **Público objetivo**: elige **13 años o más**. Las apps hechas principalmente para menores de 13 años tienen reglas extra de Google que no encajan bien con este tipo de app. Los niños pueden usarla igual en el celular de un adulto.

## Paso 6 · Prueba cerrada (obligatoria): 12 personas durante 14 días

1. Ve a **Pruebas → Prueba cerrada → Crear versión** y sube el archivo **.aab**.
2. En **Testers**, agrega los correos de Gmail de al menos 12 personas, o un grupo de Google.
3. Comparte con ellos el enlace de participación. Cada persona acepta la invitación e instala la app desde la Play Store.
4. Pídeles que **no se salgan de la prueba durante 14 días** y que abran la app de vez en cuando.

## Paso 7 · Publicar

Después de los 14 días, en el **Panel** pulsa **Solicitar acceso a producción** y responde las preguntas sobre la prueba. Cuando Google lo apruebe, crea la versión de **Producción** con el mismo .aab y envíala a revisión. La revisión suele tardar entre unos días y una semana.

## Actualizar el contenido más adelante

Cuando agregues niveles nuevos (B1, B2, C1), solo tienes que subir los archivos nuevos a GitHub. En `sw.js`, cambia `VERSION` (por ejemplo, de `pdd-v3` a `pdd-v4`) y agrega los archivos nuevos a la lista. La app del Play Store se actualiza sola, sin subir otro .aab.

## Antes de publicar: versículos

Los versículos son de la **Almeida Revista e Corrigida**, que tiene derechos de autor de la Sociedade Bíblica do Brasil. La app usa pocos versículos cortos y con la referencia. Aun así, como vas a distribuirla en una tienda, revisa las condiciones de citación de la SBB o cámbialos por una versión de dominio público.
