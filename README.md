# Gestión de Agentes IA 🤖

[![Angular](https://img.shields.io/badge/Angular-v20-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Una aplicación SPA moderna construida con Angular 20 para la gestión y administración de agentes de Inteligencia Artificial y sus cursos de capacitación asociados. La aplicación utiliza datos simulados y ofrece una interfaz de usuario intuitiva y responsiva.

## 🚀 Características

-   **Gestión de Agentes:** Crear, visualizar, editar y eliminar agentes de IA.
-   **Gestión de Cursos:** Asignar y administrar cursos de capacitación para cada agente.
-   **Single Page Application (SPA):** Navegación fluida sin recargas de página.
-   **Componentes Standalone:** Arquitectura moderna de Angular 20 sin el uso de `NgModules`.
-   **Formularios Reactivos:** Manejo robusto y validación de entradas de usuario.
-   **Interfaz con Tailwind CSS:** Diseño moderno, utilitario y completamente responsivo.
-   **Componentes Reutilizables:** Modales y notificaciones (toasts) personalizables.
-   **Datos Simulados:** Funcionalidad completa sin dependencia de APIs externas.

## 🛠️ Stack Tecnológico

-   **Framework:** [Angular](https://angular.io/) (v20)
-   **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
-   **Build Tool:** [Angular CLI](https://github.com/angular/angular-cli)
-   **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
-   **Iconos:** [Heroicons](https://heroicons.com/) (asumiendo su uso común con Tailwind)
-   **Control de Paquetes:** [npm](https://www.npmjs.com/)
-   **Control de Versiones:** [Git](https://git-scm.com/)

## 📦 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado en tu máquina local:

-   **Node.js** (versión 18.13 o superior, compatible con Angular 20). [Descargar aquí](https://nodejs.org/).
-   **npm** (viene incluido con Node.js) o **yarn**.
-   **Angular CLI** (globalmente). Para instalarlo, ejecuta:
    ```bash
    npm install -g @angular/cli@latest
    ```

## ⚙️ Instalación y Configuración

Sigue estos pasos para configurar el proyecto localmente para desarrollo y testing.

1.  **Clonar el repositorio**
    ```bash
    git clone https://github.com/juanes-castano/ia-agents-management.git
    cd ia-agents-management
    ```

2.  **Instalar dependencias**
    Usa npm para instalar todas las dependencias necesarias listadas en el `package.json`.
    ```bash
    npm install
    ```

3.  **Servidor de desarrollo**
    Ejecuta el siguiente comando para iniciar un servidor de desarrollo local.
    ```bash
    ng serve
    ```
    La aplicación se abrirá automáticamente en tu navegador predeterminado en `http://localhost:4200/`.

    **¡Listo!** La aplicación se recargará automáticamente si cambias cualquier archivo fuente.

## 🔨 Comandos de Angular CLI útiles

-   `ng generate component component-name --standalone`: Genera un nuevo componente *standalone*.
-   `ng generate service service-name`: Genera un nuevo servicio.
-   `ng build`: Compila el proyecto para producción. Los artefactos de la compilación se almacenarán en el directorio `dist/`.
-   `ng test`: Ejecuta las pruebas unitarias via [Karma](https://karma-runner.github.io).
-   `ng lint`: Ejecuta el linter para analizar el código y mantener la calidad.
-   `ng e2e`: Ejecuta las pruebas end-to-end (necesita que un servidor `ng serve` esté corriendo primero).

## 🌐 Despliegue (Deployment)

### Construcción para Producción

1.  Ejecuta el comando de build para producción. Esto optimizará y minimizará el código.
    ```bash
    ng build --configuration production
    ```
2.  Una vez completado, todo el contenido necesario para el despliegue estará en la carpeta `dist/ia-agents-management/` (o nombre similar).

### Opciones de Despliegue

Puedes desplegar los contenidos de la carpeta `dist` en cualquier servicio de hosting estático. Los más recomendados para esta SPA son:

-   **Netlify:** Conecta tu repositorio de GitHub para despliegues automáticos con CI/CD. Configura automáticamente las redirecciones SPA.
-   **Vercel:** Similar a Netlify, excelente integración con el ecosistema frontend.
-   **Firebase Hosting:** Ideal para despliegues rápidos y seguros. Usa `firebase init` y luego `firebase deploy`.
-   **GitHub Pages:** Para una demostración rápida. Recuerda que puede requerir el uso de la estrategia de ruteo con hash (`useHash: true`).

**Nota crucial para el despliegue SPA:** Asegúrate de que tu servicio de hosting esté configurado para devolver el archivo `index.html` para todas las rutas que no sean archivos estáticos (`.js`, `.css`, `.png`, etc.). Esto es necesario para que el ruteo de Angular funcione correctamente al recargar la página o acceder a una URL directa.

## 🤝 Contribución

Las contribuciones, issues y feature requests son bienvenidas. Para contribuir:

1.  Haz un Fork del proyecto.
2.  Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`).
3.  Realiza tus cambios y haz commit (`git commit -m 'Add some AmazingFeature'`).
4.  Push a la rama (`git push origin feature/AmazingFeature`).
5.  Abre un Pull Request.

Por favor, asegúrate de que las pruebas se actualizan según corresponda.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

---

## 🆘 Soporte

Si encuentras algún problema (bug) o tienes preguntas sobre el proyecto:

1.  Primero, revisa la [documentación de Angular](https://angular.io/docs) y [Tailwind CSS](https://tailwindcss.com/docs).
2.  Busca si tu problema ya fue reportado en los [Issues](https://github.com/juanes-castano/ia-agents-management/issues) de GitHub.
3.  Si no encuentras una solución, puedes [abrir un nuevo issue](https://github.com/juanes-castano/ia-agents-management/issues/new/choose) describiendo el problema o la duda.

**¡Disfruta gestionando tus agentes de IA!** 🚀