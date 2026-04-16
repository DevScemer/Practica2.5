# Web Scraping con Node.js - Consulta de Temperatura de Colima

Este proyecto implementa un web scraper en Node.js que obtiene la temperatura actual de Colima desde Weather.com, incluyendo tanto la temperatura real como la sensación térmica.

## Características

- ✅ Web scraping con Axios y Cheerio
- ✅ API REST con Express.js
- ✅ Interfaz web responsiva
- ✅ Soporte CORS
- ✅ Temperatura y sensación térmica

## Instalación

1. Asegúrate de tener Node.js instalado (versión 14 o superior)
2. Clona o descarga este proyecto
3. Instala las dependencias:

```bash
npm install
```

## Uso

### Ejecutar el servidor

```bash
npm start
```

El servidor se iniciará en `http://localhost:3000`

### API Endpoints

- `GET /` - Interfaz web principal
- `GET /api/temperatura` - API que retorna los datos del clima en JSON

### Ejemplo de respuesta de la API

```json
{
  "temperatura": "26°",
  "sensacionTermica": "26°",
  "ubicacion": "Colima, México",
  "timestamp": "2026-04-16T17:22:15.109Z"
}
```

## Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **Axios** - Cliente HTTP
- **Cheerio** - Manipulación de HTML (similar a jQuery)
- **HTML/CSS/JavaScript** - Interfaz de usuario

## Estructura del Proyecto

```
Practica2.5/
├── app.js              # Servidor Express y lógica de scraping
├── index.html          # Interfaz web
├── package.json        # Dependencias y configuración
└── README.md          # Esta documentación
```

## Desafío Extra Implementado

El proyecto incluye la obtención de la **sensación térmica** además de la temperatura actual, utilizando selectores CSS para encontrar el elemento `[data-testid="FeelsLikeTemperature"]`.

## Notas

- El scraping se realiza desde Weather.com
- Se incluye un User-Agent en las peticiones para evitar bloqueos
- La API incluye headers CORS para permitir peticiones desde el navegador
- En caso de error, se retorna información detallada del problema

## Licencia

Este proyecto es parte de la materia Programación Orientada a Objetos - Universidad de Colima.