# 🤖 Ultimate Robot Chassis | Virtual Cockpit

A high-performance, futuristic command center for competitive robotics (Sumo & Soccer). This dashboard provides real-time telemetry, mission control, and a virtual piloting interface for the modular robotics chassis.

![Dashboard Preview](public/images/bg.png)

## 🌌 Overview
This project bridges the gap between hardware engineering and software control. It features a premium React-based HUD (Heads-Up Display) inspired by industrial aerospace cockpits, designed to monitor and control an ESP32-S3 powered modular robot.

## 🚀 Key Features
- **Mission Toggle**: Hot-swap between **SUMO** (Attack/Wedge) and **SOCCER** (Pneumatic Kicker) profiles.
- **Virtual Joystick**: High-precision remote control with spring-physics and real-time axis telemetry (CH1/CH2).
- **Live Telemetry**: Simulated real-time feedback for:
  - 5x Infrared (IR) Line Sensors
  - Ultrasonic Range Finding (Opponent Detection)
  - System Voltage (11.1V LiPo Monitoring)
  - Connectivity status (WiFi & FlySky RX-OK)
- **High-Fidelity Physics**: Includes a modular **URDF** model for use in Webots or CoppeliaSim.

## 🛠 Tech Stack
- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS (Custom Neon Tokens)
- **Animations**: Framer Motion (HUD Transitions & Physics)
- **Icons**: Lucide React
- **Hardware Integration**: Python UDP Bridge (Bridge between Phone/Transmitter and Sim)

## 📦 Installation

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Generate meshes** (if simulating in URDF):
   ```bash
   npm run generate:meshes
   ```

## 🎮 Running the Dashboard

To start the futuristic web interface:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📡 Connectivity Bridge (Optional)

To enable mobile control via UDP or bridge your FlySky transmitter to the software:
```bash
npm run bridge
```
*Requires Python 3.10+*

## 📁 Directory Structure
- `src/`: React UI components and styles.
- `model/urdf/`: Physics definition for simulation.
- `scripts/`: Python connectivity tools.
- `public/`: High-resolution HUD assets and background.

---
*Created by Antigravity - Advanced Agentic Robotics Engineering*
