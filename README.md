# 🏎️ F1 Live Dashboard
A real-time Formula 1 telemetry dashboard built using React, Tailwind CSS, Express.js, Mongoose, OpenF1 API, and Multiviwer API(for track map). Visualizes live driver timings, track map positions, tyre data, and includes an in-app chat system.


## 📸 Features
- 🕒 Driver lap sector times, gaps, positions, tyre info
- 💬 Real-time chat with Socket.io
- 🗺️ Interactive SVG-based track map with live driver positions
- 🧠 Smart caching and local storage for optimized data usage
- 🎨 Light/Dark mode toggle using `next-themes` and `tailwindcss`


## 🧰 Tech Stack
### Frontend
- ⚛️ React + TypeScript
- 💨 Tailwind CSS + ShadCN UI
- ☀️ `next-themes` for dark/light mode
- 🎯 Lucide Icons
- 📡 WebSockets via `socket.io-client`

### Backend
- 🧪 Express.js + TypeScript
- 🧠 Socket.io for real-time messaging
- 🗃️ Mongoose
- 🌐 REST API routes for session & location data from OpenF1 API
