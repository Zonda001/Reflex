import React, { useState, useEffect } from 'react';
import { Zap, Image, Monitor, Clock } from 'lucide-react';

const NvidiaComparison = () => {
    const [reflexEnabled, setReflexEnabled] = useState(false);
    const [dlssEnabled, setDlssEnabled] = useState(false);
    const [cursorPosition, setCursorPosition] = useState({ x: 50, y: 50 });
    const [targetPosition, setTargetPosition] = useState({ x: 50, y: 50 });
    const [latency, setLatency] = useState(80);
    const [fps, setFps] = useState(60);
    const [resolution, setResolution] = useState('1080p');
    const [cursorTrail, setCursorTrail] = useState([]);
    const [targets, setTargets] = useState([]);
    const [score, setScore] = useState(0);
    const [reactionTime, setReactionTime] = useState(null);
    const [targetSpawnTime, setTargetSpawnTime] = useState(Date.now());

    // Симуляція латентності
    useEffect(() => {
        const baseLatency = reflexEnabled ? 12 : 85;
        setLatency(baseLatency + Math.random() * 8);
    }, [reflexEnabled, cursorPosition]);

    // Симуляція FPS
    useEffect(() => {
        const baseFps = dlssEnabled ? 120 : 60;
        setFps(baseFps + Math.random() * 10);
    }, [dlssEnabled]);

    // Симуляція руху курсора з затримкою та слідом
    useEffect(() => {
        const delay = reflexEnabled ? 15 : 150;
        const timer = setTimeout(() => {
            setCursorPosition(targetPosition);
            // Додаємо точку до сліду
            setCursorTrail(prev => [...prev.slice(-8), targetPosition]);
        }, delay);
        return () => clearTimeout(timer);
    }, [targetPosition, reflexEnabled]);

    // Генерація цілей для стрільби
    useEffect(() => {
        const spawnTarget = () => {
            const newTarget = {
                id: Date.now(),
                x: Math.random() * 80 + 10,
                y: Math.random() * 70 + 10,
            };
            setTargets([newTarget]);
            setTargetSpawnTime(Date.now());
        };

        spawnTarget();
        const interval = setInterval(spawnTarget, 2500);
        return () => clearInterval(interval);
    }, []);

    const handleTargetClick = (targetId) => {
        const reaction = Date.now() - targetSpawnTime - (reflexEnabled ? 15 : 150);
        setReactionTime(reaction);
        setScore(prev => prev + 1);
        setTargets(prev => prev.filter(t => t.id !== targetId));
    };

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setTargetPosition({ x, y });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-900 via-gray-900 to-green-950 text-white p-8">
            <div className="max-w-6xl mx-auto">
                {/* Заголовок */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                        Nvidia Reflex vs DLSS
                    </h1>
                    <p className="text-gray-300 text-lg">
                        Інтерактивна демонстрація двох потужних технологій Nvidia
                    </p>
                </div>

                {/* Панель управління */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* Nvidia Reflex */}
                    <div className="bg-gray-800 rounded-xl p-6 border-2 border-green-500/30 hover:border-green-500/60 transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <Zap className="w-8 h-8 text-green-400" />
                                <h2 className="text-2xl font-bold">Nvidia Reflex</h2>
                            </div>
                            <button
                                onClick={() => setReflexEnabled(!reflexEnabled)}
                                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                                    reflexEnabled
                                        ? 'bg-green-500 text-white shadow-lg shadow-green-500/50'
                                        : 'bg-gray-700 text-gray-300'
                                }`}
                            >
                                {reflexEnabled ? 'Увімкнено' : 'Вимкнено'}
                            </button>
                        </div>
                        <p className="text-gray-300 mb-4">
                            Зменшує системну латентність між діями миші/клавіатури та відображенням на екрані
                        </p>
                        <div className="bg-gray-900 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <Clock className="w-5 h-5 text-green-400" />
                                <span className="font-semibold">Латентність:</span>
                            </div>
                            <div className="text-3xl font-bold text-green-400">
                                {latency.toFixed(0)} мс
                            </div>
                            <div className="text-sm text-gray-400 mt-1">
                                {reflexEnabled ? '⚡ Низька затримка' : '🐢 Стандартна затримка'}
                            </div>
                        </div>
                    </div>

                    {/* DLSS */}
                    <div className="bg-gray-800 rounded-xl p-6 border-2 border-blue-500/30 hover:border-blue-500/60 transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <Image className="w-8 h-8 text-blue-400" />
                                <h2 className="text-2xl font-bold">DLSS</h2>
                            </div>
                            <button
                                onClick={() => setDlssEnabled(!dlssEnabled)}
                                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                                    dlssEnabled
                                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                                        : 'bg-gray-700 text-gray-300'
                                }`}
                            >
                                {dlssEnabled ? 'Увімкнено' : 'Вимкнено'}
                            </button>
                        </div>
                        <p className="text-gray-300 mb-4">
                            AI-масштабування для підвищення FPS з якісним зображенням
                        </p>
                        <div className="bg-gray-900 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <Monitor className="w-5 h-5 text-blue-400" />
                                <span className="font-semibold">Продуктивність:</span>
                            </div>
                            <div className="text-3xl font-bold text-blue-400">
                                {fps.toFixed(0)} FPS
                            </div>
                            <div className="text-sm text-gray-400 mt-1">
                                {dlssEnabled ? '🚀 Високий FPS' : '📊 Стандартний FPS'}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Інтерактивна демонстрація */}
                <div className="bg-gray-800 rounded-xl p-6 mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <Zap className="w-6 h-6 text-green-400" />
                            Інтерактивна демонстрація Reflex
                        </h3>
                        <div className="flex items-center gap-4">
                            <div className="bg-gray-900 px-4 py-2 rounded-lg">
                                <span className="text-gray-400 text-sm">Рахунок: </span>
                                <span className="text-2xl font-bold text-green-400">{score}</span>
                            </div>
                            {reactionTime && (
                                <div className="bg-gray-900 px-4 py-2 rounded-lg">
                                    <span className="text-gray-400 text-sm">Реакція: </span>
                                    <span className={`text-lg font-bold ${reflexEnabled ? 'text-green-400' : 'text-orange-400'}`}>
                    {reactionTime}мс
                  </span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mb-4">
                        <p className="text-sm text-gray-300 text-center">
                            🎯 <span className="font-semibold">Завдання:</span> Клікай по цілям, що з'являються!
                            Спробуй з увімкненим і вимкненим Reflex та відчуй різницю.
                        </p>
                    </div>

                    <div
                        onMouseMove={handleMouseMove}
                        className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-lg h-96 overflow-hidden cursor-none border-4 border-gray-700 shadow-2xl"
                    >
                        {/* Сітка для кращого відчуття руху */}
                        <div className="absolute inset-0 opacity-10" style={{
                            backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #fff 0px, transparent 1px, transparent 40px)',
                        }}></div>

                        {/* Слід курсора */}
                        {cursorTrail.map((pos, i) => (
                            <div
                                key={i}
                                className="absolute w-2 h-2 rounded-full transition-all"
                                style={{
                                    left: `${pos.x}%`,
                                    top: `${pos.y}%`,
                                    transform: 'translate(-50%, -50%)',
                                    backgroundColor: reflexEnabled ? '#4ade80' : '#fb923c',
                                    opacity: (i + 1) / cursorTrail.length * 0.5,
                                }}
                            />
                        ))}

                        {/* Цілі для стрільби */}
                        {targets.map(target => (
                            <div
                                key={target.id}
                                onClick={() => handleTargetClick(target.id)}
                                className="absolute cursor-pointer transition-all hover:scale-110"
                                style={{
                                    left: `${target.x}%`,
                                    top: `${target.y}%`,
                                    transform: 'translate(-50%, -50%)',
                                }}
                            >
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-full bg-red-500 opacity-20 animate-ping absolute"></div>
                                    <div className="w-16 h-16 rounded-full border-4 border-red-500 flex items-center justify-center relative">
                                        <div className="w-8 h-8 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-white absolute"></div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Курсор (з затримкою) */}
                        <div
                            className="absolute z-20 pointer-events-none"
                            style={{
                                left: `${cursorPosition.x}%`,
                                top: `${cursorPosition.y}%`,
                                transform: 'translate(-50%, -50%)',
                                transition: reflexEnabled ? 'all 0.015s linear' : 'all 0.15s linear',
                            }}
                        >
                            <div className={`w-8 h-8 rounded-full ${reflexEnabled ? 'bg-green-400' : 'bg-orange-400'} shadow-lg`}
                                 style={{
                                     boxShadow: reflexEnabled
                                         ? '0 0 20px rgba(74, 222, 128, 0.8), 0 0 40px rgba(74, 222, 128, 0.4)'
                                         : '0 0 20px rgba(251, 146, 60, 0.8), 0 0 40px rgba(251, 146, 60, 0.4)'
                                 }}
                            >
                            </div>
                            {/* Хрестик прицілу */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className={`w-1 h-6 ${reflexEnabled ? 'bg-green-400' : 'bg-orange-400'} absolute`}></div>
                                <div className={`w-6 h-1 ${reflexEnabled ? 'bg-green-400' : 'bg-orange-400'} absolute`}></div>
                            </div>
                        </div>

                        {/* Інформація про стан */}
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
                            <div className={`${reflexEnabled ? 'bg-green-500/20 border-green-500' : 'bg-orange-500/20 border-orange-500'} border-2 rounded-lg p-3 backdrop-blur-sm`}>
                                <p className="text-sm font-semibold mb-1">
                                    {reflexEnabled ? '⚡ Reflex АКТИВНИЙ' : '🐢 Reflex НЕАКТИВНИЙ'}
                                </p>
                                <p className="text-xs text-gray-300">
                                    Затримка: <span className={`font-bold ${reflexEnabled ? 'text-green-400' : 'text-orange-400'}`}>
                    {latency.toFixed(0)}мс
                  </span>
                                </p>
                            </div>

                            <div className="bg-gray-900/80 border-2 border-gray-700 rounded-lg p-3 backdrop-blur-sm">
                                <p className="text-xs text-gray-400 text-right">
                                    {reflexEnabled
                                        ? '✓ Курсор слідує миттєво'
                                        : '✗ Помітна затримка курсора'}
                                </p>
                            </div>
                        </div>

                        {/* Центральне повідомлення */}
                        {targets.length === 0 && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="text-gray-500 text-center bg-gray-900/50 p-6 rounded-xl backdrop-blur-sm">
                                    <p className="text-lg font-semibold mb-2">Очікування нової цілі...</p>
                                    <p className="text-sm">Відчуй різницю між режимами!</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-4 grid md:grid-cols-2 gap-4">
                        <div className={`p-4 rounded-lg border-2 transition-all ${reflexEnabled ? 'bg-green-500/5 border-green-500/50' : 'bg-gray-900 border-gray-700'}`}>
                            <h4 className="font-semibold text-green-400 mb-2">✓ З Reflex (12-20мс)</h4>
                            <p className="text-sm text-gray-300">
                                Курсор реагує миттєво, ти відчуваєш повний контроль. Ідеально для шутерів та MOBA!
                            </p>
                        </div>
                        <div className={`p-4 rounded-lg border-2 transition-all ${!reflexEnabled ? 'bg-orange-500/5 border-orange-500/50' : 'bg-gray-900 border-gray-700'}`}>
                            <h4 className="font-semibold text-orange-400 mb-2">✗ Без Reflex (85-150мс)</h4>
                            <p className="text-sm text-gray-300">
                                Помітна затримка між рухом миші та курсором. Це може коштувати тобі перемоги в грі!
                            </p>
                        </div>
                    </div>
                </div>

                {/* Візуальне порівняння DLSS */}
                <div className="bg-gray-800 rounded-xl p-6 mb-8">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Image className="w-6 h-6 text-blue-400" />
                        Демонстрація DLSS: Візуальна якість vs Продуктивність
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className={`p-4 rounded-lg border-2 ${!dlssEnabled ? 'border-gray-600 bg-gray-900' : 'border-gray-700 bg-gray-900/50'}`}>
                            <div className="text-center mb-3">
                                <p className="font-semibold text-gray-400">Без DLSS</p>
                            </div>
                            <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0" style={{
                                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.03) 10px, rgba(255,255,255,0.03) 20px)',
                                    filter: 'blur(0px)'
                                }}></div>
                                <div className="relative z-10 text-center">
                                    <p className="text-4xl font-bold mb-2">60 FPS</p>
                                    <p className="text-sm text-gray-400">Нативне 4K</p>
                                </div>
                            </div>
                        </div>
                        <div className={`p-4 rounded-lg border-2 ${dlssEnabled ? 'border-blue-500 bg-gray-900 shadow-lg shadow-blue-500/20' : 'border-gray-700 bg-gray-900/50'}`}>
                            <div className="text-center mb-3">
                                <p className="font-semibold text-blue-400">З DLSS</p>
                            </div>
                            <div className="aspect-video bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-lg flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0" style={{
                                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(59,130,246,0.1) 10px, rgba(59,130,246,0.1) 20px)',
                                }}></div>
                                <div className="relative z-10 text-center">
                                    <p className="text-4xl font-bold mb-2 text-blue-400">120 FPS</p>
                                    <p className="text-sm text-gray-400">AI-масштабування до 4K</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Як працює Reflex */}
                <div className="bg-gray-800 rounded-xl p-6 mb-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <Zap className="w-7 h-7 text-green-400" />
                        Як працює Nvidia Reflex
                    </h3>

                    <div className="mb-6">
                        <p className="text-gray-300 mb-4">
                            Reflex оптимізує весь pipeline рендерингу, зменшуючи затримку між натисканням клавіші та відображенням на екрані:
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        {/* Без Reflex */}
                        <div className="bg-gray-900 rounded-lg p-4">
                            <h4 className="font-semibold text-red-400 mb-4 text-center">Без Reflex (80мс затримка)</h4>
                            <div className="space-y-3">
                                {[
                                    { label: 'Ввід (миша/клавіатура)', time: '20мс', color: 'bg-red-500' },
                                    { label: 'CPU Queue (черга)', time: '25мс', color: 'bg-orange-500' },
                                    { label: 'CPU Processing', time: '15мс', color: 'bg-yellow-500' },
                                    { label: 'Render Queue', time: '10мс', color: 'bg-amber-500' },
                                    { label: 'GPU Rendering', time: '10мс', color: 'bg-red-400' }
                                ].map((step, i) => (
                                    <div key={i} className="relative">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm text-gray-300">{step.label}</span>
                                            <span className="text-xs text-gray-400">{step.time}</span>
                                        </div>
                                        <div className="h-8 bg-gray-800 rounded overflow-hidden">
                                            <div
                                                className={`h-full ${step.color} transition-all duration-1000 flex items-center justify-center text-xs font-semibold`}
                                                style={{
                                                    width: `${parseInt(step.time) * 4}%`,
                                                    animation: 'slideIn 2s ease-in-out infinite'
                                                }}
                                            >
                                                ⏳
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* З Reflex */}
                        <div className="bg-gray-900 rounded-lg p-4 border-2 border-green-500/50">
                            <h4 className="font-semibold text-green-400 mb-4 text-center">З Reflex (15мс затримка) ⚡</h4>
                            <div className="space-y-3">
                                {[
                                    { label: 'Ввід (миша/клавіатура)', time: '3мс', color: 'bg-green-500' },
                                    { label: 'CPU Queue (оптимізовано)', time: '2мс', color: 'bg-green-400' },
                                    { label: 'CPU Processing', time: '4мс', color: 'bg-emerald-500' },
                                    { label: 'Render Queue (мінімум)', time: '2мс', color: 'bg-teal-500' },
                                    { label: 'GPU Rendering', time: '4мс', color: 'bg-green-600' }
                                ].map((step, i) => (
                                    <div key={i} className="relative">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-sm text-gray-300">{step.label}</span>
                                            <span className="text-xs text-green-400">{step.time}</span>
                                        </div>
                                        <div className="h-8 bg-gray-800 rounded overflow-hidden">
                                            <div
                                                className={`h-full ${step.color} transition-all duration-1000 flex items-center justify-center text-xs font-semibold shadow-lg`}
                                                style={{
                                                    width: `${parseInt(step.time) * 4}%`,
                                                    animation: 'slideInFast 0.5s ease-in-out infinite'
                                                }}
                                            >
                                                ⚡
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <p className="text-sm text-gray-300">
                            <span className="font-semibold text-green-400">Як це працює:</span> Reflex синхронізує роботу CPU і GPU,
                            зменшуючи черги та оптимізуючи використання ресурсів. Результат - затримка зменшується до 5 разів!
                        </p>
                    </div>
                </div>

                {/* Як працює DLSS */}
                <div className="bg-gray-800 rounded-xl p-6 mb-8">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <Image className="w-7 h-7 text-blue-400" />
                        Як працює DLSS (Deep Learning Super Sampling)
                    </h3>

                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                        {/* Крок 1 */}
                        <div className="bg-gray-900 rounded-lg p-4 border-2 border-blue-500/30">
                            <div className="text-center mb-3">
                                <div className="text-3xl mb-2">1️⃣</div>
                                <h4 className="font-semibold text-blue-400">Рендеринг у низькому розширенні</h4>
                            </div>
                            <div className="aspect-square bg-gradient-to-br from-blue-900/50 to-purple-900/50 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-1 p-2">
                                    {[...Array(16)].map((_, i) => (
                                        <div key={i} className="bg-blue-500/30 rounded"></div>
                                    ))}
                                </div>
                                <div className="relative z-10 text-center">
                                    <p className="text-2xl font-bold">1080p</p>
                                    <p className="text-xs text-gray-400">Нативний рендер</p>
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 text-center">
                                Гра рендериться в 1080p (швидко!)
                            </p>
                        </div>

                        {/* Крок 2 */}
                        <div className="bg-gray-900 rounded-lg p-4 border-2 border-purple-500/30">
                            <div className="text-center mb-3">
                                <div className="text-3xl mb-2">2️⃣</div>
                                <h4 className="font-semibold text-purple-400">AI-обробка</h4>
                            </div>
                            <div className="aspect-square bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-20 h-20 bg-purple-500/20 rounded-full animate-ping"></div>
                                    <div className="w-16 h-16 bg-purple-500/40 rounded-full animate-pulse absolute"></div>
                                </div>
                                <div className="relative z-10 text-center">
                                    <p className="text-2xl font-bold">🧠 AI</p>
                                    <p className="text-xs text-gray-400">Tensor Cores</p>
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 text-center">
                                Нейронна мережа аналізує і покращує
                            </p>
                        </div>

                        {/* Крок 3 */}
                        <div className="bg-gray-900 rounded-lg p-4 border-2 border-cyan-500/30">
                            <div className="text-center mb-3">
                                <div className="text-3xl mb-2">3️⃣</div>
                                <h4 className="font-semibold text-cyan-400">Результат 4K</h4>
                            </div>
                            <div className="aspect-square bg-gradient-to-br from-cyan-900/50 to-blue-900/50 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-0.5 p-1">
                                    {[...Array(64)].map((_, i) => (
                                        <div key={i} className="bg-cyan-500/20 rounded-sm"></div>
                                    ))}
                                </div>
                                <div className="relative z-10 text-center">
                                    <p className="text-2xl font-bold">4K</p>
                                    <p className="text-xs text-gray-400">Якість як нативна</p>
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 text-center">
                                Отримуємо 4K з FPS як в 1080p!
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                            <h4 className="font-bold text-red-400 mb-3">❌ Традиційний рендеринг 4K</h4>
                            <div className="space-y-2 text-sm text-gray-300">
                                <p>• Рендерить всі 8.3 млн пікселів</p>
                                <p>• Велике навантаження на GPU</p>
                                <p>• Результат: <span className="text-red-400 font-bold">45-60 FPS</span></p>
                                <p>• Потребує топової відеокарти</p>
                            </div>
                        </div>

                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                            <h4 className="font-bold text-blue-400 mb-3">✓ DLSS 4K</h4>
                            <div className="space-y-2 text-sm text-gray-300">
                                <p>• Рендерить лише 2 млн пікселів (1080p)</p>
                                <p>• AI масштабує до 4K якості</p>
                                <p>• Результат: <span className="text-blue-400 font-bold">100-144 FPS</span></p>
                                <p>• Працює навіть на RTX 3060</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                        <p className="text-sm text-gray-300">
                            <span className="font-semibold text-blue-400">Магія AI:</span> DLSS навчений на тисячах
                            високоякісних зображень і вміє "передбачувати" деталі, створюючи картинку, яка часом виглядає
                            краще за нативне 4K зображення, але при цьому рендериться у 2-3 рази швидше!
                        </p>
                    </div>
                </div>

                {/* Порівняльна таблиця */}
                <div className="bg-gray-800 rounded-xl p-6">
                    <h3 className="text-2xl font-bold mb-6 text-center">Ключові відмінності</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                                <h4 className="font-bold text-green-400 mb-2">Nvidia Reflex</h4>
                                <ul className="space-y-2 text-sm text-gray-300">
                                    <li>✓ Зменшує латентність input-lag</li>
                                    <li>✓ Важливо для конкурентних ігор</li>
                                    <li>✓ Покращує відгук керування</li>
                                    <li>✓ Працює на рівні системи</li>
                                </ul>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                                <h4 className="font-bold text-blue-400 mb-2">DLSS</h4>
                                <ul className="space-y-2 text-sm text-gray-300">
                                    <li>✓ Підвищує FPS у 2+ рази</li>
                                    <li>✓ Зберігає візуальну якість</li>
                                    <li>✓ Використовує AI та Tensor cores</li>
                                    <li>✓ Дозволяє грати в вищому розширенні</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 border border-gray-700 rounded-lg p-4">
                        <p className="text-center text-gray-300">
                            <span className="font-semibold text-white">💡 Порада:</span> Обидві технології чудово працюють разом!
                            Reflex зменшує затримку, а DLSS збільшує FPS — ідеальна комбінація для ігор.
                        </p>
                    </div>
                </div>

                <style jsx>{`
          @keyframes slideIn {
            0%, 100% { transform: translateX(-100%); }
            50% { transform: translateX(0); }
          }
          @keyframes slideInFast {
            0%, 100% { transform: translateX(-100%); }
            30% { transform: translateX(0); }
          }
        `}</style>
            </div>
        </div>
    );
};

export default NvidiaComparison;