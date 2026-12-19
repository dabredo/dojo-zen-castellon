# `articulos` — Editor y publicador de artículos del blog

Herramienta de línea de comandos para crear, editar, previsualizar y publicar artículos bilingües (**catalán y castellano**) en el blog de **Dojo Zen Castelló** sin necesidad de clonar el repositorio del blog ni usar `git`.

---

## 1. Requisitos previos en Linux

Necesitas **Node.js 20 o superior**. Para comprobar si lo tienes:

```bash
node -v
```

Si no lo tienes instalado (Ubuntu / Debian / Mint):

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
```

---

## 2. Instalación paso a paso

1. Entra en la carpeta de la herramienta:
   ```bash
   cd tools/articulos
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Registra el comando `articulos` en tu sistema para poder usarlo desde cualquier carpeta:
   ```bash
   npm link
   ```
   *(Si da error de permisos, puedes usar `sudo npm link` o ejecutarlo con `npx articulos` dentro de esta carpeta).*
4. Crea tu archivo de configuración `.env` a partir de la plantilla:
   ```bash
   cp .env.example .env
   ```

---

## 3. Cómo conseguir la clave para `.env`

Abre el archivo `.env` con tu editor de texto y rellena estos campos (nunca compartas ni subas este archivo):

### Token de GitHub (`GITHUB_TOKEN`)
Usa un **Fine-grained personal access token** limitado únicamente al repositorio del blog:
1. En GitHub, ve a **Settings** (arriba a la derecha, tu avatar) → **Developer settings** → **Personal access tokens** → **Fine-grained tokens**.
2. Pulsa **Generate new token**.
3. Ponle un nombre (ej. `articulos-blog`) y elige caducidad.
4. En **Repository access**, selecciona **Only select repositories** y marca el repositorio del blog (`dojo-zen-castellon`).
5. En **Permissions → Repository permissions**, busca **Contents** y selecciona **Read and write** (el resto déjalo en *No access*).
6. Pulsa **Generate token**, cópialo y pégalo en `GITHUB_TOKEN=...`.
7. Rellena `GITHUB_OWNER` (tu usuario u organización de GitHub) y confirma `GITHUB_REPO=dojo-zen-castellon` y `GITHUB_BRANCH=master`.

---

## 4. Uso diario

Ejecuta:
```bash
articulos
```
Desde el menú principal podrás:
- **Retomar un borrador** guardado en `~/Articulos/`.
- **Crear un nuevo artículo**: crea `ca.md` y `es.md` en `~/Articulos/<clave>/` para que los edites en tu editor Markdown, elijas los slugs, añadas la imagen (WebP `máx. 1024x768`), previsualices y publiques en GitHub en **un único commit** (borrando el borrador local al terminar).
- **Editar un artículo ya publicado**: lista los artículos publicados en GitHub, descarga ambos idiomas y su imagen, y los republica actualizando `updatedDate`.
- **Borrar un borrador** local con confirmación.

> Consejo: usa `articulos --watch` si quieres que la vista previa HTML se regenere automáticamente cada vez que guardes cambios en `ca.md` o `es.md`.

---

## 5. Pruebas automáticas

```bash
npm test
```
