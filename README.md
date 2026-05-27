# Sanbella — Frontend

Sistema web de reservas y gestión de citas para salones de belleza y spas.

---

## Stack tecnológico

| Categoría | Tecnología | Versión |
|---|---|---|
| UI | React | 19 |
| Lenguaje | TypeScript | 6 |
| Build tool | Vite | 8 |
| Estilos | Tailwind CSS | 4 |
| Routing | React Router DOM | 7 |
| Fetching / caché | TanStack Query | 5 |
| Estado global | Zustand | 5 |
| Formularios | React Hook Form | 7 |
| HTTP client | Axios | 1 |
| Calendario | React Day Picker | 10 |
| Fechas | date-fns | 4 |
| Iconos | React Icons (Remix) | 5 |

---

## Cómo iniciar sesión (desarrollo)

El sistema usa credenciales mock mientras no haya backend disponible:

```
Correo:     admin@gmail.com
Contraseña: Admin1234
```

Esto está definido en `src/core/api/auth.ts` bajo el guard `import.meta.env.DEV`. Al conectar el backend real, ese bloque se elimina.

---

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_URL_SANBELLA=http://localhost:3000/api
```

> La variable debe tener el prefijo `VITE_` para que Vite la exponga al cliente.

---

## Comandos

```bash
npm run dev       # Servidor de desarrollo con HMR
npm run build     # Type-check + build de producción
npm run lint      # ESLint
npm run preview   # Preview del build de producción
```

---

## Cómo funciona la aplicación

### Arquitectura de capas

```
views/.../pages
    └── views/.../components       # UI específica de cada vista
            └── views/.../hooks    # Lógica local de la vista
                    └── core/hooks # useQuery / useMutation (TanStack Query)
                            └── core/api   # Funciones Axios por dominio
                                    └── core/api/api.ts  # Instancia Axios base
```

Cada capa solo conoce la capa inmediatamente inferior. Los componentes no llaman a Axios directamente.

### Routing

Definido en `src/app/router/AppRouter.tsx` con `useRoutes`:

| Grupo | Rutas | Descripción |
|---|---|---|
| `PublicRoute` | `/`, `/forgot-password` | Solo sin sesión activa; redirige a `/users` si hay token |
| `ProtectedRoute` | `/users`, `/create-user`, `/edit-user/:id`, `/agenda`, `/change-password` | Requieren token; redirigen a `/` si no hay sesión |
| Público general | `/book`, `/change-password` | Accesibles con o sin sesión |

### Autenticación

- El token JWT se guarda en `localStorage` mediante Zustand `persist` (`src/core/store/authStore.ts`)
- El interceptor de Axios inyecta el header `Authorization: Bearer <token>` en cada request
- Un error `401` en rutas protegidas dispara el logout automático y redirige al login
- La navegación desde el interceptor (fuera de React) se maneja con `NavigationProvider` + una referencia global a `useNavigate`

### Estado global (Zustand)

| Store | Propósito |
|---|---|
| `authStore` | Token de sesión, persistido en localStorage |
| `bookingStore` | Estado del flujo multi-paso de reserva de cita |
| `toastStore` | Cola de notificaciones toast (auto-dismiss 4s) |

### Mocks de desarrollo

Todos los endpoints tienen un guard `if (import.meta.env.DEV)` que retorna datos mock sin llamar al backend. Los mocks se encuentran en `src/shared/mocks/`:

- `users.ts` — lista de usuarios con distintos roles y estados
- `appointments.ts` — citas de hoy, ayer y mañana con distintos estados
- `services.ts` — servicios activos, especialistas por servicio, fechas y horarios disponibles

Al registrar o editar datos en DEV, los cambios se aplican directamente sobre los arrays en memoria, por lo que son visibles en la misma sesión pero se pierden al recargar.

### Flujo de reserva de cita (`/book`)

El flujo es un wizard de 4 pasos gestionado por `bookingStore`:

1. **Servicio** — selección de servicio activo
2. **Horario** — selección de especialista, fecha disponible y slot de hora
3. **Datos del cliente** — si el usuario no tiene sesión, verifica identidad por código de email
4. **Resumen** — confirmación final; al confirmar navega a `/agenda` (autenticado) o muestra pantalla de éxito (invitado)

### Perfiles del sistema

| Perfil | Acceso |
|---|---|
| Administrador | Panel completo: usuarios, agenda, reservas |
| Recepcionista | Agenda: asistencia, anulaciones, reagendas |
| Especialista | Gestión de sus propias citas |
| Cliente | Portal público `/book` sin cuenta requerida |
