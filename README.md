# Tuki-FoodStore Frontend 🎨

Interfaz de usuario moderna y reactiva desarrollada con **React** y **TypeScript**. Esta aplicación funciona como una **SPA (Single Page Application)** que consume la API de Tuki-FoodStore, ofreciendo una experiencia fluida para la gestión de productos, inventario y menús.

## 🛠️ Tecnologías Utilizadas

* **Framework:** React (Vite).
* **Lenguaje:** TypeScript (Tipado estricto).
* **Estilos:** Tailwind CSS 4 (Utility-first CSS).
* **Estado del Servidor:** TanStack Query (React Query) para caché y sincronización.
* **Navegación:** React Router Dom con rutas dinámicas.

## 📂 Arquitectura de Componentes

El frontend está modularizado para maximizar la reutilización:
* `api/`: Acciones de comunicación con el backend.
* `components/ui/`: Componentes visuales genéricos (Botones, Modales, Cards).
* `components/data/`: Componentes con lógica de datos (RelationLists, QueryWrappers).
* `components/forms/`: Formularios desacoplados de las páginas para mayor mantenibilidad.
* `hooks/`: Custom hooks como `useForm` para la gestión profesional de estados locales.

## 🌟 Características Principales

* **Sincronización Automática:** Uso de `invalidateQueries` para refrescar la interfaz tras creaciones o eliminaciones sin recargar la página.
* **Feedback Visual:** Gestión centralizada de estados de carga y error mediante el componente `QueryWrapper`.
* **Rutas Dinámicas:** Navegación profunda entre productos, categorías e ingredientes mediante `useParams`.
* **Responsive Design:** Interfaz adaptativa construida íntegramente con clases de Tailwind.

## 🚀 Instalación y Uso

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/tu-usuario/FoodStore-Frontend.git](https://github.com/tu-usuario/FoodStore-Frontend.git)
    ```
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Iniciar entorno de desarrollo:**
    ```bash
    npm run dev
    ```