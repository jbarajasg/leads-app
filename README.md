# 🚀 Leads Manager App — Prueba Técnica Frontend

Aplicación frontend para la gestión de leads, visualización de estadísticas y generación de un resumen inteligente, desarrollada como parte de la prueba técnica para One Million Copy SAS.

---

# 📌 Descripción

Esta aplicación permite:

- Gestionar leads (crear, editar, eliminar, visualizar)
- Filtrar y buscar leads fácilmente
- Analizar métricas clave en un dashboard
- Generar un resumen inteligente basado en los datos

El enfoque principal fue construir una interfaz clara, mantenible y con una buena experiencia de usuario.

---

# 🛠️ Tecnologías utilizadas

### Frontend

- React + Vite
- TypeScript
- Tailwind CSS

### Estado y datos

- Zustand → manejo de estado global simple y eficiente

### Formularios y validación

- React Hook Form → manejo de formularios
- Zod → validaciones tipadas

---

# 🧱 Arquitectura

Se utilizó una arquitectura modular con separación por capas:

```
src/
 ├── components/   → UI reutilizable
 ├── pages/        → vistas principales
 ├── store/        → estado global (Zustand)
 ├── utils/        → lógica (filtros, stats, AI)
 ├── types/        → modelos de datos
 ├── mocks/        → datos simulados
```

Esto permite:

- Escalabilidad
- Mantenibilidad
- Separación clara de responsabilidades

---

# ⚙️ Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPO>
cd leads-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar el proyecto

```bash
npm run dev
```

La app estará disponible en:

```
http://localhost:5173
```

---

# 🧪 Cómo probar la aplicación

### Leads

- Crear un nuevo lead
- Editar un lead existente
- Eliminar leads
- Buscar por nombre o email
- Filtrar por fuente y fecha
- Navegar entre páginas

### Dashboard

- Ver métricas:
  - Total de leads
  - Promedio de presupuesto
  - Leads por fuente
  - Leads últimos 7 días

### AI Summary

- Generar resumen inteligente
- Ver análisis, fuente principal y recomendaciones

---

# 📊 Fuente de datos

Se utilizaron **datos mock locales** (`/mocks/leads.json`).

✔ Incluye más de 10 leads
✔ Simula comportamiento real
✔ Permite calcular métricas y probar funcionalidades

---

# 🤖 AI Summary

El módulo de AI Summary simula la integración con un modelo de inteligencia artificial:

- Genera insights a partir de los datos
- Incluye estado de carga
- Presenta resultados estructurados

Esto permite demostrar el diseño de la experiencia sin depender de APIs externas.

---

# 🎯 Decisiones técnicas

- Zustand en lugar de Context → más simple y escalable
- Zod para validación → tipado seguro y consistente
- Tailwind → rapidez en UI y consistencia visual
- Mock de datos → enfoque 100% frontend sin backend

---

# ✨ Funcionalidades implementadas

### Parte 1 — Leads

- Listado de leads
- Búsqueda
- Filtros
- Paginación
- CRUD completo
- Estados: vacío

### Parte 2 — Dashboard

- Métricas clave
- Visualización clara

### Parte 3 — AI Summary

- Generación de resumen
- Simulación de IA
- Manejo de estados

### Parte 4 — Experiencia

- UI limpia
- Componentes reutilizables
- Flujo intuitivo

---

# 🚀 Posibles mejoras

- Integración con API real
- Tests automatizados
- Persistencia en localStorage
- Modo oscuro
- Gráficas más avanzadas

---

# 👨‍💻 Autor

Desarrollado por: **Jesus Barajas**

---

# 📩 Notas finales

Se priorizó:

- Claridad en la experiencia
- Código mantenible
- Buenas prácticas frontend

La aplicación cumple con todos los requisitos obligatorios de la prueba técnica.

---
