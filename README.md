# Numerical Analysis Dashboard:

Next.js InterfaceEsta es la plataforma de visualización interactiva desarrollada para el análisis y representación de resultados del motor de cálculo de Análisis Numérico. El frontend utiliza Next.js 16 para ofrecer una experiencia de usuario fluida, permitiendo la interacción con modelos matemáticos complejos en tiempo real.

# Propósito

Visualizar de manera intuitiva los resultados generados por el backend de FastAPI, facilitando la interpretación de datos científicos.

# Tecnologías Utilizadas

TecnologíaFunciónNext.js 16
Framework React con App Router para alto rendimiento.
TypeScriptTipado estático para garantizar la robustez del código.
Tailwind CSSDiseño responsivo y estética de dashboard profesional.
Lucide IconsIconografía minimalista para mejorar la navegación.

# Requisitos Previos

Node.js: Se requiere la versión LTS (Long Term Support). Puedes descargarla en nodejs.org.

# Backend Activo:

Este frontend es una interfaz de consumo. Es obligatorio tener el servidor de FastAPI corriendo en segundo plano para que las peticiones de cálculo sean procesadas.

# Instalación y Configuración

1. Preparación del Entorno
   Si es la primera vez que vas a ejecutar el proyecto, sitúate en la carpeta raíz (donde se encuentra el archivo package.json) y ejecuta el siguiente comando para instalar las dependencias de forma segura:

npm install --force

2. Ejecución en Desarrollo
   Para levantar el servidor local y visualizar la aplicación, utiliza:

next dev

3. Acceso a la Plataforma
   Una vez que el servicio esté activo, abre tu navegador e ingresa a:

http://localhost:3000

# Nota de Integración:

Asegúrate de que el backend esté escuchando en el puerto configurado (habitualmente localhost:8000) para que el frontend pueda despachar las solicitudes de cálculo.

# Autor

Diego F. Danelone
Analista Universitario de Sistemas (UTN FRSF)
Abogado (UNL)
