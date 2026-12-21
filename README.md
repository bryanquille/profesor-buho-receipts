# 🦉 Profesor Búho - Receipt Generator / Generador de Recibos

![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

**Profesor Búho Receipts** is a web tool designed for the Profesor Búho project to generate fast, professional, and visually appealing payment receipts for students.

**Profesor Búho Recibos** es una herramienta web diseñada como parte del proyecto Profesor Búho para generar comprobantes de pago rápidos, profesionales y estéticos para sus alumnos.

🚀 **Link / Enlace:** [profesor-buho-receipts.vercel.app](https://profesor-buho-receipts.vercel.app/)

---

## ✨ Features / Características

- **Dynamic Form / Formulario Dinámico:** Add multiple classes or deliveries to one receipt, each with its date, duration, and automatically calculated subtotal. / Agrega varias clases o entregas en un recibo, cada una con fecha, duración y subtotal calculado automáticamente.
- **Per-item options / Opciones por clase:** Use a shared subject or service, modality, and hourly rate, or enable independent values for each item. / Usa una materia o servicio, modalidad y precio por hora compartidos, o activa valores independientes para cada elemento.
- **Automatic or custom total / Total automático o personalizado:** The total is calculated from the item subtotals by default; enable the option to enter a different total. / El total se calcula a partir de los subtotales; activa la opción correspondiente para ingresar otro total.
- **Live Preview / Vista Previa en Tiempo Real:** See the receipt update as you edit the form. / Consulta cómo cambia el recibo mientras editas el formulario.
- **PNG Export / Exportación PNG:** Generate a high-resolution receipt image, preview it, and download it. Sharing is available when supported by the browser. / Genera una imagen de alta resolución, previsualízala y descárgala. También puedes compartirla si tu navegador lo permite.
- **Reset / Restablecer:** Clear the form and any previously generated receipt image. / Limpia el formulario y la imagen del recibo generado anteriormente.
- **Responsive Design / Diseño Responsive:** Interface optimized for mobile and desktop. / Interfaz optimizada para móviles y escritorio.
- **Theme Support / Tema claro y oscuro:** Switch between light and dark mode; the selected preference is saved in the browser. / Alterna entre los modos claro y oscuro; la preferencia se guarda en el navegador.
- **Strict Validation / Validación Estricta:** Form handling with `React Hook Form` and schema validation using `Zod`. / Gestión del formulario con `React Hook Form` y validación de esquema con `Zod`.

The app currently runs entirely in the browser: it has no backend, accounts, or receipt-history persistence. / Actualmente, la aplicación funciona completamente en el navegador: no tiene backend, cuentas ni persistencia del historial de recibos.

## 🛠️ Tech Stack / Stack Tecnológico

- **Frontend:** React 19 + Vite + TypeScript.
- **Styles:** Tailwind CSS v4 (`@tailwindcss/vite`).
- **Form Management / Gestión de Formularios:** React Hook Form + Zod.
- **Image Capture / Captura de Imagen:** `modern-screenshot`.
- **Deployment / Despliegue:** Vercel.

## 🚀 Local Setup / Instalación Local

1. ### Clone the repository / Clona el repositorio:
   ```bash
   git clone https://github.com/bryanquille/profesor-buho-receipts.git
   ```

2. ### Enter the directory / Entra al directorio:
   ```bash
   cd profesor-buho-receipts
   ```

3. ### Install dependencies / Instala las dependencias:
   ```bash
   pnpm install
   ```

4. ### Start the development server / Inicia el servidor de desarrollo:
   ```bash
   pnpm dev
   ```

5. ### Build / Compilar para producción:
   ```bash
   pnpm build
   ```

6. ### Lint, typecheck and tests / Lint, tipos y pruebas:
   ```bash
   pnpm lint
   pnpm typecheck
   pnpm test
   ```

The production build runs the typecheck before creating the Vite bundle. GitHub Actions runs lint, typecheck, tests, and build on pushes to `main` and pull requests, using Node.js 24 and pnpm 12. / La compilación de producción ejecuta la verificación de tipos antes de generar el paquete de Vite. GitHub Actions ejecuta lint, verificación de tipos, pruebas y compilación en cada push a `main` y en cada pull request, usando Node.js 24 y pnpm 12.

## 📋 Roadmap / Próximos Pasos

- [ ] Data persistence: Supabase (PostgreSQL) integration to save receipt history.
- [ ] Persistencia de datos: Integración con Supabase (PostgreSQL) para guardar historial de recibos.

- [ ] Authentication: User system for teachers to manage their own students privately.
- [ ] Autenticación: Sistema de usuarios para que cada profesor gestione sus propios clientes de forma privada.

- [ ] Search and filters: Filter generated receipts by date or student name.
- [ ] Búsqueda y filtros: Filtrar recibos generados por fecha o nombre de alumno.

- [ ] PDF export: Add PDF download support.
- [ ] Exportación a PDF: Implementación de descarga en formato PDF.

## 📄 Disclaimer / Descargo de Responsabilidad

This project is a receipt generation tool for informational use only. It does not have tax validity and does not constitute a legal invoice in jurisdictions that require government-authorized fiscal receipts.

Este proyecto es una herramienta de generación de recibos informativos. No tiene validez tributaria ni constituye una factura legal en jurisdicciones que requieran comprobantes fiscales autorizados por entidades gubernamentales.

Made with ❤️ by Bryan Quille / Hecho con ❤️ por Bryan Quille