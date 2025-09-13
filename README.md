# Whiteboard Flow

A collaborative whiteboard application built with React, TypeScript, and modern web technologies. This project provides a real-time drawing experience where users can join rooms and collaborate on a shared canvas.

## Features

- **Room-based Collaboration**: Join or create whiteboard rooms with unique codes
- **Real-time Drawing**: Draw strokes with customizable color and width
- **Interactive Toolbar**: Tools for changing brush settings and clearing the canvas
- **Responsive Design**: Built with Tailwind CSS and shadcn/ui components
- **Toast Notifications**: User feedback for room actions and canvas events

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React hooks and TanStack Query
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Setup Instructions

1. Clone the repository:
```sh
git clone <YOUR_GIT_URL>
cd whiteboard-flow-main
```

2. Install dependencies:
```sh
npm install
```

3. Start the development server:
```sh
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` to use the application.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Architecture Overview

This is a React-based single-page application with the following key components:

- **App.tsx**: Main application with routing setup
- **Index.tsx**: Main page handling room joining and whiteboard display
- **RoomJoin**: Component for entering room codes
- **Whiteboard**: Main canvas component with drawing functionality
- **DrawingCanvas**: Handles the actual drawing logic and stroke rendering
- **Toolbar**: UI controls for brush settings and canvas actions

The application currently simulates room joining and collaboration. Real-time features would require backend integration with WebSocket or similar technology.

## API Documentation

The application is currently frontend-only with simulated collaboration. Future versions may include:

- **WebSocket Events** (planned):
  - `join-room`: Join a whiteboard session
  - `leave-room`: Leave the current session
  - `stroke-start/update/end`: Drawing stroke events
  - `cursor-move`: Cursor position updates
  - `clear-canvas`: Clear the whiteboard

- **REST Endpoints** (planned):
  - Room management and history retrieval

## Deployment

1. Build the application:
```sh
npm run build
```

2. The `dist` folder contains the production-ready files that can be served by any static hosting service like Vercel, Netlify, or GitHub Pages.

3. For custom deployments, ensure the hosting service supports single-page applications (SPA) routing.
