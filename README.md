# Inmobiliaria Vallejos

Plataforma web para gestión y visualización de propiedades inmobiliarias.

## Stack Tecnológico

- **Frontend:** Astro 4.x + Tailwind CSS
- **Backend/CMS:** Strapi 4.x
- **Base de Datos:** PostgreSQL (Supabase)
- **Deployment:** Vercel (Frontend) + Railway (Backend)

## Estructura del Proyecto

```
InmobiliariaVallejos/
├── apps/
│   ├── frontend/    # Astro application
│   └── backend/     # Strapi CMS
└── docs/            # Documentation
```

## Desarrollo Local

### Requisitos Previos

- Node.js 18+
- pnpm 8+
- Cuenta en Supabase (para PostgreSQL)

### Instalación

1. Clonar repositorio:
```bash
cd InmobiliariaVallejos
```

2. Instalar dependencias:
```bash
pnpm install
```

3. Configurar variables de entorno:
```bash
# Backend
cp apps/backend/.env.example apps/backend/.env
# Editar apps/backend/.env con tus credenciales de Supabase

# Frontend
cp apps/frontend/.env.example apps/frontend/.env
# Editar apps/frontend/.env con la URL de Strapi y número de WhatsApp
```

4. Iniciar Strapi (en una terminal):
```bash
pnpm dev:backend
```

5. Iniciar Astro (en otra terminal):
```bash
pnpm dev:frontend
```

### URLs de Desarrollo

- Frontend: http://localhost:4321
- Strapi Admin: http://localhost:1337/admin
- Strapi API: http://localhost:1337/api

## Scripts Disponibles

```bash
# Frontend
pnpm dev:frontend      # Servidor de desarrollo
pnpm build:frontend    # Build para producción
pnpm preview:frontend  # Preview de build

# Backend
pnpm dev:backend       # Servidor de desarrollo con auto-reload
pnpm build:backend     # Build para producción
```

## Próximos Pasos

1. Configurar tu proyecto en Supabase
2. Configurar las variables de entorno en ambas apps
3. Iniciar Strapi y crear el usuario administrador
4. Crear los Collection Types según la documentación
5. Iniciar el desarrollo del frontend

## Documentación

Ver el archivo de plan en `.claude/plans/` para detalles completos de la implementación.

## Licencia

Privado - Inmobiliaria Vallejos
