import React, { useState, useEffect } from 'react';
import {
    Cpu,
    Wifi,
    Battery,
    Target,
    Maximize2,
    Settings,
    Power,
    Activity,
    Box,
    Zap,
    Radio,
    Grip
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
    const [activeMode, setActiveMode] = useState('SUMO'); // SUMO or SOCCER
    const [isPowerOn, setIsPowerOn] = useState(false);
    const [sensorData, setSensorData] = useState([false, false, true, false, false]); // 5 IR Sensors
    const [ultrasonicValue, setUltrasonicValue] = useState(45); // cm
    const [joystickPos, setJoystickPos] = useState({ x: 0, y: 0 });

    // Simulate sensor data
    useEffect(() => {
        if (isPowerOn) {
            const interval = setInterval(() => {
                setSensorData(prev => prev.map(() => Math.random() > 0.8));
                setUltrasonicValue(prev => Math.max(10, Math.min(200, prev + (Math.random() - 0.5) * 10)));
            }, 500);
            return () => clearInterval(interval);
        }
    }, [isPowerOn]);

    return (
        <div className="relative h-screen w-screen overflow-hidden bg-robot-dark font-sans selection:bg-robot-blue selection:text-white">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 bg-cockpit bg-cover bg-center transition-transform duration-[10s] ease-out scale-110"
                style={{ transform: isPowerOn ? 'scale(1)' : 'scale(1.1)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 pointer-events-none" />

            {/* Main HUD Layer */}
            <div className={`relative h-full flex flex-col p-6 transition-opacity duration-1000 ${isPowerOn ? 'opacity-100' : 'opacity-40'}`}>

                {/* Header - Telemetry */}
                <header className="flex justify-between items-start mb-8">
                    <div className="flex flex-col gap-1">
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="flex items-center gap-3 glass-panel px-4 py-2 rounded-lg neon-blue"
                        >
                            <Cpu className="text-robot-blue w-5 h-5 animate-pulse" />
                            <div className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-widest text-white/50 leading-none">Processor</span>
                                <span className="text-sm font-bold tracking-tight">ESP32-S3 CORE</span>
                            </div>
                        </motion.div>

                        <div className="flex gap-2">
                            <StatusBadge icon={<Wifi size={14} />} label="WIFI" value="CONNECTED" color="blue" />
                            <StatusBadge icon={<Radio size={14} />} label="FLYSKY" value="RX-OK" color="orange" />
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                        <div className="glass-panel px-6 py-2 rounded-lg flex items-center gap-4 text-white/90">
                            <div className="flex flex-col items-end">
                                <span className="text-[10px] uppercase tracking-widest text-white/50">System Voltage</span>
                                <span className="text-lg font-mono font-bold text-robot-orange">11.1V</span>
                            </div>
                            <div className="h-8 w-[2px] bg-white/10" />
                            <Battery className="text-robot-orange rotate-90" />
                        </div>
                    </div>
                </header>

                {/* Center Viewport */}
                <main className="flex-1 flex gap-6 overflow-hidden">

                    {/* Left Panel - Mode & Controls */}
                    <section className="w-80 flex flex-col gap-4">
                        <div className="glass-panel p-6 rounded-2xl flex-1 flex flex-col gap-6 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-robot-blue/30 overflow-hidden">
                                <div className="h-full w-1/3 bg-robot-blue animate-scan" style={{ animationDuration: '3s' }} />
                            </div>

                            <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-robot-blue/80 flex items-center gap-2">
                                <Box size={14} /> Mission Configuration
                            </h2>

                            <div className="grid grid-cols-2 gap-3">
                                <ModeButton
                                    active={activeMode === 'SUMO'}
                                    onClick={() => setActiveMode('SUMO')}
                                    label="SUMO MODE"
                                    icon={<Grip size={20} />}
                                    color="blue"
                                />
                                <ModeButton
                                    active={activeMode === 'SOCCER'}
                                    onClick={() => setActiveMode('SOCCER')}
                                    label="SOCCER MODE"
                                    icon={<Target size={20} />}
                                    color="orange"
                                />
                            </div>

                            <div className="mt-auto space-y-4">
                                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-[10px] uppercase font-bold text-white/40">Active Payload</span>
                                        <Zap size={14} className={activeMode === 'SUMO' ? 'text-robot-blue' : 'text-robot-orange'} />
                                    </div>
                                    <p className="text-sm font-medium">
                                        {activeMode === 'SUMO' ? 'High-Impact Front Wedge' : 'Pneumatic Kicker (Active)'}
                                    </p>
                                </div>

                                <button
                                    onClick={() => setIsPowerOn(!isPowerOn)}
                                    className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-500 font-bold tracking-widest ${isPowerOn
                                        ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30'
                                        : 'bg-robot-blue/20 text-robot-blue border border-robot-blue/60 hover:bg-robot-blue/30'
                                        }`}
                                >
                                    <Power size={20} />
                                    {isPowerOn ? 'TERMINATE SYSTEM' : 'INITIALIZE CHASSIS'}
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Center - Visualizer */}
                    <section className="flex-1 flex flex-col gap-6 items-center justify-center relative">
                        {/* Robot Top View Representation */}
                        <div className="relative w-96 h-[450px] flex items-center justify-center">
                            {/* Chassis Shell */}
                            <motion.div
                                className="w-68 h-80 rounded-[40px] border-2 border-white/30 relative glass-panel bg-zinc-900/80 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex items-center justify-center p-8"
                                animate={{
                                    y: isPowerOn ? [0, -5, 0] : 0,
                                    rotate: isPowerOn ? [0, 0.5, -0.5, 0] : 0
                                }}
                                transition={{ duration: 4, repeat: Infinity }}
                            >
                                {/* Inner Detail - Carbon Fiber Overlay */}
                                <div className="absolute inset-0 opacity-10 pointer-events-none rounded-[40px] overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

                                {/* Controller Hub - The "Heart" */}
                                <div className="z-10 w-40 h-28 bg-black rounded-2xl border-2 border-robot-blue flex flex-col items-center justify-center shadow-[0_0_30px_rgba(0,210,255,0.3)]">
                                    <div className="text-[8px] tracking-[0.3em] font-bold text-robot-blue mb-2">SYSTEM CORE</div>
                                    <Cpu size={44} className="text-robot-blue animate-pulse" />
                                </div>

                                {/* Wheels - Larger and more prominent */}
                                <Wheel pos="top-[-10px] left-[-28px]" active={isPowerOn} />
                                <Wheel pos="top-[-10px] right-[-28px]" active={isPowerOn} />
                                <Wheel pos="bottom-[-10px] left-[-28px]" active={isPowerOn} />
                                <Wheel pos="bottom-[-10px] right-[-28px]" active={isPowerOn} />

                                {/* Line Sensors Array */}
                                <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-48 flex justify-between px-4">
                                    {sensorData.map((active, i) => (
                                        <div key={i} className={`sensor-dot ${active ? 'active' : 'inactive'}`} />
                                    ))}
                                </div>

                                {/* Ultrasonic Range Visualizer */}
                                <div className="absolute top-[-40px] left-1/2 -translate-x-1/2 flex flex-col items-center">
                                    <motion.div
                                        animate={{ opacity: [0.2, 0.8, 0.2] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                        className="w-1 h-16 bg-gradient-to-t from-robot-blue to-transparent"
                                        style={{ height: `${ultrasonicValue / 2}px` }}
                                    />
                                    <span className="text-[10px] font-mono text-robot-blue mt-1">{Math.round(ultrasonicValue)}cm</span>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* Right Panel - Virtual Control */}
                    <section className="w-80 flex flex-col gap-6">
                        <div className="glass-panel p-6 rounded-2xl flex-1 flex flex-col items-center">
                            <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-white/50 mb-8 self-start">
                                Precise Remote Control
                            </h2>

                            {/* Virtual Joystick */}
                            <div
                                className="w-56 h-56 rounded-full joystick-track relative flex items-center justify-center shadow-inner"
                                onMouseMove={(e) => {
                                    if (!isPowerOn) return;
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const centerX = rect.width / 2;
                                    const centerY = rect.height / 2;
                                    const x = (e.clientX - rect.left - centerX) / centerX;
                                    const y = (e.clientY - rect.top - centerY) / centerY;
                                    const dist = Math.sqrt(x * x + y * y);
                                    const limit = 1.0;
                                    if (dist > limit) {
                                        setJoystickPos({ x: x / dist, y: y / dist });
                                    } else {
                                        setJoystickPos({ x, y });
                                    }
                                }}
                                onMouseLeave={() => setJoystickPos({ x: 0, y: 0 })}
                            >
                                <motion.div
                                    animate={{ x: joystickPos.x * 60, y: joystickPos.y * 60 }}
                                    transition={{ type: 'spring', damping: 15 }}
                                    className="w-20 h-20 rounded-full joystick-handle flex items-center justify-center cursor-pointer active:scale-95 z-20"
                                >
                                    <div className="w-12 h-12 rounded-full border-2 border-robot-blue/40 flex items-center justify-center">
                                        <Grip className="text-robot-blue" />
                                    </div>
                                </motion.div>

                                {/* Pulse Rings */}
                                <div className="absolute inset-0 rounded-full border border-robot-blue/10 animate-pulse" />
                                <div className="absolute inset-4 rounded-full border border-robot-blue/10" />
                            </div>

                            <div className="mt-8 w-full space-y-3">
                                <div className="flex justify-between text-[10px] font-mono text-white/40">
                                    <span>CH1 (X-AXIS): {joystickPos.x.toFixed(2)}</span>
                                    <span>CH2 (Y-AXIS): {(-joystickPos.y).toFixed(2)}</span>
                                </div>
                                <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-robot-blue"
                                        animate={{ width: `${Math.abs(joystickPos.x) * 100}%` }}
                                    />
                                </div>
                            </div>

                            <div className="mt-auto w-full">
                                <div className="glass-panel p-4 rounded-xl flex items-center gap-3">
                                    <Activity className="text-robot-blue w-5 h-5" />
                                    <div>
                                        <div className="text-[10px] uppercase font-bold text-white/50 tracking-wider">Drive Status</div>
                                        <div className="text-sm font-bold">4WD INDEPENDENT</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                </main>

                {/* Footer - System Info */}
                <footer className="mt-8 flex justify-between items-center px-4">
                    <div className="flex items-center gap-8 text-[10px] font-mono tracking-widest text-white/30">
                        <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> PID_STABLE</span>
                        <span className="flex items-center gap-2"><Maximize2 size={12} /> 1920x1080_HUD</span>
                        <span className="flex items-center gap-2 font-bold text-robot-blue/80 opacity-100 uppercase">Antigravity Simulation OS v2.4.0</span>
                    </div>

                    <div className="flex gap-4">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors"><Settings size={18} className="text-white/40" /></button>
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors"><Maximize2 size={18} className="text-white/40" /></button>
                    </div>
                </footer>

            </div>
        </div>
    );
};

const StatusBadge = ({ icon, label, value, color }) => (
    <div className="flex items-center gap-2 glass-panel px-3 py-1 rounded-md mt-2 border-white/5">
        <span className={color === 'blue' ? 'text-robot-blue' : 'text-robot-orange'}>{icon}</span>
        <div className="flex flex-col">
            <span className="text-[8px] uppercase font-bold text-white/30 leading-none">{label}</span>
            <span className="text-[10px] font-bold text-white/80">{value}</span>
        </div>
    </div>
);

const ModeButton = ({ active, onClick, label, icon, color }) => (
    <button
        onClick={onClick}
        className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all duration-300 border ${active
            ? (color === 'blue' ? 'bg-robot-blue/20 border-robot-blue/50 text-robot-blue' : 'bg-robot-orange/20 border-robot-orange/50 text-robot-orange')
            : 'bg-white/20 border-white/10 text-white/40 hover:bg-white/10'
            }`}
    >
        {icon}
        <span className="text-[10px] font-bold tracking-wider">{label}</span>
    </button>
);

const Wheel = ({ pos, active }) => (
    <div className={`absolute w-12 h-20 bg-neutral-800 rounded-lg border border-white/10 shadow-xl ${pos}`}>
        <div className="w-full h-full flex flex-col justify-around py-1 opacity-20">
            {Array(5).fill(0).map((_, i) => <div key={i} className="h-[2px] w-full bg-white" />)}
        </div>
        {active && (
            <motion.div
                animate={{ opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute inset-0 bg-robot-blue/10 rounded-lg"
            />
        )}
    </div>
);

export default App;
