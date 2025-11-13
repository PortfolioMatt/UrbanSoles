# UrbanSoles 👟

Una aplicación moderna de comercio electrónico especializada en calzado urbano, desarrollada con React, TypeScript y Vite. Puede visitar el sitio desplegado en [urban-soles.netlify.app](urban-soles.netlify.app)

## 📋 Descripción

UrbanSoles es una tienda en línea completa que ofrece una experiencia de compra fluida para calzado urbano. La aplicación incluye gestión de usuarios, carrito de compras, procesamiento de pedidos, y un sistema completo de perfil de usuario con direcciones y métodos de pago.

## ✨ Características

### Funcionalidades Principales

- 🔐 **Autenticación de Usuarios**
  - Registro e inicio de sesión
  - Gestión de sesiones
  - Perfiles de usuario personalizados

- 🛍️ **Catálogo de Productos**
  - Visualización de productos con múltiples imágenes
  - Filtrado por categorías (Running, Lifestyle, Formal, Athletic, Casual)
  - Selección de tallas
  - Descripciones detalladas

- 🛒 **Carrito de Compras**
  - Agregar/eliminar productos
  - Ajuste de cantidades
  - Cálculo automático de totales
  - Persistencia del carrito

- 📦 **Gestión de Pedidos**
  - Creación de órdenes
  - Seguimiento de estado (preparando, listo para recoger, en camino, completado)
  - Historial de pedidos
  - Opciones de entrega: recogida en tienda o envío a domicilio

- 👤 **Perfil de Usuario**
  - Información personal editable
  - Gestión de direcciones múltiples
  - Gestión de métodos de pago
  - Dirección y método de pago predeterminados

- 🔔 **Sistema de Notificaciones**
  - Notificaciones en tiempo real
  - Tipos: éxito, error, información, advertencia
  - Auto-cierre configurable

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18.3.1** - Biblioteca de interfaz de usuario
- **TypeScript 5.5.3** - Superset de JavaScript con tipado estático
- **Vite 5.4.2** - Herramienta de construcción y desarrollo
- **Tailwind CSS 3.4.1** - Framework de CSS utility-first
- **Lucide React 0.344.0** - Biblioteca de iconos

### Herramientas de Desarrollo
- **ESLint 9.9.1** - Linter para código JavaScript/TypeScript
- **PostCSS 8.4.35** - Transformador de CSS
- **Autoprefixer 10.4.18** - Plugin de PostCSS para prefijos de navegador

## 📁 Estructura del Proyecto

```
UrbanSoles/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/        # Componentes de React
│   │   ├── AddressesPage.tsx        # Gestión de direcciones
│   │   ├── AuthPage.tsx             # Autenticación
│   │   ├── CartPage.tsx             # Carrito de compras
│   │   ├── CheckoutPage.tsx         # Proceso de pago
│   │   ├── HomePage.tsx             # Página principal
│   │   ├── Navigation.tsx           # Barra de navegación
│   │   ├── NotificationSystem.tsx   # Sistema de notificaciones
│   │   ├── OrdersPage.tsx           # Historial de pedidos
│   │   ├── PasswordInput.tsx        # Input de contraseña
│   │   ├── PaymentMethodsPage.tsx   # Métodos de pago
│   │   ├── ProductsPage.tsx         # Catálogo de productos
│   │   ├── ProfilePage.tsx          # Perfil de usuario
│   │   ├── UserInfoPage.tsx         # Información personal
│   │   └── UserSidePanel.tsx        # Panel lateral de usuario
│   ├── context/
│   │   └── AppContext.tsx           # Context API para estado global
│   ├── hooks/
│   │   └── useNotification.ts       # Hook personalizado para notificaciones
│   ├── types/
│   │   └── index.ts                 # Definiciones de TypeScript
│   ├── App.tsx            # Componente principal
│   ├── main.tsx           # Punto de entrada
│   └── index.css          # Estilos globales
├── eslint.config.js       # Configuración de ESLint
├── index.html             # HTML principal
├── package.json           # Dependencias y scripts
├── postcss.config.js      # Configuración de PostCSS
├── tailwind.config.js     # Configuración de Tailwind
├── tsconfig.json          # Configuración de TypeScript
├── vite.config.ts         # Configuración de Vite
└── README.md              # Este archivo
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/PortfolioMatt/UrbanSoles.git
cd UrbanSoles
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
La aplicación estará disponible en `http://localhost:5173`

## 📜 Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview

# Ejecutar linter
npm run lint
```

## 📊 Tipos de Datos

### Usuario (User)
```typescript
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
}
```

### Producto (Product)
```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  sizes: string[];
  category: string;
  brand: string;
}
```

### Pedido (Order)
```typescript
interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  deliveryMethod: 'pickup' | 'delivery';
  deliveryAddress?: Address;
  status: 'preparing' | 'ready_for_pickup' | 'on_the_way' | 'completed';
  orderDate: string;
  estimatedDate?: string;
}
```

## 🎨 Características de Diseño

- **Diseño Responsivo**: Optimizado para dispositivos móviles, tabletas y escritorio
- **UI Moderna**: Interfaz limpia y minimalista con Tailwind CSS
- **Experiencia de Usuario**: Navegación intuitiva y fluida
- **Feedback Visual**: Notificaciones y estados de carga claros

## 🔐 Seguridad

- Validación de formularios
- Gestión segura de contraseñas (en desarrollo - implementar hashing)
- Validación de datos de entrada
- Protección de rutas autenticadas

## 📱 Páginas Principales

1. **Home** - Página de bienvenida con productos destacados
2. **Products** - Catálogo completo con filtros
3. **Cart** - Resumen del carrito de compras
4. **Checkout** - Proceso de finalización de compra
5. **Orders** - Historial y seguimiento de pedidos
6. **Profile** - Gestión de perfil de usuario
7. **User Info** - Edición de información personal
8. **Addresses** - Gestión de direcciones de envío
9. **Payment Methods** - Gestión de métodos de pago

## 🚧 Roadmap

- [ ] Integración con API backend real
- [ ] Pasarela de pago (Stripe/PayPal)
- [ ] Sistema de reseñas y valoraciones
- [ ] Lista de deseos
- [ ] Búsqueda avanzada de productos
- [ ] Filtros adicionales (precio, marca, color)
- [ ] Soporte multiidioma
- [ ] Modo oscuro
- [ ] Notificaciones push
- [ ] Sistema de cupones y descuentos

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 👨‍💻 Autor

**Portfolio Matt**
- GitHub: [@PortfolioMatt](https://github.com/PortfolioMatt)

---
