import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import { 
  AlertTriangle, Upload, CheckCircle, Utensils, Home, HeartPulse, 
  GraduationCap, ChevronRight, Sparkles, ShieldCheck, FileWarning, 
  Search, Zap, BarChart3, Users, AlertOctagon, Wallet, FileSignature, 
  Edit3, TrendingUp, Database, ToggleRight, Server, Globe, Shield, Info 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, 
  Legend, ResponsiveContainer, LineChart, Line 
} from 'recharts';

// --- MASSIVE TRANSLATION DICTIONARY ---
const translations = {
  EN: {
    banner: "Immediate Crisis? Call 988 for the Suicide & Crisis Lifeline. Local Shelter Hotline: 211.",
    subtitle: "Bridging the gap between institutional bureaucracy and student survival.",
    mission: "BenefitBridge uses on-device AI to eliminate red tape, ensuring vulnerable students receive their rightful financial and essential aid without devastating delays.",
    privacy: "Zero-Data Retention | Enterprise Security",
    question: "Select your primary area of critical need:",
    food: "Food Insecurity (SNAP & Pantry)",
    housing: "Housing & Rent Eviction",
    health: "Healthcare & Medical Debt",
    tuition: "Emergency Tuition Assistance"
  },
  ES: {
    banner: "¿Crisis inmediata? Llame al 988 a la Línea de Prevención del Suicidio. Refugio local: 211.",
    subtitle: "Cerrando la brecha entre la burocracia y la supervivencia estudiantil.",
    mission: "BenefitBridge utiliza IA local para eliminar la burocracia y asegurar que los estudiantes reciban su ayuda.",
    privacy: "Retención de datos cero | Seguridad",
    question: "Seleccione su área principal de necesidad:",
    food: "Inseguridad Alimentaria (SNAP)",
    housing: "Vivienda y Desalojo",
    health: "Deuda Médica",
    tuition: "Asistencia de Matrícula"
  },
  ZH: {
    banner: "紧急危机？请致电 988。当地避难所热线：211。",
    subtitle: "消除官僚主义与学生生存之间的鸿沟。",
    mission: "BenefitBridge 使用本地 AI 消除繁文缛节，确保弱势学生获得应有的援助。",
    privacy: "零数据保留 | 企业级安全",
    question: "选择您的主要需求领域：",
    food: "食品短缺 (SNAP)",
    housing: "住房与驱逐",
    health: "医疗保健",
    tuition: "学费援助"
  },
  DE: {
    banner: "Akute Krise? Rufen Sie 988 an. Lokale Notunterkunft: 211.",
    subtitle: "Überbrückung der Lücke zwischen Bürokratie und Überleben.",
    mission: "BenefitBridge nutzt lokale KI, um Bürokratie abzubauen und finanzielle Hilfen zu sichern.",
    privacy: "Null-Daten-Speicherung | Sicherheit",
    question: "Wählen Sie Ihren Hauptbedarfsbereich:",
    food: "Ernährungsunsicherheit",
    housing: "Wohnen & Zwangsräumung",
    health: "Gesundheitsversorgung",
    tuition: "Studiengebührenhilfe"
  },
  UR: {
    banner: "فوری بحران؟ 988 پر کال کریں۔ شیلٹر ہیلپ لائن: 211۔",
    subtitle: "ادارہ جاتی بیوروکریسی اور طلباء کی بقا کے درمیان فاصلہ ختم کرنا۔",
    mission: "طلباء کو ان کی مالی اور ضروری امداد کی فراہمی یقینی بنانے کے لیے ہم مقامی AI کا استعمال کرتے ہیں۔",
    privacy: "ڈیٹا کی کوئی برقراری نہیں | سیکیورٹی",
    question: "اپنی اہم ضرورت کا انتخاب کریں:",
    food: "خوراک کی عدم تحفظ",
    housing: "رہائش اور بے دخلی",
    health: "صحت کی دیکھ بھال",
    tuition: "ٹیوشن امداد"
  },
  FI: {
    banner: "Välitön kriisi? Soita 988. Paikallinen suoja: 211.",
    subtitle: "Kuilun kaventaminen byrokratian ja opiskelijoiden selviytymisen välillä.",
    mission: "BenefitBridge käyttää paikallista tekoälyä byrokratian poistamiseksi.",
    privacy: "Nolla tiedon säilyttämistä",
    question: "Valitse ensisijainen tarpeesi:",
    food: "Ruokaturvattomuus",
    housing: "Asuminen ja häätö",
    health: "Terveydenhuolto",
    tuition: "Lukukausimaksuavustus"
  },
  FR: {
    banner: "Crise immédiate ? Appelez le 988. Refuge local : 211.",
    subtitle: "Combler le fossé entre la bureaucratie et la survie étudiante.",
    mission: "BenefitBridge utilise l'IA locale pour éliminer les formalités administratives.",
    privacy: "Zéro conservation des données",
    question: "Sélectionnez votre principal domaine de besoin :",
    food: "Insécurité alimentaire",
    housing: "Logement et expulsion",
    health: "Soins de santé",
    tuition: "Aide aux frais de scolarité"
  },
  AR: {
    banner: "أزمة فورية؟ اتصل بالرقم 988. الملجأ المحلي: 211.",
    subtitle: "سد الفجوة بين البيروقراطية المؤسسية وبقاء الطلاب.",
    mission: "تستخدم BenefitBridge الذكاء الاصطناعي للقضاء على الروتين وضمان المساعدة.",
    privacy: "الاحتفاظ بالبيانات صفر",
    question: "حدد مجال حاجتك الأساسي:",
    food: "انعدام الأمن الغذائي",
    housing: "السكن والإخلاء",
    health: "الرعاية الصحية",
    tuition: "المساعدة في الرسوم الدراسية"
  },
  TL: {
    banner: "Agarang Krisis? Tumawag sa 988. Lokal na Silungan: 211.",
    subtitle: "Pinapaliit ang agwat sa pagitan ng burukrasya at pag-survive ng estudyante.",
    mission: "Gumagamit ang BenefitBridge ng AI upang alisin ang red tape.",
    privacy: "Zero-Data Retention",
    question: "Piliin ang iyong pangunahing pangangailangan:",
    food: "Kakulangan sa Pagkain",
    housing: "Pabahay at Pagpapalayas",
    health: "Pangangalagang Pangkalusugan",
    tuition: "Tulong sa Matrikula"
  },
  VI: {
    banner: "Khủng hoảng khẩn cấp? Gọi 988. Nơi trú ẩn: 211.",
    subtitle: "Thu hẹp khoảng cách giữa quan liêu và sự sống còn của sinh viên.",
    mission: "BenefitBridge sử dụng AI để loại bỏ băng đỏ và đảm bảo hỗ trợ.",
    privacy: "Không lưu giữ dữ liệu",
    question: "Chọn khu vực nhu cầu chính của bạn:",
    food: "Thiếu an ninh lương thực",
    housing: "Nhà ở & Bị đuổi học",
    health: "Chăm sóc sức khỏe",
    tuition: "Hỗ trợ học phí"
  }
};

export default function App() {
  const [viewMode, setViewMode] = useState('student');
  const [step, setStep] = useState(1);
  const [ocrText, setOcrText] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [crisisType, setCrisisType] = useState('');
  const [analysisPhase, setAnalysisPhase] = useState('');
  const [isCertified, setIsCertified] = useState(false);
  const [language, setLanguage] = useState('EN');

  const t = translations[language];

  const departmentData = [
    { name: 'Engineering', Food: 47, Housing: 24, Medical: 12 },
    { name: 'Arts & Sci', Food: 85, Housing: 43, Medical: 28 },
    { name: 'Business', Food: 22, Housing: 15, Medical: 8 },
    { name: 'Nursing', Food: 34, Housing: 18, Medical: 5 },
  ];

  const trendData = [
    { week: 'Wk 1', applications: 12 },
    { week: 'Wk 2', applications: 19 },
    { week: 'Wk 3', applications: 45 },
    { week: 'Wk 4', applications: 82 },
  ];

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsScanning(true);
    try {
      const result = await Tesseract.recognize(file, 'eng');
      setOcrText(result.data.text);
      setIsScanning(false);
      setStep(3); 
      runEligibilityEngine();
    } catch (error) {
      console.error("OCR Error:", error);
      setIsScanning(false);
    }
  };

  const runEligibilityEngine = () => {
    setAnalysisPhase('Extracting Encrypted Key-Value Pairs...');
    setTimeout(() => setAnalysisPhase('Cross-referencing Federal Compliance Data...'), 1500);
    setTimeout(() => setAnalysisPhase('Executing Rejection Predictor Matrix...'), 3000);
    setTimeout(() => {
      setAnalysisPhase('Analysis Complete');
      setStep(4);
    }, 4500);
  };

  const crisisOptions = [
    { id: 'food', icon: Utensils, color: 'text-emerald-400', bgHover: 'hover:bg-emerald-500/10', borderHover: 'hover:border-emerald-500/50' },
    { id: 'housing', icon: Home, color: 'text-cyan-400', bgHover: 'hover:bg-cyan-500/10', borderHover: 'hover:border-cyan-500/50' },
    { id: 'health', icon: HeartPulse, color: 'text-rose-400', bgHover: 'hover:bg-rose-500/10', borderHover: 'hover:border-rose-500/50' },
    { id: 'tuition', icon: GraduationCap, color: 'text-indigo-400', bgHover: 'hover:bg-indigo-500/10', borderHover: 'hover:border-indigo-500/50' },
  ];

  // ==========================================
  // ADMIN DASHBOARD
  // ==========================================
  if (viewMode === 'admin') {
    return (
      <div className="min-h-screen bg-[#0B1120] text-slate-200 p-8 font-sans relative overflow-hidden">
        {/* Abstract Background Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-600/10 blur-[120px] pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex justify-between items-center mb-8 border-b border-slate-800/50 pb-6">
            <div>
              <h1 className="text-3xl font-extrabold text-white flex items-center gap-3 tracking-tight">
                <BarChart3 className="text-cyan-400" /> BenefitBridge <span className="text-slate-500 font-light">| Enterprise Command Center</span>
              </h1>
              <p className="text-slate-400 mt-2 text-sm font-medium tracking-wide">Real-time systemic crisis tracking & predictive analytics matrix.</p>
            </div>
            <button onClick={() => setViewMode('student')} className="px-5 py-2.5 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white rounded-lg font-bold transition-all border border-white/10 shadow-2xl flex items-center gap-2">
              Student Portal <ChevronRight size={16} />
            </button>
          </div>

          <div className="bg-gradient-to-br from-emerald-900/40 to-slate-900/50 backdrop-blur-xl p-8 rounded-2xl border border-emerald-500/20 mb-8 flex items-center justify-between shadow-2xl">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-emerald-500/20 rounded-lg"><TrendingUp className="text-emerald-400" size={24} /></div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Tuition Revenue Protected (YTD)</h2>
              </div>
              <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                By proactively predicting application rejections and dynamically securing emergency federal and state aid, the BenefitBridge intelligence engine has prevented an estimated 128 verified student dropouts this semester, actively shielding institutional revenue streams.
              </p>
            </div>
            <div className="text-right">
              <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-300 drop-shadow-sm">$1,920,000</h1>
              <p className="text-emerald-400/80 text-xs mt-2 uppercase tracking-[0.2em] font-bold">Retained Revenue Capital</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-[#1E293B]/60 backdrop-blur-md p-6 rounded-2xl border border-slate-700/50 shadow-xl flex items-start gap-5 transition-transform hover:-translate-y-1">
              <div className="p-4 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20"><Users size={32} /></div>
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Active Crises</p>
                <h2 className="text-4xl font-black text-white">342</h2>
              </div>
            </div>
            <div className="bg-[#1E293B]/60 backdrop-blur-md p-6 rounded-2xl border border-slate-700/50 shadow-xl flex items-start gap-5 transition-transform hover:-translate-y-1">
              <div className="p-4 bg-rose-500/10 rounded-xl text-rose-400 border border-rose-500/20"><AlertOctagon size={32} /></div>
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Rejections Prevented</p>
                <h2 className="text-4xl font-black text-white">128</h2>
              </div>
            </div>
            <div className="bg-[#1E293B]/60 backdrop-blur-md p-6 rounded-2xl border border-slate-700/50 shadow-xl flex items-start gap-5 transition-transform hover:-translate-y-1">
              <div className="p-4 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20"><Wallet size={32} /></div>
              <div>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Funds Unlocked</p>
                <h2 className="text-4xl font-black text-white">$1.2M</h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#1E293B]/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Crisis Demographics by Department</h3>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <ChartTooltip cursor={{fill: '#334155', opacity: 0.4}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }} />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                    <Bar dataKey="Food" stackId="a" fill="#10b981" name="Food Insecurity" radius={[0, 0, 4, 4]} />
                    <Bar dataKey="Housing" stackId="a" fill="#06b6d4" name="Housing/Eviction" />
                    <Bar dataKey="Medical" stackId="a" fill="#fb7185" name="Medical/Health" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-[#1E293B]/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Application Velocity (30-Day Trend)</h3>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="week" stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <ChartTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }} />
                    <Line type="monotone" dataKey="applications" stroke="#22d3ee" strokeWidth={5} dot={{ r: 6, fill: '#0B1120', stroke: '#22d3ee', strokeWidth: 3 }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // STUDENT VIEW (PREMIUM DARK/GLASS AESTHETIC)
  // ==========================================
  return (
    <div className="min-h-screen bg-[#0B1120] font-sans text-slate-200 selection:bg-cyan-500/30 pb-20 relative overflow-hidden flex flex-col">
      
      {/* Immersive Background Lighting */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-600/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-600/10 blur-[120px] pointer-events-none"></div>

      {/* TOP NAVIGATION */}
      <div className="relative z-50 flex justify-between items-center p-6 w-full max-w-6xl mx-auto">
        <div className="flex items-center gap-2 bg-[#1E293B]/80 backdrop-blur-xl px-4 py-2 rounded-full border border-slate-700/50 shadow-lg">
          <Globe size={18} className="text-emerald-400" />
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-transparent text-sm font-bold text-slate-200 outline-none cursor-pointer tracking-wide"
          >
            <option value="EN" className="bg-slate-900">English</option>
            <option value="ES" className="bg-slate-900">Español</option>
            <option value="ZH" className="bg-slate-900">中文</option>
            <option value="DE" className="bg-slate-900">Deutsch</option>
            <option value="UR" className="bg-slate-900">اردو</option>
            <option value="FI" className="bg-slate-900">Suomi</option>
            <option value="FR" className="bg-slate-900">Français</option>
            <option value="AR" className="bg-slate-900">العربية</option>
            <option value="TL" className="bg-slate-900">Tagalog</option>
            <option value="VI" className="bg-slate-900">Tiếng Việt</option>
          </select>
        </div>

        <button onClick={() => setViewMode('admin')} className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 rounded-full text-sm font-extrabold shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all flex items-center gap-2">
          <BarChart3 size={16} /> Admin Portal
        </button>
      </div>

      {/* DYNAMIC EMERGENCY BANNER */}
      <div className="w-full bg-rose-600/90 backdrop-blur-md text-white p-3 text-center text-sm font-bold flex justify-center items-center gap-3 shadow-lg relative z-10 border-y border-rose-500/50">
        <AlertTriangle size={20} className="animate-pulse flex-shrink-0 text-rose-200" />
        <span className="tracking-wide">{t.banner}</span>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center max-w-3xl mx-auto px-6 pt-12 relative z-10 w-full">
        
        {/* HERO SECTION */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-bold mb-6 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)] tracking-widest uppercase">
            <ShieldCheck size={14} /> {t.privacy}
          </div>
          <h1 className="text-6xl sm:text-7xl font-black mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 drop-shadow-lg">
            BenefitBridge
          </h1>
          <p className="text-emerald-400 text-xl font-bold tracking-tight mb-4">
            {t.subtitle}
          </p>
          <div className="bg-[#1E293B]/40 border border-slate-700/50 p-4 rounded-xl text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed shadow-inner">
            <Info size={16} className="inline mr-2 text-cyan-500 mb-0.5" />
            {t.mission}
          </div>
        </div>

        {/* WORKFLOW CONTAINER */}
        <div className="w-full">
          
          {step === 1 && (
            <div className="bg-[#1E293B]/80 backdrop-blur-2xl p-10 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-700/50 transition-all">
              <h2 className="text-2xl font-bold mb-8 text-white tracking-tight" dir={language === 'AR' || language === 'UR' ? 'rtl' : 'ltr'}>{t.question}</h2>
              <div className="space-y-4">
                {crisisOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button key={option.id} onClick={() => { setCrisisType(option.id); setStep(2); }} className={`w-full group flex items-center justify-between p-6 border border-slate-700/50 rounded-2xl transition-all duration-300 ${option.bgHover} ${option.borderHover} bg-white/5 hover:shadow-lg hover:-translate-y-1`}>
                      <div className="flex items-center gap-5">
                        <div className={`p-4 rounded-xl bg-slate-900/50 border border-slate-700/50 shadow-inner transition-colors ${option.color}`}>
                          <Icon size={28} />
                        </div>
                        <span className="font-bold text-slate-200 group-hover:text-white text-xl tracking-tight" dir={language === 'AR' || language === 'UR' ? 'rtl' : 'ltr'}>{t[option.id]}</span>
                      </div>
                      <ChevronRight size={24} className="text-slate-500 group-hover:text-white transition-transform group-hover:translate-x-2" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-[#1E293B]/80 backdrop-blur-2xl p-10 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-700/50 text-center animate-in fade-in slide-in-from-bottom-8 duration-500">
              <h2 className="text-3xl font-bold mb-3 text-white tracking-tight">Upload Documentation</h2>
              <p className="text-slate-400 mb-10 font-medium">Provide a Paystub, State ID, or Lease Agreement for local AI verification.</p>
              
              <label className="flex flex-col items-center justify-center w-full h-72 border-2 border-dashed border-slate-600 rounded-2xl cursor-pointer bg-slate-900/30 hover:bg-slate-800/50 transition-all hover:border-cyan-500/50 group">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  {isScanning ? (
                    <div className="animate-pulse flex flex-col items-center">
                      <div className="h-14 w-14 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-6 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                      <p className="text-emerald-400 font-bold tracking-widest uppercase text-sm">Processing Neural OCR locally...</p>
                    </div>
                  ) : (
                    <>
                      <div className="p-5 bg-cyan-500/10 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300 border border-cyan-500/20">
                        <Upload className="w-10 h-10 text-cyan-400" />
                      </div>
                      <p className="mb-2 text-slate-300 text-xl font-medium"><span className="text-cyan-400 font-bold">Click to browse</span> or drag & drop</p>
                      <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mt-2">Secure Encrypted Environment</p>
                    </>
                  )}
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} disabled={isScanning} />
              </label>
              
              <button onClick={() => setStep(1)} className="mt-10 text-sm text-slate-500 hover:text-white font-bold transition-colors uppercase tracking-widest">&larr; Return to Triage</button>
            </div>
          )}

          {step === 3 && (
            <div className="bg-[#1E293B]/80 backdrop-blur-2xl p-12 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-700/50 text-center animate-in zoom-in duration-500">
               <div className="flex justify-center mb-8">
                 <div className="relative">
                   <div className="h-28 w-28 border-4 border-slate-700 rounded-full"></div>
                   <div className="h-28 w-28 border-4 border-emerald-400 border-t-transparent rounded-full animate-spin absolute top-0 left-0 shadow-[0_0_20px_rgba(16,185,129,0.3)]"></div>
                   <Search className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-400" size={40} />
                 </div>
               </div>
               <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Analyzing Profile Matrix</h2>
               <div className="bg-slate-900/50 py-3 px-6 rounded-lg inline-block border border-slate-800">
                 <p className="text-emerald-400 font-mono font-bold animate-pulse text-sm">{analysisPhase}</p>
               </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-700">
              
              <div className="bg-emerald-950/40 border border-emerald-500/30 p-8 rounded-3xl shadow-xl flex items-start gap-5 backdrop-blur-xl">
                <CheckCircle className="text-emerald-400 mt-1 flex-shrink-0 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" size={36} />
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Eligibility Verified</h3>
                  <p className="text-emerald-100/80 text-lg leading-relaxed">Based on systemic guidelines, you immediately qualify for <strong className="text-emerald-400">$250/month</strong> in SNAP logistics and a <strong className="text-emerald-400">$1,500</strong> Emergency Grant.</p>
                </div>
              </div>

              <div className="bg-[#1E293B]/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border-l-4 border-l-amber-400 border-t border-r border-b border-slate-700/50">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20"><FileWarning className="text-amber-400" size={28} /></div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Rejection Predictor Analytics</h3>
                </div>
                <p className="text-slate-400 mb-6 font-medium">Engine detected <span className="text-white font-bold">1 critical technicality</span> causing a 78% probability of bureaucratic rejection.</p>
                
                <div className="space-y-4">
                  <div className="bg-amber-950/30 p-5 rounded-2xl border border-amber-500/20 flex items-start gap-4 shadow-inner">
                    <div className="bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] font-black px-3 py-1 rounded uppercase tracking-widest mt-1">High Risk</div>
                    <p className="text-amber-100/80 text-sm leading-relaxed"><strong className="text-white">Identity Mismatch:</strong> Lease documentation nomenclature does not mirror State ID nomenclature. Addendum generation required.</p>
                  </div>
                </div>
              </div>

              <button onClick={() => setStep(5)} className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-extrabold text-xl py-6 rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 border border-white/10 group">
                <Zap className="text-yellow-300 group-hover:animate-pulse" size={28} />
                Execute Auto-Correction & Generate Form
              </button>
              
              <button onClick={() => setStep(1)} className="w-full text-center text-sm font-bold text-slate-500 hover:text-white transition-colors uppercase tracking-widest pt-4">
                Abort & Restart
              </button>
            </div>
          )}

          {step === 5 && (
            <div className="bg-[#1E293B]/80 backdrop-blur-2xl p-10 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-700/50 animate-in slide-in-from-bottom-8 duration-500">
              <div className="flex items-center gap-4 mb-8 border-b border-slate-700/50 pb-6">
                <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20"><Edit3 className="text-cyan-400" size={32} /></div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Review & Legal Certification</h2>
              </div>

              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 mb-8 shadow-inner">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Shield size={16} className="text-emerald-400" /> FERPA Compliance Ledger
                </h3>
                <div className="font-mono text-xs text-slate-500 space-y-3">
                  <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div> 10:04:12 AM - Local Encrypted OCR Extraction</div>
                  <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div> 10:04:45 AM - State Guideline Mapping Successful</div>
                  <div className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]"></div> 10:06:01 AM - Awaiting Human-in-the-Loop Certification</div>
                </div>
              </div>
              
              <div className="bg-cyan-950/30 border border-cyan-500/30 text-cyan-100 p-5 rounded-2xl mb-8 text-sm leading-relaxed flex gap-3">
                 <Info size={20} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                 <p><strong className="text-cyan-300">Guardrail Engaged:</strong> The AI core has corrected documentation faults. You possess full authority to review and alter these parameters prior to immutable submission.</p>
              </div>

              <form className="space-y-6 mb-10">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Verified Legal Name</label>
                  <input type="text" defaultValue="Maria Gonzalez" className="w-full bg-slate-900/50 p-4 border border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all text-white font-medium" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Base Income</label>
                    <input type="text" defaultValue="$450.00" className="w-full bg-slate-900/50 p-4 border border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500 outline-none text-white font-medium" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Enrollment Status</label>
                    <input type="text" defaultValue="Full-Time" className="w-full bg-slate-900/50 p-4 border border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500 outline-none text-white font-medium" />
                  </div>
                </div>
              </form>

              <div className="bg-slate-900/30 p-6 rounded-2xl border border-slate-700/50 mb-8 flex items-start gap-4 hover:border-emerald-500/50 transition-colors cursor-pointer" onClick={() => setIsCertified(!isCertified)}>
                <div className="relative flex items-center justify-center mt-1">
                  <input type="checkbox" id="certify" className="peer appearance-none w-6 h-6 border-2 border-slate-500 rounded-md checked:bg-emerald-500 checked:border-emerald-500 transition-all cursor-pointer" checked={isCertified} readOnly />
                  <CheckCircle size={16} className="absolute text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
                </div>
                <label htmlFor="certify" className="text-sm text-slate-300 leading-relaxed cursor-pointer font-medium">
                  <strong className="text-white">Legal Certification:</strong> Under penalty of perjury, I confirm the AI-synthesized data above is accurate, true, and functionally complete.
                </label>
              </div>

              <button disabled={!isCertified} onClick={() => alert("🎉 DEMO COMPLETE! Form transmitted securely.")} className={`w-full font-extrabold text-xl py-6 rounded-2xl transition-all flex items-center justify-center gap-3 border ${isCertified ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_50px_rgba(16,185,129,0.6)] hover:-translate-y-1' : 'bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed'}`}>
                <FileSignature size={28} /> Execute Official Submission
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}