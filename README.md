# CityAlert 🏙️

**"La ciudad habla. ¿La estás escuchando?"**

CityAlert es una aplicación web cívica que utiliza inteligencia artificial para detectar y reportar problemas de infraestructura urbana. Los ciudadanos pueden fotografiar incidencias como huecos en vías, basura acumulada o luminarias dañadas, y el sistema genera reportes geolocalizados para las autoridades municipales.

---

## Tecnologías

| Capa | Tecnología |
|------|------------|
| Frontend | React 18 + TypeScript |
| Build | Vite 5 |
| Estilos | Tailwind CSS 3 |
| Iconos | Lucide React |
| Backend/DB | Supabase (PostgreSQL + Auth) |

## Características

- **Detección con IA** — Sube una foto y el sistema clasifica automáticamente el problema urbano
- **Geolocalización** — Los reportes incluyen coordenadas GPS y ubicación de la ciudad
- **Nivel de severidad** — Clasificación automática (Alta / Media / Baja)
- **Métricas de impacto** — Contadores animados de reportes enviados, ciudades activas y precisión de IA
- **Diseño responsivo** — Interfaz mobile-first con tipografía fluida y animaciones suaves

## Secciones de la app

1. **Hero** — Landing con gradiente animado y CTA
2. **Problemática** — Tarjetas con los 3 principales problemas urbanos
3. **¿Cómo funciona?** — Flujo de 3 pasos: foto → IA detecta → reporte geolocalizado
4. **Demo interactivo** — Carga de imagen con simulación de análisis IA
5. **Métricas de impacto** — +1,200 reportes, 34 ciudades activas, 98% precisión
6. **Footer** — Marca y copyright

## Inicio rápido

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

La app estará disponible en `http://localhost:5173`

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | Ejecutar ESLint |

## Estructura del proyecto

```
src/
├── App.tsx          # Componente principal (Hero, Demo, Métricas, etc.)
├── main.tsx         # Entry point de React
├── index.css        # Estilos globales, animaciones y variables CSS
└── vite-env.d.ts    # Definiciones de tipos Vite
```

## Paleta de colores

| Color | Hex | Uso |
|-------|-----|-----|
| Negro | `#000000` | Fondos principales |
| Oscuro | `#001f36` | Fondos secundarios |
| Teal | `#1c5560` | Acentos |
| Sage | `#79ae92` | Elementos interactivos |
| Crema | `#fbffcd` | Texto claro y highlights |

**Tipografía:** Syne (encabezados) + DM Sans (cuerpo)

## Estado actual

Este es un **prototipo funcional** con:

- ✅ UI completa con animaciones e interacciones
- ✅ Simulación de análisis con IA (datos mock)
- ✅ Diseño responsivo
- ⬜ Integración real con backend (Supabase listo para conectar)
- ⬜ Autenticación de usuarios
- ⬜ Integración con mapas
- ⬜ Modelo de ML real para detección
