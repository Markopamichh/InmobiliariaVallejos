# Próximos Pasos - Inmobiliaria Vallejos

## ✅ Completado - FASE 1: Setup Inicial

He creado la estructura completa del proyecto con:

### Estructura del Proyecto
```
InmobiliariaVallejos/
├── package.json                  ✅ Configuración del monorepo
├── pnpm-workspace.yaml          ✅ Workspace de pnpm
├── .gitignore                    ✅ Archivos a ignorar
├── README.md                     ✅ Documentación principal
│
├── apps/
│   ├── backend/                  ✅ Strapi CMS configurado
│   │   ├── config/
│   │   │   ├── database.ts      ✅ Conexión a Supabase
│   │   │   ├── server.ts        ✅ Config del servidor
│   │   │   ├── admin.ts         ✅ Config del admin panel
│   │   │   └── middlewares.ts   ✅ CORS y seguridad
│   │   ├── src/
│   │   ├── package.json         ✅
│   │   ├── tsconfig.json        ✅
│   │   └── .env.example         ✅
│   │
│   └── frontend/                 ✅ Astro configurado
│       ├── src/
│       │   ├── components/
│       │   ├── layouts/
│       │   ├── pages/
│       │   ├── lib/
│       │   ├── types/
│       │   └── env.d.ts         ✅
│       ├── public/
│       ├── astro.config.mjs     ✅
│       ├── tailwind.config.mjs  ✅
│       ├── tsconfig.json        ✅
│       ├── package.json         ✅
│       └── .env.example         ✅
│
└── docs/
    └── PROXIMOS-PASOS.md        ✅ Este archivo
```

## 🚀 Próximos Pasos a Seguir

### Paso 1: Configurar Supabase (REQUERIDO)

Antes de continuar, necesitas crear y configurar tu base de datos en Supabase:

1. **Ir a Supabase Dashboard**: https://supabase.com/dashboard
2. **Crear un nuevo proyecto**:
   - Nombre: Inmobiliaria Vallejos
   - Database Password: (guárda

lo, lo necesitarás)
   - Región: elegir la más cercana

3. **Obtener las credenciales**:
   - Ve a: Project Settings > Database
   - Copia el "Connection String" (URI)
   - Formato: `postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres`

4. **Configurar Storage** (para imágenes):
   - Ve a: Storage > Create bucket
   - Nombre: `property-images`
   - Public bucket: ✅ Sí
   - Allowed MIME types: `image/*`

### Paso 2: Instalar Dependencias

```bash
# En el directorio raíz del proyecto
cd C:\Users\Administrator\OneDrive\Escritorio\FACULTAD\InmobiliariaVallejos

# Instalar todas las dependencias del monorepo
pnpm install
```

### Paso 3: Configurar Variables de Entorno

#### Backend (.env)
```bash
# Copiar el archivo de ejemplo
cd apps\backend
copy .env.example .env

# Editar el archivo .env con tus valores:
# - DATABASE_URL: pegar la connection string de Supabase
# - APP_KEYS, JWT_SECRET, etc: generar valores aleatorios
```

**Generar secrets (opcional, Strapi los genera automáticamente en el primer inicio)**:
```bash
# Puedes usar este comando de Node.js para generar secrets
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"
```

#### Frontend (.env)
```bash
cd apps\frontend
copy .env.example .env

# Editar el archivo .env con tus valores:
# - PUBLIC_WHATSAPP_NUMBER: tu número de WhatsApp en formato internacional
#   Ejemplo: +5491112345678
```

### Paso 4: Iniciar Strapi por Primera Vez

```bash
# En el directorio del backend
cd apps\backend
pnpm develop
```

**Qué esperar**:
- Strapi iniciará y generará automáticamente las claves secretas si no existen
- Se conectará a Supabase
- Creará las tablas necesarias en la base de datos
- Abrirá http://localhost:1337/admin en tu navegador
- Te pedirá crear el usuario administrador

**Crear usuario admin**:
- Nombre: Tu nombre
- Email: tu email
- Password: crear una contraseña segura
- Confirmar password

### Paso 5: Crear Collection Types en Strapi

Una vez que hayas iniciado sesión en Strapi Admin, necesitas crear los Collection Types:

#### 5.1 PropertyType (Tipo de Propiedad)

1. Ir a: Content-Type Builder (panel izquierdo)
2. Click en "Create new collection type"
3. Display name: `Property Type`
4. Agregar campos:
   - **name** (Text): required, unique
   - **slug** (UID): attached to name
   - **icon** (Text): optional

#### 5.2 Location (Ubicación)

1. Create new collection type
2. Display name: `Location`
3. Agregar campos:
   - **city** (Text): required
   - **province** (Text): required
   - **slug** (UID): attached to city

#### 5.3 Amenity (Amenidades)

1. Create new collection type
2. Display name: `Amenity`
3. Agregar campos:
   - **name** (Text): required, unique
   - **slug** (UID): attached to name
   - **icon** (Text): optional

#### 5.4 Component: SEO (Shared)

1. Ir a: Content-Type Builder > Components
2. Click "Create new component"
3. Category: `shared`
4. Name: `seo`
5. Agregar campos:
   - **metaTitle** (Text): max 60
   - **metaDescription** (Text): max 160
   - **keywords** (Text)
   - **metaRobots** (Text)
   - **metaImage** (Media): single, images

#### 5.5 Property (Propiedad) - El principal

1. Create new collection type
2. Display name: `Property`
3. Agregar TODOS estos campos:

**Información básica**:
- **title** (Text): required, max 255
- **slug** (UID): attached to title, required
- **description** (Rich text): required
- **shortDescription** (Text): max 300

**Precio**:
- **price** (Decimal): required
- **currency** (Enumeration): ARS, USD (default: ARS)
- **transactionType** (Enumeration): venta, alquiler, alquiler-temporal (required)
- **expenses** (Decimal)

**Relaciones**:
- **propertyType** (Relation): Property (many) to PropertyType (one)
- **location** (Relation): Property (many) to Location (one)
- **amenities** (Relation): Property (many) to Amenity (many)

**Ubicación**:
- **address** (Text): required
- **neighborhood** (Text)
- **latitude** (Decimal)
- **longitude** (Decimal)

**Características**:
- **totalArea** (Decimal): required
- **coveredArea** (Decimal)
- **rooms** (Integer): min 0
- **bedrooms** (Integer): min 0
- **bathrooms** (Decimal): min 0
- **garages** (Integer): min 0
- **floors** (Integer)
- **yearBuilt** (Integer)

**Imágenes**:
- **mainImage** (Media): single, required, images only
- **images** (Media): multiple, required, images only
- **virtualTourUrl** (Text): URL format

**Estado**:
- **status** (Enumeration): disponible, reservado, vendido, alquilado (default: disponible)
- **featured** (Boolean): default false
- **priority** (Integer): default 0

**SEO**:
- **seo** (Component): shared.seo, non-repeatable

#### 5.6 Configurar Permisos

1. Ir a: Settings > Users & Permissions Plugin > Roles
2. Click en "Public":
   - Property: find ✅, findOne ✅
   - PropertyType: find ✅, findOne ✅
   - Location: find ✅, findOne ✅
   - Amenity: find ✅, findOne ✅
   - Save

### Paso 6: Poblar Datos Iniciales

En el panel de Strapi Admin:

#### PropertyTypes
Ir a: Content Manager > Property Type > Create new entry

Crear estas entradas:
- Casa
- Departamento
- Terreno
- Local Comercial
- Oficina
- Quinta
- PH

#### Locations
Crear las ciudades donde operan (ejemplo):
- Córdoba, Córdoba
- Villa Carlos Paz, Córdoba
- Alta Gracia, Córdoba

#### Amenities
Crear las amenidades comunes:
- Piscina
- Gimnasio
- SUM
- Parrilla
- Seguridad 24hs
- Aire Acondicionado
- Calefacción
- Cochera Cubierta
- Jardín
- Balcón

#### Properties (opcional)
Crear 2-3 propiedades de prueba para testear el frontend

### Paso 7: Verificar la API de Strapi

Una vez creados los datos, verificar que la API funciona:

```bash
# En el navegador o Postman:
http://localhost:1337/api/properties?populate=*
http://localhost:1337/api/property-types
http://localhost:1337/api/locations
http://localhost:1337/api/amenities
```

Deberías ver JSON con los datos que creaste.

## 📋 Estado Actual de las Tareas

- [x] FASE 1: Setup Inicial - Estructura del monorepo
- [x] FASE 1: Configurar Strapi Backend
- [x] FASE 1: Configurar Astro Frontend
- [ ] FASE 2: Crear Collection Types en Strapi ← **ESTÁS AQUÍ**
- [ ] FASE 3: Crear cliente API y TypeScript types
- [ ] FASE 4-6: Desarrollar componentes y páginas
- [ ] FASE 7: Integración WhatsApp
- [ ] FASE 8-9: Utilidades, SEO y optimización

## 🆘 Solución de Problemas

### Error: No se puede conectar a Supabase
- Verifica que la DATABASE_URL esté correcta en `apps/backend/.env`
- Verifica que el password en la URL esté correcto
- Verifica que tu IP esté permitida en Supabase (por defecto permite todas)

### Error: Módulo no encontrado
```bash
# Reinstalar dependencias
rm -rf node_modules
pnpm install
```

### Error: Puerto 1337 ocupado
```bash
# En Windows, encontrar el proceso:
netstat -ano | findstr :1337
# Matar el proceso (reemplazar PID):
taskkill /PID [numero] /F
```

### Error al instalar dependencias en Windows
- Asegúrate de tener Python instalado (requerido por better-sqlite3)
- Considera usar WSL2 si tienes problemas persistentes

## 📚 Recursos Útiles

- **Strapi Docs**: https://docs.strapi.io
- **Astro Docs**: https://docs.astro.build
- **Supabase Docs**: https://supabase.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

## ⏭️ Después de completar la FASE 2

Una vez que hayas:
1. ✅ Configurado Supabase
2. ✅ Instalado dependencias con `pnpm install`
3. ✅ Configurado las variables de entorno
4. ✅ Iniciado Strapi y creado el admin
5. ✅ Creado todos los Collection Types
6. ✅ Poblado datos iniciales
7. ✅ Verificado que la API funciona

**Avísame** y continuaré con la FASE 3: Crear el cliente API y los TypeScript types para el frontend.

Desde ahí en adelante, el desarrollo será más rápido porque solo estaremos creando componentes y páginas de Astro.

---

**¿Necesitas ayuda con algún paso?** Solo pregúntame y te guío paso a paso.
