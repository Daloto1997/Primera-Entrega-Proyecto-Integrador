# Finz+ - Sistema de Gestión Financiera

Una aplicación web completa para la gestión financiera personal desarrollada con HTML, CSS, Bootstrap y JavaScript vanilla.

## 🌟 Características Principales

### 🔐 Sistema de Autenticación
- **Login seguro** con credenciales de demostración
- **Registro de usuarios** en 4 pasos con validaciones
- **Recuperación de contraseña** simulada
- **Preguntas de seguridad** para protección adicional

### 📊 Dashboard Financiero
- **Resumen financiero** con tarjetas de estadísticas
- **Alertas inteligentes** automáticas basadas en tus datos
- **Navegación intuitiva** entre secciones
- **Diseño responsive** para todos los dispositivos

### 💰 Gestión de Transacciones
- **Agregar transacciones** (ingresos y gastos)
- **Categorización automática**
- **Filtrado avanzado** por múltiples criterios
- **Vista previa** antes de guardar
- **Historial completo** con detalles

### 🎯 Metas de Ahorro
- **Crear y seguir metas financieras**
- **Seguimiento de progreso** con barras visuales
- **Alertas de fechas límite**
- **Metas completadas** automáticamente detectadas

### 📊 Presupuestos
- **Establecer límites** por categoría
- **Alertas de excedente** automático
- **Visualización de porcentajes**
- **Control de gastos** en tiempo real

### 🔔 Alertas Inteligentes
- **Presupuestos excedidos** (>100%)
- **Presupuestos casi agotados** (>80%)
- **Metas de ahorro** completadas o próximas a vencer
- **Transacciones inusuales** (gastos grandes)
- **Análisis de tasa de ahorro**

## 🚀 Cómo Usar

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para CDN de Bootstrap)

### Instalación
1. **Descarga los archivos** del proyecto
2. **Abre el archivo `index.html`** en tu navegador
3. ¡Listo! No requiere instalación ni configuración

### Acceso Demo
- **Usuario**: `finz+`
- **Contraseña**: `admin123`

### Registro de Nuevo Usuario
1. Haz clic en "**Crear cuenta nueva**"
2. Completa el formulario en 4 pasos:
   - 📝 Paso 1: Información personal
   - 🔒 Paso 2: Seguridad de cuenta
   - 🎯 Paso 3: Metas financieras
   - ✅ Paso 4: Confirmación
3. Tu cuenta se creará automáticamente

## 📱 Estructura del Proyecto

```
finz-plus-html/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos personalizados
├── js/
│   └── app.js          # Lógica de la aplicación
└── README.md           # Este archivo
```

## 🎨 Tecnologías Utilizadas

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con variables y animaciones
- **Bootstrap 5.3** - Framework CSS responsivo
- **Bootstrap Icons** - Biblioteca de iconos
- **JavaScript ES6+** - Lógica de la aplicación

### Características Técnicas
- **Diseño responsive** (Mobile-first)
- **Animaciones CSS** suaves
- **Validación de formularios** en tiempo real
- **Almacenamiento en memoria** (simulación de base de datos)
- **Componentes modales** reutilizables
- **Sistema de notificaciones** (toasts)

## 🔧 Funcionalidades Detalladas

### Sistema de Login
- ✅ Validación de credenciales
- ✅ Indicadores de carga
- ✅ Manejo de errores
- ✅ Recordar usuario (simulado)

### Proceso de Registro
- ✅ Validación en tiempo real
- ✅ Indicadores de progreso
- ✅ Navegación entre pasos
- ✅ Requisitos de contraseña seguros
- ✅ Selección de metas financieras
- ✅ Resumen antes de confirmar

### Dashboard Principal
- ✅ Tarjetas de resumen con gradientes
- ✅ Navegación por pestañas
- ✅ Actualización en tiempo real
- ✅ Diseño intuitivo

### Gestión de Transacciones
- ✅ Formulario con validación
- ✅ Vista previa en vivo
- ✅ Categorías predefinidas
- ✅ Tipos (ingreso/gasto)
- ✅ Notas opcionales

### Sistema de Filtros
- ✅ Búsqueda por descripción
- ✅ Filtro por tipo y categoría
- ✅ Rango de fechas (predefinido y personalizado)
- ✅ Rango de montos
- ✅ Filtros activos visibles
- ✅ Eliminación individual de filtros

### Alertas Inteligentes
- ✅ Generación automática basada en datos
- ✅ Diferentes niveles (error, warning, success, info)
- ✅ Posibilidad de marcar como leídas
- ✅ Posibilidad de descartar
- ✅ Indicadores visuales de cantidad

## 🎯 Datos de Ejemplo

La aplicación incluye datos preconfigurados para demostración:

### Transacciones
- Supermercado: -$85.50
- Salario: +$2,500.00
- Gasolina: -$45.00
- Compra laptop: -$1,200.00
- Restaurante: -$150.00

### Presupuestos
- Alimentación: $600 (gastado: $580)
- Transporte: $300 (gastado: $320) ⚠️ Excedido
- Vivienda: $1,200 (gastado: $1,200)
- Tecnología: $200 (gastado: $1,250) 🚨 Muy excedido

### Metas de Ahorro
- Fondo de emergencia: $5,000 (actual: $3,200)
- Vacaciones 2024: $3,000 (actual: $3,000) ✅ Completada
- Nuevo Laptop: $1,500 (actual: $1,500) ✅ Completada
- Curso de inglés: $800 (actual: $200)

## 🌟 Aspectos Destacados

### Diseño UX/UI
- **Interfaz moderna** y profesional
- **Colores consistentes** con la marca Finz+
- **Animaciones suaves** y microinteracciones
- **Feedback visual** inmediato
- **Diseño accesible** y semántico

### Experiencia de Usuario
- **Flujo intuitivo** de registro a uso
- **Guías visuales** en cada paso
- **Mensajes de error** claros y útiles
- **Indicadores de progreso** visibles
- **Respuesta rápida** a interacciones

### Código Calidad
- **JavaScript modular** y organizado
- **CSS con variables** para mantenibilidad
- **Comentarios descriptivos**
- **Nomenclatura consistente**
- **Buenas prácticas** de desarrollo

## 🔮 Posibles Mejoras Futuras

### Funcionalidades
- [ ] Conexión con API real
- [ ] Base de datos persistente
- [ ] Gráficos y estadísticas avanzadas
- [ ] Exportación de datos (PDF, Excel)
- [ ] Sincronización con bancos
- [ ] Notificaciones push

### Técnicas
- [ ] Progressive Web App (PWA)
- [ ] Service Workers para offline
- [ ] Testing automatizado
- [ ] Optimización de rendimiento
- [ ] Internacionalización (i18n)

## 📱 Compatibilidad

### Navegadores Soportados
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Dispositivos
- ✅ Desktop (1920x1080+)
- ✅ Laptop (1366x768+)
- ✅ Tablet (768px+)
- ✅ Mobile (320px+)

## 🤝 Contribución

Este es un proyecto de demostración educativa. Siéntete libre de:
- 📚 Usarlo para aprender
- 🔧 Modificarlo para tus necesidades
- 🎨 Personalizar el diseño
- 💡 Proponer mejoras

## 📄 Licencia

Este proyecto es para fines educativos y de demostración. Puedes usarlo y modificarlo libremente.

## 📞 Soporte

Si tienes preguntas o necesitas ayuda:
- Revisa este archivo README
- Explora el código comentado
- Prueba las funcionalidades en el navegador

---

**¡Desarrollado con ❤️ para la comunidad de desarrolladores!**

*Finz+ - Tu aliado financiero inteligente*