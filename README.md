# Calculadora Web

Aplicación de calculadora hecha con React, TypeScript y Bun. Incluye historial de operaciones, teclado interactivo, manejo de errores y sonidos de piano asociados a la experiencia de uso.

## Requisitos

- Bun 1.x
- Docker y Docker Compose, si quieres ejecutar la versión contenedorizada

## Desarrollo local

Instala dependencias y arranca el servidor de desarrollo:

```bash
bun install
bun run dev
```

Luego abre la URL que indique Vite en la terminal.

## Scripts disponibles

```bash
bun run dev             # Servidor de desarrollo
bun run build           # Compila la app para producción
bun run preview         # Previsualiza el build localmente
bun run test            # Ejecuta los tests
bun run test:watch      # Ejecuta los tests en modo watch
bun run lint            # Analiza el código con ESLint
bun run storybook       # Levanta Storybook en el puerto 6006
bun run build-storybook # Genera la versión estática de Storybook
```

## Docker

Puedes levantar la app con Docker Compose:

```bash
docker compose up -d --build
```

Por defecto queda disponible en:

```txt
http://localhost:8080
```

Si quieres cambiar el puerto expuesto, define `APP_PORT`:

```bash
APP_PORT=3000 docker compose up -d --build
```

También puedes usar la imagen directamente:

```bash
docker build -t calculadora-web .
docker run -d --name calculadora-web -p 8080:80 --restart unless-stopped calculadora-web
```

## Estructura

- `src/components/`: interfaz de la calculadora
- `src/hooks/`: lógica de estado y acciones
- `src/utils/`: motor de cálculo
- `src/tests/`: pruebas automatizadas
- `src/stories/`: historias de Storybook

## Verificación rápida

```bash
bun run test
bun run lint
bun run build
```
