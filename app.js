const axios = require("axios");
const cheerio = require("cheerio");
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware para CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

async function obtenerTemperatura() {
  try {
    const url = "https://weather.com/es-MX/tiempo/hoy/l/MXDF0132:1:MX";

    // Descargar el HTML de la página
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
      }
    });

    // Cargar el HTML en Cheerio para manipular el DOM
    const $ = cheerio.load(data);

    // Buscar la temperatura con data-testid="TemperatureValue"
    let temperatura = $("[data-testid='TemperatureValue']").first().text();

    // Buscar la sensación térmica - intentar diferentes enfoques
    let sensacionTermica = '';

    // Primero intentar con el selector exacto del desafío
    const feelsLikeElement = $("[data-testid='FeelsLikeTemperature']");
    if (feelsLikeElement.length > 0) {
      sensacionTermica = feelsLikeElement.first().text().trim();
    }

    // Si no se encuentra, buscar elementos que contengan "feels like" o equivalentes en español
    if (!sensacionTermica) {
      $('*').each(function() {
        const text = $(this).text().toLowerCase();
        if (text.includes('sensación térmica') || text.includes('se siente como') || text.includes('feels like')) {
          // Buscar números con grados en el mismo elemento o cercano
          const tempMatch = $(this).text().match(/(\d+°)/);
          if (tempMatch) {
            sensacionTermica = tempMatch[1];
            return false;
          }
        }
      });
    }

    return {
      temperatura: temperatura || "No encontrada",
      sensacionTermica: sensacionTermica || "No encontrada",
      ubicacion: "Colima, México",
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    console.error("Error al obtener la temperatura:", error.message);
    return {
      error: "Error al obtener los datos del clima",
      mensaje: error.message
    };
  }
}

// Ruta para obtener la temperatura
app.get('/api/temperatura', async (req, res) => {
  const data = await obtenerTemperatura();
  res.json(data);
});

// Ruta principal que sirve el HTML
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log('Para probar la API: http://localhost:3000/api/temperatura');
});