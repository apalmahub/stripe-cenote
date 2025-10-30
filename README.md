# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/7b3a8b28-5b46-4e88-a0cb-aa3d7e9ce9af

## Configuración para ejecución local

Para ejecutar esta aplicación en tu entorno local, sigue estos pasos:

1. Clona el repositorio:
   ```bash
   git clone <TU_URL_DE_GIT>
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Configura las variables de entorno:
   - Copia el archivo `.env.local` a `.env`
   - Actualiza las variables con tus credenciales de Supabase

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

5. Abre tu navegador en `http://localhost:8080`

## Variables de entorno

El proyecto requiere las siguientes variables de entorno:

- `VITE_SUPABASE_URL`: La URL de tu proyecto de Supabase
- `VITE_SUPABASE_ANON_KEY`: La clave anónima de tu proyecto de Supabase

## Credenciales por defecto

El proyecto incluye credenciales por defecto que apuntan al proyecto de Supabase de producción. Si solo quieres probar la aplicación, puedes ejecutarla tal cual sin cambiar estas credenciales.

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/7b3a8b28-5b46-4e88-a0cb-aa3d7e9ce9af) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.