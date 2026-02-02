# SMART CHANCAY - Frontend

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-06B6D4?logo=tailwindcss&logoColor=white)

Aplicacion web para compra/venta de terrenos en la ZEEP de Chancay.

## Instalacion

```bash
npm install
cp .env.example .env
```

## Desarrollo

```bash
npm run dev
```

> [!NOTE]
> El servidor corre en `http://localhost:5173`. Requiere backend activo en puerto 5000.

## Paginas Disponibles

| Ruta | Descripcion | Acceso |
|------|-------------|--------|
| `/` | Landing page | Publico |
| `/catalogo` | Catalogo de terrenos | Publico |
| `/login` | Inicio de sesion | Publico |
| `/register` | Registro de usuario | Publico |
| `/verificar-email` | Verificacion de email | Publico |
| `/dashboard` | Panel por rol | Autenticado |
| `/mis-terrenos` | Terrenos del vendedor | VENDEDOR |
| `/terrenos/nuevo` | Publicar terreno | VENDEDOR |

## Roles Soportados

- **ADMIN** - Administrador del sistema
- **VENDEDOR** - Propietario de terrenos
- **COMPRADOR** - Empresa/inversor interesado
- **OPERADOR** - Personal CIP supervisor

## Pendiente

- [ ] Pagina detalle de terreno
- [ ] Editar terreno
- [ ] Panel OPERADOR funcional
- [ ] Panel ADMIN funcional
- [ ] Sistema de favoritos
- [ ] Notificaciones en tiempo real

## Estructura

```
src/
├── components/ui/   # shadcn/ui components
├── pages/           # Home, Login, Register, Dashboard, Catalogo, MisTerrenos, NuevoTerreno
├── services/        # api, authService, terrenoService
├── context/         # AuthContext
├── hooks/           # useAuth
└── utils/           # constants
```

> [!TIP]
> Para agregar componentes shadcn/ui: `npx shadcn-ui@latest add [componente]`
