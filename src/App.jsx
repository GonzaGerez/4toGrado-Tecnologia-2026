import React, { useState } from 'react';
import { 
  Monitor, 
  Cpu, 
  Layout, 
  Search, 
  MousePointer2, 
  Folder, 
  Globe, 
  ChevronRight,
  Wifi, 
  Volume2, 
  ShieldCheck, 
  Mouse, 
  Trophy, 
  Plus, 
  FileText, 
  Edit3, 
  Music, 
  Trash2,
  Apple,
  Smartphone
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('welcome');
  const [showTooltip, setShowTooltip] = useState(null);
  
  // Estados del Juego
  const [gameStep, setGameStep] = useState(0);
  const [contextMenu, setContextMenu] = useState({ show: false, x: 0, y: 0, target: 'desktop' });
  const [items, setItems] = useState([]); // {id, type, name, parent}

  // Contenido de las lecciones
  const lessons = {
    os: {
      title: "¿Qué es un Sistema Operativo?",
      content: "Imagina que tu computadora es como una orquesta con muchos músicos (el teclado, el ratón, la pantalla). El Sistema Operativo es el DIRECTOR. ¡Sin él, nadie sabría qué tocar!",
      icon: <Cpu className="w-12 h-12 text-blue-500" />
    },
    windows: {
      title: "Conociendo a Windows",
      content: "Windows es el sistema operativo más famoso del mundo. Se llama 'Windows' porque en inglés significa 'Ventanas'. ¡Todo lo que abres parece una ventanita!",
      icon: <Monitor className="w-12 h-12 text-sky-400" />
    },
    others: {
      title: "Otros Amigos (Sistemas)",
      content: "Windows no está solo. Hay otros sistemas operativos para diferentes aparatos y marcas:",
      examples: [
        { name: "iOS", detail: "El sistema de los iPhones.", icon: <Apple className="w-6 h-6 text-slate-800" /> },
        { name: "macOS", detail: "Para las computadoras de Apple.", icon: <Monitor className="w-6 h-6 text-slate-500" /> },
        { name: "Android", detail: "El que usan casi todos los celulares.", icon: <Smartphone className="w-6 h-6 text-green-500" /> },
        { name: "Linux", detail: "¡Un sistema gratis con un pingüino!", icon: <span className="text-xl">🐧</span> }
      ],
      icon: <Globe className="w-12 h-12 text-green-500" />
    }
  };

  // --- LÓGICA DEL JUEGO (Misión 2026) ---
  const handleRightClick = (e, target = 'desktop') => {
    e.preventDefault();
    if (activeTab !== 'game') return;

    const rules = {
      desktop: [1, 5, 8], // Pasos donde se hace clic derecho en el fondo
      folder1: [3],       // Renombrar carpeta principal
      folder2: [6],       // Renombrar subcarpeta
      file: [9]           // Renombrar archivo
    };

    if (rules[target]?.includes(gameStep)) {
      setContextMenu({ show: true, x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY, target });
    }
  };

  const executeAction = (action) => {
    if (action === 'create_folder') {
      if (gameStep === 1) {
        setItems([{ id: 'f1', type: 'folder', name: 'Nueva Carpeta', parent: 'desktop' }]);
        setGameStep(3);
      } else if (gameStep === 5) {
        setItems([...items, { id: 'f2', type: 'folder', name: 'Nueva Carpeta', parent: 'f1' }]);
        setGameStep(6);
      }
    } else if (action === 'rename') {
      if (gameStep === 3) {
        setItems(items.map(i => i.id === 'f1' ? { ...i, name: 'Colegio del sur 2026' } : i));
        setGameStep(4);
      } else if (gameStep === 6) {
        setItems(items.map(i => i.id === 'f2' ? { ...i, name: 'Tecnología 2026' } : i));
        setGameStep(7);
      } else if (gameStep === 9) {
        setItems(items.map(i => i.id === 'txt1' ? { ...i, name: 'Normas de Convivencia' } : i));
        setGameStep(10);
      }
    } else if (action === 'create_txt') {
      if (gameStep === 8) {
        setItems([...items, { id: 'txt1', type: 'file', name: 'Nuevo Documento', parent: 'f2' }]);
        setGameStep(9);
      }
    }
    setContextMenu({ ...contextMenu, show: false });
  };

  const openItem = (id) => {
    if (id === 'f1' && gameStep === 4) setGameStep(5);
    if (id === 'f2' && gameStep === 7) setGameStep(8);
  };

  const resetGame = () => {
    setGameStep(0);
    setItems([]);
    setContextMenu({ show: false, x: 0, y: 0, target: 'desktop' });
  };

  // --- COMPONENTE: ESCRITORIO INTERACTIVO (SIMULADOR) ---
  const DesktopSimulator = () => (
    <div className="relative w-full h-[450px] bg-gradient-to-br from-blue-600 to-cyan-400 rounded-xl overflow-hidden border-4 border-slate-700 shadow-2xl">
      {/* Iconos */}
      <div className="p-4 grid grid-cols-1 gap-6 w-24">
        {[
          { id: 'carpeta', icon: <Folder className="text-yellow-300 fill-current" />, label: 'Mis Tareas' },
          { id: 'musica', icon: <Music className="text-pink-300" />, label: 'Música' },
          { id: 'papelera', icon: <Trash2 className="text-slate-300" />, label: 'Papelera' }
        ].map(item => (
          <div 
            key={item.id}
            className="flex flex-col items-center cursor-pointer hover:bg-white/20 p-2 rounded-lg transition"
            onClick={() => setShowTooltip(item.id)}
          >
            {React.cloneElement(item.icon, { className: "w-10 h-10" })}
            <span className="text-white text-[10px] mt-1 font-bold text-center">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Barra de Tareas */}
      <div className="absolute bottom-0 w-full h-12 bg-black/80 backdrop-blur-md flex items-center px-2 border-t border-white/10">
        <button className="p-2 hover:bg-blue-500 rounded-md transition" onClick={() => setShowTooltip('inicio')}>
          <div className="grid grid-cols-2 gap-0.5 w-5 h-5">
            <div className="bg-orange-500"></div><div className="bg-green-500"></div>
            <div className="bg-blue-500"></div><div className="bg-yellow-500"></div>
          </div>
        </button>

        <div className="ml-2 flex items-center bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md cursor-pointer w-48 transition" onClick={() => setShowTooltip('busqueda')}>
          <Search className="w-4 h-4 text-white/70" />
          <span className="text-white/50 text-xs ml-3">Escribe aquí...</span>
        </div>

        <div className="ml-auto flex items-center gap-4 px-4 text-white/80">
          <Wifi className="w-4 h-4 cursor-pointer hover:text-white" onClick={() => setShowTooltip('internet')} />
          <Volume2 className="w-4 h-4 cursor-pointer hover:text-white" onClick={() => setShowTooltip('volumen')} />
          <div className="text-[10px] font-medium leading-none flex flex-col items-end">
            <span>12:00 PM</span>
            <span className="mt-1 opacity-60">19/04/2026</span>
          </div>
        </div>
      </div>

      {/* Tooltips Explicativos */}
      {showTooltip && (
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-xs shadow-2xl border-b-8 border-blue-500 animate-in zoom-in-95">
            <h4 className="text-xl font-black text-blue-600 mb-2 uppercase flex items-center gap-2">
              {showTooltip === 'inicio' && "🚀 Inicio"}
              {showTooltip === 'busqueda' && "🔍 Buscar"}
              {showTooltip === 'carpeta' && "📂 Tareas"}
              {showTooltip === 'internet' && "🌐 Redes"}
              {showTooltip === 'volumen' && "🔊 Sonido"}
              {showTooltip === 'musica' && "🎵 Música"}
              {showTooltip === 'papelera' && "🗑️ Papelera"}
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              {showTooltip === 'inicio' && "¡La puerta mágica! Aquí están tus programas y el botón de apagar."}
              {showTooltip === 'busqueda' && "¿No encuentras algo? Escribe el nombre aquí y Windows lo busca."}
              {showTooltip === 'carpeta' && "Tu mochila digital. Guarda tus trabajos de forma ordenada."}
              {showTooltip === 'internet' && "Revisa si tienes Wi-Fi para navegar por el mundo."}
              {showTooltip === 'volumen' && "Sube el sonido para tus videos o bájalo para concentrarte."}
              {showTooltip === 'musica' && "Un lugar especial para tus canciones y sonidos favoritos."}
              {showTooltip === 'papelera' && "Lo que no sirve va aquí. ¡No olvides vaciarla de vez en cuando!"}
            </p>
            <button 
              className="w-full bg-blue-600 text-white font-bold py-2 rounded-xl hover:bg-blue-700 transition"
              onClick={() => setShowTooltip(null)}
            >
              ¡ENTENDIDO!
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <header className="max-w-5xl mx-auto text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-2 uppercase tracking-tight">
          🚀 ¡Mi Amigo <span className="text-blue-600">Windows</span>!
        </h1>
        <p className="text-slate-500 font-bold italic">Colegio del Sur - Misión Tecnológica 2026</p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Menú Lateral */}
        <div className="md:col-span-1 space-y-3">
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-200">
            <p className="text-[10px] font-black text-slate-400 mb-4 uppercase tracking-widest px-2">Aprender</p>
            {Object.entries(lessons).map(([key, lesson]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-full p-3 rounded-2xl flex items-center gap-3 mb-2 transition-all ${
                  activeTab === key ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-50 text-slate-600 hover:bg-blue-50'
                }`}
              >
                {React.cloneElement(lesson.icon, { className: "w-5 h-5" })}
                <span className="font-bold text-xs">{lesson.title}</span>
              </button>
            ))}
            
            <p className="text-[10px] font-black text-slate-400 my-4 uppercase tracking-widest px-2">Interactuar</p>
            <button
              onClick={() => setActiveTab('simulator')}
              className={`w-full p-3 rounded-2xl flex items-center gap-3 mb-2 transition-all ${
                activeTab === 'simulator' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-indigo-600 hover:bg-indigo-50'
              }`}
            >
              <Layout className="w-5 h-5" />
              <span className="font-bold text-xs">Explorar Escritorio</span>
            </button>
            <button
              onClick={() => { setActiveTab('game'); resetGame(); }}
              className={`w-full p-3 rounded-2xl flex items-center gap-3 transition-all ${
                activeTab === 'game' ? 'bg-green-600 text-white shadow-lg' : 'bg-slate-50 text-green-600 hover:bg-green-50'
              }`}
            >
              <Mouse className="w-5 h-5" />
              <span className="font-bold text-xs">Juego: Misión 2026</span>
            </button>
          </div>
        </div>

        {/* Panel Central */}
        <div className="md:col-span-3 bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-100 min-h-[550px] relative">
          {activeTab === 'welcome' && (
            <div className="text-center flex flex-col items-center justify-center h-full animate-in fade-in">
              <div className="bg-yellow-100 p-8 rounded-full mb-6">
                <MousePointer2 className="w-16 h-16 text-yellow-600 animate-bounce" />
              </div>
              <h2 className="text-4xl font-black text-slate-800 mb-4">¡Hola, Explorador!</h2>
              <p className="text-slate-500 text-xl max-w-md leading-relaxed">
                Hoy descubrirás cómo funciona tu computadora y cómo organizar tus archivos del colegio.
              </p>
            </div>
          )}

          {lessons[activeTab] && (
            <div className="animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-slate-50 rounded-3xl">{lessons[activeTab].icon}</div>
                <h2 className="text-3xl font-black text-slate-800">{lessons[activeTab].title}</h2>
              </div>
              <p className="text-2xl text-slate-700 leading-relaxed bg-blue-50/50 p-8 rounded-3xl border-l-8 border-blue-500 mb-6">
                {lessons[activeTab].content}
              </p>
              {lessons[activeTab].examples && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {lessons[activeTab].examples.map((ex, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                      <div className="bg-slate-50 p-3 rounded-xl">{ex.icon}</div>
                      <div>
                        <p className="font-black text-slate-800">{ex.name}</p>
                        <p className="text-xs text-slate-500">{ex.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'simulator' && (
            <div className="animate-in fade-in">
              <h2 className="text-3xl font-black mb-2 text-indigo-700">Escritorio Interactivo</h2>
              <p className="mb-6 text-slate-500 font-medium">Haz clic en los elementos para aprender sus nombres.</p>
              <DesktopSimulator />
            </div>
          )}

          {activeTab === 'game' && (
            <div className="flex flex-col h-full animate-in fade-in">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black text-green-700 uppercase">Misión: Carpeta 2026</h2>
                <div className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full font-black text-sm">
                  PROGRESO: {Math.floor((gameStep / 10) * 100)}%
                </div>
              </div>

              <div 
                className="flex-1 bg-slate-900 rounded-[2rem] relative overflow-hidden border-[10px] border-slate-800 shadow-inner min-h-[350px]"
                onContextMenu={(e) => handleRightClick(e, 'desktop')}
              >
                {/* Guía de la Misión */}
                <div className="absolute top-4 left-4 right-4 z-10">
                  <div className="bg-white/95 p-4 rounded-2xl flex items-center gap-4 shadow-xl border-l-8 border-green-500">
                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                      {gameStep < 10 ? <Mouse className="w-5 h-5" /> : <Trophy className="w-5 h-5" />}
                    </div>
                    <p className="text-sm font-bold text-slate-700">
                      {gameStep === 0 && "¡Pulsa el botón verde para comenzar!"}
                      {gameStep === 1 && "Haz CLIC DERECHO en el fondo negro."}
                      {gameStep === 3 && "Haz CLIC DERECHO sobre la carpeta nueva y elige RENOMBRAR."}
                      {gameStep === 4 && "¡Muy bien! Ahora entra con DOBLE CLIC (izquierdo)."}
                      {gameStep === 5 && "Adentro, haz CLIC DERECHO y crea otra carpeta."}
                      {gameStep === 6 && "Renómbrala como 'Tecnología 2026' (clic derecho)."}
                      {gameStep === 7 && "Entra a la carpeta nueva con DOBLE CLIC."}
                      {gameStep === 8 && "Crea un 'Archivo de Texto' (clic derecho)."}
                      {gameStep === 9 && "Cámbiale el nombre a 'Normas de Convivencia'."}
                    </p>
                  </div>
                </div>

                {/* Contenido Visual del Juego */}
                {gameStep === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center">
                    <button 
                      onClick={() => setGameStep(1)}
                      className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-3xl font-black text-2xl shadow-lg transition-transform hover:scale-105"
                    >
                      EMPEZAR MISIÓN
                    </button>
                  </div>
                ) : gameStep < 10 ? (
                  <div className="h-full pt-28 p-8">
                    {/* Migas de pan (Breadcrumbs) */}
                    {(gameStep >= 5) && (
                      <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold mb-6 bg-white/5 p-2 rounded-lg w-fit">
                        <span>Escritorio</span> <ChevronRight className="w-3 h-3" />
                        <span className={gameStep >= 8 ? "" : "text-white"}>Colegio 2026</span>
                        {gameStep >= 8 && (
                          <> <ChevronRight className="w-3 h-3" /> <span className="text-white">Tecnología</span> </>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-4 gap-6">
                      {items.filter(item => {
                        if (gameStep < 5) return item.parent === 'desktop';
                        if (gameStep < 8) return item.parent === 'f1';
                        return item.parent === 'f2';
                      }).map(item => (
                        <div 
                          key={item.id}
                          className="flex flex-col items-center p-3 rounded-2xl hover:bg-white/10 cursor-pointer transition"
                          onContextMenu={(e) => handleRightClick(e, item.type === 'folder' ? (item.id === 'f1' ? 'folder1' : 'folder2') : 'file')}
                          onClick={() => openItem(item.id)}
                        >
                          {item.type === 'folder' ? 
                            <Folder className="w-16 h-16 text-yellow-400 fill-current drop-shadow-xl" /> : 
                            <FileText className="w-16 h-16 text-blue-300 drop-shadow-xl" />
                          }
                          <span className="text-white text-[10px] font-black mt-2 text-center leading-tight">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="h-full bg-green-600 flex flex-col items-center justify-center p-10 text-center animate-in zoom-in">
                    <Trophy className="w-24 h-24 text-white mb-6 animate-bounce" />
                    <h2 className="text-4xl font-black text-white mb-2">¡LO LOGRASTE!</h2>
                    <p className="text-green-100 font-bold mb-8">Ya sabes organizar tus archivos como un profesional.</p>
                    <button onClick={resetGame} className="bg-white text-green-600 px-8 py-3 rounded-2xl font-black hover:bg-green-50 transition">¿OTRA VEZ?</button>
                  </div>
                )}

                {/* Menú Contextual (Flotante) */}
                {contextMenu.show && (
                  <div 
                    className="absolute bg-white shadow-2xl rounded-xl w-52 py-2 z-50 border border-slate-200 animate-in fade-in zoom-in-95"
                    style={{ left: contextMenu.x, top: contextMenu.y }}
                  >
                    {contextMenu.target === 'desktop' ? (
                      <button 
                        className="w-full px-4 py-2 hover:bg-blue-600 hover:text-white flex items-center gap-3 text-slate-700 text-sm font-bold transition"
                        onClick={() => executeAction(gameStep === 8 ? 'create_txt' : 'create_folder')}
                      >
                        <Plus className="w-4 h-4" /> {gameStep === 8 ? "Nuevo Archivo de Texto" : "Crear Carpeta"}
                      </button>
                    ) : (
                      <button 
                        className="w-full px-4 py-2 hover:bg-blue-600 hover:text-white flex items-center gap-3 text-slate-700 text-sm font-bold transition"
                        onClick={() => executeAction('rename')}
                      >
                        <Edit3 className="w-4 h-4" /> Renombrar
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="max-w-5xl mx-auto text-center py-10 opacity-50">
        <p className="flex items-center justify-center gap-2 font-bold text-xs text-slate-500 uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4 text-green-600" /> Aprendizaje Seguro - 2026
        </p>
      </footer>
    </div>
  );
};

export default App;