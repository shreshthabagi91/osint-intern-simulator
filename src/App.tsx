import React, { useState, useEffect } from 'react';
import { 
  Search, 
  User, 
  Mail, 
  Globe, 
  Image as ImageIcon, 
  Clock, 
  BookOpen, 
  LayoutDashboard,
  ChevronRight,
  Info,
  Shield,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  FileSearch,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ModuleType, UsernameResult, EmailResult, DomainResult, TimelineEvent } from './types';

// --- Components ---

const AIAnalyst = ({ data, context }: { data: any, context: string }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data, context })
      });
      const result = await response.json();
      if (result.error) throw new Error(result.error);
      setAnalysis(result.analysis);
    } catch (err: any) {
      setError(err.message || 'Failed to get AI analysis');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 p-4 bg-blue-600/5 border border-blue-500/20 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-400" />
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">AI Investigation Analyst</h4>
        </div>
        {!analysis && !loading && (
          <button 
            onClick={getAnalysis}
            className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg transition-colors"
          >
            Generate Analysis
          </button>
        )}
      </div>

      {loading && (
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <div className="w-4 h-4 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
          <span>AI is processing investigation data...</span>
        </div>
      )}

      {error && (
        <div className="text-xs text-red-400 flex items-center gap-2">
          <AlertTriangle className="w-3 h-3" />
          {error}
        </div>
      )}

      {analysis && (
        <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
          {analysis}
        </div>
      )}
    </div>
  );
};

const Tooltip = ({ text }: { text: string }) => (
  <div className="group relative inline-block ml-1 cursor-help">
    <Info className="w-4 h-4 text-blue-400 inline" />
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-xs rounded shadow-xl z-50 border border-slate-700">
      {text}
      <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></div>
    </div>
  </div>
);

const ModuleHeader = ({ title, description, icon: Icon }: { title: string, description: string, icon: any }) => (
  <div className="mb-8">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 bg-blue-500/10 rounded-lg">
        <Icon className="w-6 h-6 text-blue-500" />
      </div>
      <h2 className="text-2xl font-bold text-slate-100">{title}</h2>
    </div>
    <p className="text-slate-400">{description}</p>
  </div>
);

const Card = ({ children, title, icon: Icon }: { children: React.ReactNode, title?: string, icon?: any, key?: any }) => (
  <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 backdrop-blur-sm">
    {title && (
      <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-3">
        {Icon && <Icon className="w-4 h-4 text-blue-400" />}
        <h3 className="font-semibold text-slate-200 uppercase tracking-wider text-xs">{title}</h3>
      </div>
    )}
    {children}
  </div>
);

// --- Modules ---

const Dashboard = ({ onNavigate }: { onNavigate: (m: ModuleType) => void }) => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-blue-900/20">
        <h3 className="text-lg font-semibold mb-2">Welcome, Intern</h3>
        <p className="text-blue-100 text-sm mb-4">You are currently in the OSINT Simulation Lab. Start an investigation by selecting a module.</p>
        <div className="flex items-center gap-2 text-xs font-mono bg-white/10 p-2 rounded">
          <Shield className="w-3 h-3" />
          <span>STATUS: TRAINING_MODE_ACTIVE</span>
        </div>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-slate-100 font-semibold">Training Progress</h3>
          <span className="text-blue-400 text-sm font-bold">40%</span>
        </div>
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div className="bg-blue-500 h-full w-[40%] transition-all duration-500"></div>
        </div>
        <p className="text-slate-500 text-xs mt-4">Complete all modules to finish your internship orientation.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <h3 className="text-slate-100 font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { msg: "Username search completed", time: "2m ago" },
            { msg: "Email breach check performed", time: "15m ago" }
          ].map((item, i) => (
            <div key={i} className="flex justify-between text-xs">
              <span className="text-slate-400">{item.msg}</span>
              <span className="text-slate-600">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[
        { id: 'username', name: 'Username Search', icon: User, desc: 'Find social profiles and forum activity.' },
        { id: 'email', name: 'Email Intelligence', icon: Mail, desc: 'Check for breaches and domain info.' },
        { id: 'domain', name: 'Domain Lookup', icon: Globe, desc: 'Analyze WHOIS and DNS records.' },
        { id: 'image', name: 'Metadata Analysis', icon: ImageIcon, desc: 'Extract hidden info from images.' },
        { id: 'timeline', name: 'Activity Timeline', icon: Clock, desc: 'Visualize digital footprints.' },
        { id: 'learning', name: 'Learning Insights', icon: BookOpen, desc: 'Learn OSINT theory and ethics.' }
      ].map((module) => (
        <button
          key={module.id}
          onClick={() => onNavigate(module.id as ModuleType)}
          className="group p-4 bg-slate-900/40 border border-slate-800 rounded-xl hover:border-blue-500/50 transition-all text-left"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-blue-500/10 transition-colors">
              <module.icon className="w-5 h-5 text-slate-400 group-hover:text-blue-400" />
            </div>
            <span className="font-semibold text-slate-200">{module.name}</span>
          </div>
          <p className="text-xs text-slate-500">{module.desc}</p>
        </button>
      ))}
    </div>
  </div>
);

const UsernameModule = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<UsernameResult | null>(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query) return;
    setSearching(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch(`/api/search/username/${query}`);
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Search failed');
      }
      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <ModuleHeader 
        title="Username Investigation" 
        description="Search for a handle across multiple platforms to identify a target's digital presence."
        icon={User}
      />

      <div className="flex gap-2 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Enter username (e.g., cyber_ghost99)"
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <button 
          onClick={handleSearch}
          disabled={searching}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          {searching ? 'Searching...' : 'Search'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <Card title="Social Profiles" icon={ExternalLink}>
              <div className="space-y-4">
                {result.profiles.map((p, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <div>
                      <div className="text-sm font-medium text-slate-200">{p.platform}</div>
                      <div className="text-xs text-blue-400">{p.url}</div>
                    </div>
                    <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${p.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-700 text-slate-400'}`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-6">
              <Card title="Forum Activity" icon={Database}>
                <div className="space-y-3">
                  {result.forumActivity.map((f, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">{f.site}</span>
                      <div className="text-right">
                        <div className="text-slate-200">{f.postCount} posts</div>
                        <div className="text-[10px] text-slate-500">Last seen: {f.lastSeen}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card title="Email Patterns" icon={Mail}>
                <div className="space-y-2">
                  {result.emailPatterns.map((p, i) => (
                    <div key={i} className="font-mono text-sm text-slate-300 bg-slate-800 p-2 rounded border border-slate-700">
                      {p}
                    </div>
                  ))}
                  <p className="text-[10px] text-slate-500 mt-2">
                    <Info className="w-3 h-3 inline mr-1" />
                    Patterns found via password reset pages and forum leaks.
                  </p>
                </div>
              </Card>
            </div>
            <div className="md:col-span-2">
              <AIAnalyst data={result} context={`Username investigation for handle: ${result.username}`} />
            </div>
          </motion.div>
        ) : error && !searching ? (
          <div className="text-center py-12 bg-slate-900/30 border border-dashed border-slate-800 rounded-xl">
            <AlertTriangle className="w-8 h-8 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500">{error}. Try "cyber_ghost99".</p>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

const EmailModule = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<EmailResult | null>(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query) return;
    setSearching(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch(`/api/search/email/${query}`);
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Analysis failed');
      }
      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <ModuleHeader 
        title="Email Intelligence" 
        description="Analyze an email address for domain validity and historical breach exposure."
        icon={Mail}
      />

      <div className="flex gap-2 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Enter email (e.g., target@example.com)"
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <button 
          onClick={handleSearch}
          disabled={searching}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          {searching ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <Card title="Domain & Infrastructure" icon={Globe}>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Provider</span>
                  <span className="text-slate-200 font-medium">{result.domainInfo.provider}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Disposable Check</span>
                  <span className={`flex items-center gap-1 text-xs font-bold ${result.domainInfo.isDisposable ? 'text-red-400' : 'text-emerald-400'}`}>
                    {result.domainInfo.isDisposable ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                    {result.domainInfo.isDisposable ? 'DISPOSABLE' : 'CLEAN'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-xs block mb-2">MX Records</span>
                  <div className="space-y-1">
                    {result.domainInfo.mxRecords.map((mx, i) => (
                      <div key={i} className="text-xs font-mono text-slate-300 bg-slate-800/50 p-2 rounded">{mx}</div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Breach Exposure" icon={AlertTriangle}>
              <div className="space-y-4">
                {result.breaches.map((b, i) => (
                  <div key={i} className="p-3 bg-red-500/5 border border-red-500/20 rounded-lg">
                    <div className="text-sm font-bold text-red-400 mb-1">{b.name}</div>
                    <div className="text-[10px] text-slate-400">Exposed: {b.dataExposed.join(', ')}</div>
                  </div>
                ))}
                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-400 text-xs block mb-2">Associated Services</span>
                  <div className="flex flex-wrap gap-2">
                    {result.associatedAccounts.map((acc, i) => (
                      <span key={i} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">
                        {acc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
            <div className="md:col-span-2">
              <AIAnalyst data={result} context={`Email intelligence analysis for: ${result.address}`} />
            </div>
          </motion.div>
        ) : error && !searching ? (
          <div className="text-center py-12">
            <p className="text-slate-500">{error}. Try "target@example.com".</p>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

const DomainModule = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<DomainResult | null>(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query) return;
    setSearching(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch(`/api/search/domain/${query}`);
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Query failed');
      }
      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <ModuleHeader 
        title="Domain Investigation" 
        description="Retrieve WHOIS data, DNS records, and discover subdomains for infrastructure mapping."
        icon={Globe}
      />

      <div className="flex gap-2 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Enter domain (e.g., secure-corp.net)"
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <button 
          onClick={handleSearch}
          disabled={searching}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          {searching ? 'Querying...' : 'Query'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card title="WHOIS Information" icon={FileSearch}>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Registrar</span><span className="text-slate-200">{result.whois.registrar}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Created</span><span className="text-slate-200">{result.whois.creationDate}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Expires</span><span className="text-slate-200">{result.whois.expiryDate}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Registrant</span><span className="text-blue-400 text-xs">{result.whois.registrant}</span></div>
                </div>
              </Card>

              <Card title="DNS Records" icon={Database}>
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] text-blue-400 font-bold block mb-1">A RECORDS</span>
                    {result.dns.A.map((ip, i) => <div key={i} className="text-xs font-mono text-slate-300">{ip}</div>)}
                  </div>
                  <div>
                    <span className="text-[10px] text-blue-400 font-bold block mb-1">TXT RECORDS</span>
                    {result.dns.TXT.map((txt, i) => <div key={i} className="text-[10px] font-mono text-slate-400 break-all">{txt}</div>)}
                  </div>
                </div>
              </Card>
            </div>

            <Card title="Discovered Subdomains" icon={ChevronRight}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {result.subdomains.map((sub, i) => (
                  <div key={i} className="text-xs p-2 bg-slate-800/50 border border-slate-700 rounded text-slate-300 hover:border-blue-500/50 transition-colors cursor-default">
                    {sub}
                  </div>
                ))}
              </div>
            </Card>
            <AIAnalyst data={result} context={`Domain investigation for: ${result.domain}`} />
          </motion.div>
        ) : error && !searching ? (
          <div className="text-center py-12">
            <p className="text-slate-500">{error}. Try "secure-corp.net".</p>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

const ImageModule = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const simulateUpload = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setResult({
        filename: "IMG_20240315_1422.jpg",
        make: "Apple",
        model: "iPhone 15 Pro",
        date: "2024-03-15 14:22:10",
        gps: {
          lat: "40.7128° N",
          lng: "74.0060° W",
          location: "New York, NY"
        },
        software: "iOS 17.4",
        exposure: "1/500s, f/1.8, ISO 50"
      });
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <ModuleHeader 
        title="Image Metadata Analyzer" 
        description="Extract EXIF data from images to reveal camera settings, timestamps, and location data."
        icon={ImageIcon}
      />

      {!result && !analyzing ? (
        <div 
          onClick={simulateUpload}
          className="border-2 border-dashed border-slate-800 rounded-2xl p-12 text-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-pointer group"
        >
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 transition-colors">
            <ImageIcon className="w-8 h-8 text-slate-500 group-hover:text-blue-400" />
          </div>
          <h3 className="text-slate-200 font-semibold mb-2">Click to upload image</h3>
          <p className="text-slate-500 text-sm">Simulate an EXIF extraction (no real file needed for this demo)</p>
        </div>
      ) : analyzing ? (
        <div className="text-center py-12">
          <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 animate-pulse">Extracting metadata chunks...</p>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
            <div className="aspect-video bg-slate-900 flex items-center justify-center relative">
              <ImageIcon className="w-12 h-12 text-slate-800" />
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] text-white font-mono">
                {result.filename}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-slate-200 font-bold mb-4">Camera & Exposure</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">Make</span><span className="text-slate-300">{result.make}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Model</span><span className="text-slate-300">{result.model}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Exposure</span><span className="text-slate-300">{result.exposure}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Software</span><span className="text-slate-300">{result.software}</span></div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card title="Geographic Data" icon={Globe}>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-500/10 rounded">
                    <Globe className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold">Coordinates</div>
                    <div className="text-slate-200 font-mono text-sm">{result.gps.lat}, {result.gps.lng}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-bold">Resolved Location</div>
                    <div className="text-slate-200 text-sm">{result.gps.location}</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Temporal Data" icon={Clock}>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-slate-500" />
                <span className="text-slate-200 text-sm">{result.date}</span>
              </div>
            </Card>

            <button 
              onClick={() => setResult(null)}
              className="w-full py-2 border border-slate-800 rounded-lg text-slate-400 hover:bg-slate-800 transition-colors text-sm"
            >
              Reset Analyzer
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

const TimelineModule = () => {
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/timeline')
      .then(res => res.json())
      .then(data => {
        setTimeline(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-12 text-slate-500">Loading timeline...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <ModuleHeader 
        title="Digital Footprint Timeline" 
        description="A chronological view of simulated events and digital traces discovered during the investigation."
        icon={Clock}
      />

      <div className="relative border-l-2 border-slate-800 ml-4 pl-8 space-y-12 py-4">
        {timeline.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative"
          >
            <div className="absolute -left-[41px] top-0 w-4 h-4 bg-slate-900 border-2 border-blue-500 rounded-full"></div>
            <div className="mb-1">
              <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">{item.date}</span>
              <span className="ml-3 text-[10px] text-slate-500 uppercase tracking-widest font-bold">{item.category}</span>
            </div>
            <h3 className="text-slate-200 font-medium">{item.event}</h3>
          </motion.div>
        ))}
      </div>
      <AIAnalyst data={timeline} context="Digital footprint timeline analysis" />
    </div>
  );
};

const LearningInsights = () => {
  const insights = [
    {
      title: "What is OSINT?",
      content: "Open Source Intelligence (OSINT) is the collection and analysis of data gathered from public sources to produce actionable intelligence.",
      icon: Shield
    },
    {
      title: "The OSINT Cycle",
      content: "1. Planning 2. Collection 3. Processing 4. Analysis 5. Dissemination. It's not just about finding data, but understanding what it means.",
      icon: Clock
    },
    {
      title: "Ethics & Legality",
      content: "Always work within legal boundaries. OSINT should be used for legitimate investigations, security research, or journalism. Never for stalking or harassment.",
      icon: AlertTriangle
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <ModuleHeader 
        title="Learning Insights" 
        description="Educational resources for OSINT interns to understand the 'Why' and 'How' of investigations."
        icon={BookOpen}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {insights.map((insight, i) => (
          <Card key={i} title={insight.title} icon={insight.icon}>
            <p className="text-slate-400 text-sm leading-relaxed">{insight.content}</p>
          </Card>
        ))}
      </div>

      <div className="bg-blue-600/5 border border-blue-500/20 rounded-2xl p-8">
        <h3 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-400" />
          Intern Mission Briefing
        </h3>
        <div className="space-y-4 text-slate-300 text-sm">
          <p>As an OSINT intern, your goal is to connect dots. A single username can lead to an email, which leads to a domain, which reveals a physical location via image metadata.</p>
          <p>Remember: <strong className="text-blue-400">Verification is key.</strong> Never trust a single source. Cross-reference every finding across multiple platforms to build a high-confidence profile.</p>
          <div className="pt-4 flex gap-4">
            <div className="flex-1 p-4 bg-slate-900 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-slate-500 mb-1 uppercase">Pro Tip</div>
              <p className="text-xs">Use 'Dorks' (advanced search operators) to find hidden documents or subdomains on search engines.</p>
            </div>
            <div className="flex-1 p-4 bg-slate-900 rounded-xl border border-slate-800">
              <div className="text-xs font-bold text-slate-500 mb-1 uppercase">Warning</div>
              <p className="text-xs">Be aware of 'OPSEC' (Operations Security). Don't let the target know you are investigating them.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Layout ---

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'username', name: 'Usernames', icon: User },
    { id: 'email', name: 'Emails', icon: Mail },
    { id: 'domain', name: 'Domains', icon: Globe },
    { id: 'image', name: 'Images', icon: ImageIcon },
    { id: 'timeline', name: 'Timeline', icon: Clock },
    { id: 'learning', name: 'Learning', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full bg-slate-900 border-r border-slate-800 transition-all duration-300 z-50 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-6 mb-8 flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && <h1 className="font-bold text-lg tracking-tight whitespace-nowrap">OSINT Lab</h1>}
        </div>

        <nav className="px-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id as ModuleType)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                activeModule === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {sidebarOpen && <span className="font-medium text-sm">{item.name}</span>}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute bottom-6 right-6 p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
        >
          <ChevronRight className={`w-4 h-4 transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${sidebarOpen ? 'pl-64' : 'pl-20'}`}>
        {/* Header */}
        <header className="h-20 border-b border-slate-800 flex items-center justify-between px-8 sticky top-0 bg-slate-950/80 backdrop-blur-md z-40">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-sm">Modules</span>
            <ChevronRight className="w-4 h-4 text-slate-700" />
            <span className="text-slate-200 font-medium capitalize">{activeModule}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 rounded-full border border-slate-800">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-slate-400">Simulation Active</span>
            </div>
            <div className="w-8 h-8 bg-slate-800 rounded-full border border-slate-700 flex items-center justify-center">
              <User className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeModule === 'dashboard' && <Dashboard onNavigate={setActiveModule} />}
              {activeModule === 'username' && <UsernameModule />}
              {activeModule === 'email' && <EmailModule />}
              {activeModule === 'domain' && <DomainModule />}
              {activeModule === 'image' && <ImageModule />}
              {activeModule === 'timeline' && <TimelineModule />}
              {activeModule === 'learning' && <LearningInsights />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
