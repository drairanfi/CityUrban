import { useState, useRef, useEffect } from 'react';

interface AnalysisResult {
  type: 'pothole' | 'trash' | 'light';
  severity: 'Alta' | 'Media' | 'Baja';
  icon: string;
  title: string;
  lat: number;
  lng: number;
}

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);

  const results: AnalysisResult[] = [
    {
      type: 'pothole',
      severity: 'Alta',
      icon: '🕳️',
      title: 'Hueco en la vía detectado',
      lat: 4.6097,
      lng: -74.0817,
    },
    {
      type: 'trash',
      severity: 'Media',
      icon: '🗑️',
      title: 'Acumulación de basura detectada',
      lat: 4.6486,
      lng: -74.0571,
    },
    {
      type: 'light',
      severity: 'Baja',
      icon: '💡',
      title: 'Luminaria dañada detectada',
      lat: 4.7110,
      lng: -74.0721,
    },
  ];

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsAnalyzing(true);
      setResult(null);
      setShowSuccess(false);

      setTimeout(() => {
        const randomResult = results[Math.floor(Math.random() * results.length)];
        setResult(randomResult);
        setIsAnalyzing(false);
      }, 2500);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmitReport = () => {
    setShowSuccess(true);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            const number = target.getAttribute('data-target');
            if (number) {
              animateCounter(target, parseInt(number));
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    const metrics = document.querySelectorAll('.metric-number');
    metrics.forEach((metric) => observer.observe(metric));

    return () => observer.disconnect();
  }, []);

  const animateCounter = (element: HTMLElement, target: number) => {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = formatNumber(target);
        clearInterval(timer);
      } else {
        element.textContent = formatNumber(Math.floor(current));
      }
    }, 30);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return num.toLocaleString('es-CO');
    }
    return num.toString();
  };

  return (
    <div className="app">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">La ciudad habla. ¿La estás escuchando?</h1>
          <p className="hero-subtitle">
            Millones de problemas urbanos sin atender por falta de visibilidad y reporte
            eficiente. Es hora de cambiar eso con tecnología que nos une.
          </p>
          <button className="cta-button" onClick={scrollToDemo}>
            Probar Demo
          </button>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">El Problema</h2>
        <div className="problems-grid">
          <div className="problem-card">
            <div className="problem-icon">🕳️</div>
            <h3 className="problem-title">Huecos en vías</h3>
            <p className="problem-desc">
              Deterioro constante de calles y avenidas que pone en riesgo la movilidad y
              seguridad de todos.
            </p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">🗑️</div>
            <h3 className="problem-title">Basura acumulada</h3>
            <p className="problem-desc">
              Puntos críticos de contaminación que afectan la salud pública y el medio
              ambiente urbano.
            </p>
          </div>
          <div className="problem-card">
            <div className="problem-icon">💡</div>
            <h3 className="problem-title">Luminarias dañadas</h3>
            <p className="problem-desc">
              Zonas oscuras que generan inseguridad y limitan la vida nocturna de las
              comunidades.
            </p>
          </div>
        </div>
        <div className="stat-highlight">
          Más del 70% de los reportes ciudadanos nunca llegan a las autoridades
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Cómo Funciona</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">01</div>
            <div className="step-icon">📸</div>
            <h3 className="step-title">Tomas una foto</h3>
            <p className="step-desc">
              Simplemente fotografía el problema urbano que encuentres en tu camino
            </p>
          </div>
          <div className="step">
            <div className="step-number">02</div>
            <div className="step-icon">🤖</div>
            <h3 className="step-title">La IA detecta y clasifica</h3>
            <p className="step-desc">
              Nuestra inteligencia artificial analiza automáticamente el tipo y severidad
              del problema
            </p>
          </div>
          <div className="step">
            <div className="step-number">03</div>
            <div className="step-icon">📍</div>
            <h3 className="step-title">Reporte geolocalizado</h3>
            <p className="step-desc">
              Se genera un reporte con ubicación GPS visible en el mapa para las
              autoridades
            </p>
          </div>
        </div>
      </section>

      <section className="section demo-section" ref={demoRef}>
        <h2 className="section-title">Demo Interactiva</h2>
        <div className="demo-container">
          {!isAnalyzing && !result && (
            <div className="upload-area" onClick={handleUploadClick}>
              <div className="upload-icon">📷</div>
              <p className="upload-text">Seleccionar imagen</p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                className="file-input"
              />
            </div>
          )}

          {isAnalyzing && (
            <div className="analyzing">
              <div className="spinner"></div>
              <p className="analyzing-text">Analizando con IA...</p>
            </div>
          )}

          {result && !isAnalyzing && (
            <div className="result">
              <div className="result-icon">{result.icon}</div>
              <h3 className="result-title">{result.title}</h3>
              <div className="result-info">
                <p className="result-detail">
                  <strong>Severidad:</strong> {result.severity}
                </p>
                <p className="result-detail">
                  <strong>Ubicación GPS:</strong> {result.lat.toFixed(4)}° N,{' '}
                  {result.lng.toFixed(4)}° W
                </p>
                <p className="result-detail">
                  <strong>Ciudad:</strong> Bogotá, CO
                </p>
              </div>
              {!showSuccess && (
                <button className="submit-button" onClick={handleSubmitReport}>
                  Enviar reporte
                </button>
              )}
              {showSuccess && (
                <div className="success-message">
                  ✅ Reporte enviado exitosamente. Las autoridades han sido notificadas.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="section impact-section">
        <h2 className="section-title">Nuestro Impacto</h2>
        <p className="vision-text">
          Estamos construyendo ciudades más habitables a través de la participación
          ciudadana y la tecnología. Cada reporte es un paso hacia espacios urbanos más
          seguros, limpios y funcionales para todos.
        </p>
        <div className="metrics-grid">
          <div className="metric">
            <div className="metric-number" data-target="1200">
              0
            </div>
            <div className="metric-label">Reportes enviados</div>
          </div>
          <div className="metric">
            <div className="metric-number" data-target="34">
              0
            </div>
            <div className="metric-label">Ciudades activas</div>
          </div>
          <div className="metric">
            <div className="metric-number" data-target="98">
              0
            </div>
            <div className="metric-label">% Precisión IA</div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-logo">CityAlert</div>
        <p className="footer-tagline">Ciudades mejores, juntos</p>
        <p className="footer-copyright">©2026 CityAlert. Tecnología cívica para el cambio.</p>
      </footer>
    </div>
  );
}

export default App;
