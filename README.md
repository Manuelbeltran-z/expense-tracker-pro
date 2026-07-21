# ExpenseTracker Pro

Aplicación de control de gastos personales construida con React + TypeScript.

## Stack

- React 18 + TypeScript + Vite
- React Router v6 (rutas protegidas)
- Zustand (auth + gastos, con persistencia en localStorage)
- React Hook Form + Zod (validación de formularios)
- TanStack React Query (tasas de cambio en tiempo real)
- Chakra UI (interfaz)
- Vitest + React Testing Library (pruebas)

## Features

- Login con rutas protegidas
- CRUD de gastos con formularios validados
- Filtros por categoría y totales calculados dinámicamente (derived state)
- Reportes con conversión de moneda en tiempo real (USD/MXN/EUR)
- Suite de pruebas automatizadas

## Desarrollo

```bash
npm install
npm run dev
npm run test
```
