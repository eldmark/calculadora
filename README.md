# Calculadora Web

Calculadora React + TypeScript construida con Bun y servida con Nginx para produccion.

## Desarrollo local

```bash
bun install
bun run dev
```

## Produccion con Docker

Construir y levantar el contenedor:

```bash
docker compose up -d --build
```

Por defecto queda disponible en:

```txt
http://localhost:8080
```

Para cambiar el puerto:

```bash
APP_PORT=3000 docker compose up -d --build
```

Tambien puedes construir la imagen directamente:

```bash
docker build -t calculadora-web .
docker run -d --name calculadora-web -p 8080:80 --restart unless-stopped calculadora-web
```

## Verificaciones

```bash
bun run test
bun run lint
bun run build
```
