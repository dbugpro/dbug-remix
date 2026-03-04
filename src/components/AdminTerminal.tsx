import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Terminal as TerminalIcon, ChevronRight, X, Save, Github, FileCode, MessageSquare, Lock } from 'lucide-react';
import { AdminRole, LogEntry, PrivilegeGate, CoreFile } from '../types';
import { CoreFileEditor } from './CoreFileEditor';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface AdminTerminalProps {
  onClose: () => void;
}

export const AdminTerminal: React.FC<AdminTerminalProps> = ({ onClose }) => {
  const [authenticatedRoles, setAuthenticatedRoles] = useState<AdminRole[]>([]);
  const [authInput, setAuthInput] = useState('');
  const [command, setCommand] = useState('');
  const [activeTab, setActiveTab] = useState<'terminal' | 'files'>('terminal');
  const [isSessionInitiated, setIsSessionInitiated] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init',
      timestamp: new Date().toLocaleTimeString(),
      level: 'info',
      message: 'System initialized. Waiting for authority alignment...'
    }
  ]);
  const [coreFiles, setCoreFiles] = useState<CoreFile[]>([
    { 
      name: 'privilege_gates.json', 
      path: '/core/privilege_gates.json', 
      content: JSON.stringify({
        spec: "v260209.2",
        triad: { executor: "adminx", core_authority: "admin.", moderator: "adminq" },
        privileges: {
          adminx: ["initiation", "validation", "execution"],
          "admin.": ["structural_mapping", "audit_clean"],
          adminq: ["safety_validation", "path_analysis"]
        }
      }, null, 2)
    },
    { 
      name: 'identity.json', 
      path: '/core/identity.json', 
      content: JSON.stringify({
        spec: "v260209.2",
        identities: { user: "dbug.", core_authority: "admin.", universal_core_identity: "dbug." },
        enforce_trailing_period: true
      }, null, 2)
    },
    { 
      name: 'geo_fence.json', 
      path: '/core/geo_fence.json', 
      content: JSON.stringify({
        spec: "v260209.2",
        current_session: "DBUG 260304 (2)",
        location: "England",
        constraints: {
          zero_china_dependencies: "mandatory for worldwide distribution",
          openai_dormant_until: "2026-02-28",
          copilot_dormant_until: "2026-02-28",
          ue5_global_compliance: "validated (UE5.3.2)"
        },
        status: "COMPLIANT"
      }, null, 2)
    },
    {
      name: 'session_protocol.json',
      path: '/core/session_protocol.json',
      content: JSON.stringify({
        spec: "v260209.2",
        session_id: "DBUG 260304 (2)",
        topology: "Unified",
        sync_mechanisms: ["Git", "MAGICUBE_Isolation"],
        project_workspace: "./bugworld2026",
        log_aggregation: {
          base_path: "C:\\dev\\sessions\\<session_id>\\",
          current_session: "C:\\dev\\sessions\\DBUG_260304_2\\",
          logs: "C:\\dev\\sessions\\DBUG_260304_2\\logs\\",
          continuity: "C:\\dev\\sessions\\DBUG_260304_2\\continuity\\",
          assets: "C:\\dev\\sessions\\DBUG_260304_2\\assets\\"
        }
      }, null, 2)
    }
  ]);
  const [gates] = useState<PrivilegeGate[]>([
    { id: 'initiation', label: 'Initiation', status: 'inactive', description: 'Session startup and protocol handshake' },
    { id: 'validation', label: 'Validation', status: 'inactive', description: 'Security verification and gate checks' },
    { id: 'execution', label: 'Execution', status: 'inactive', description: 'Command processing and system mutation' },
  ]);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  const activeGates = gates.map(gate => {
    if (gate.id === 'initiation') return { ...gate, status: authenticatedRoles.length > 0 ? 'active' : 'inactive' };
    if (gate.id === 'validation') return { ...gate, status: authenticatedRoles.length >= 2 ? 'active' : 'inactive' };
    if (gate.id === 'execution') return { ...gate, status: isSessionInitiated ? 'active' : 'inactive' };
    return gate;
  });

  const addLog = (message: string, level: LogEntry['level'] = 'info', role?: AdminRole) => {
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      level,
      message,
      role
    };
    setLogs(prev => [...prev.slice(-49), newLog]);
  };

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const input = authInput.toLowerCase();
    if (['adminx', 'adminq', 'admin.'].includes(input)) {
      const role = input as AdminRole;
      if (authenticatedRoles.includes(role)) {
        addLog(`Authority ${role} already aligned.`, 'warn', role);
      } else {
        setAuthenticatedRoles(prev => [...prev, role]);
        setIsAuthorized(true);
        addLog(`Authority aligned: ${role} verified.`, 'success', role);
      }
      setAuthInput('');
    } else if (input === 'adming') {
      addLog('Access denied: adming is a dormant alias. Use admin. for core authority.', 'error');
      setAuthInput('');
    } else {
      addLog('Access denied: Invalid role signature.', 'error');
      setAuthInput('');
    }
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;

    const cmd = command.trim().toLowerCase();
    const primaryRole = authenticatedRoles[authenticatedRoles.length - 1];
    addLog(`> ${command}`, 'info', primaryRole);

    if (cmd === 'session_init') {
      const required = ['adminx', 'admin.', 'adminq'];
      const missing = required.filter(r => !authenticatedRoles.includes(r as AdminRole));
      
      if (missing.length === 0) {
        setIsSessionInitiated(true);
        addLog('TRIAD VALIDATED. Session DBUG 260304 (2) initiated successfully.', 'success');
      } else {
        addLog(`SESSION_INIT PENDING. Missing triad alignment: ${missing.join(', ')}`, 'warn');
      }
    } else if (cmd.startsWith('/adminx')) {
      if (!authenticatedRoles.includes('adminx')) return addLog('Unauthorized: adminx signature required.', 'error');
      addLog('Executing administrative directive...', 'warn', 'adminx');
    } else if (cmd.startsWith('/admin.')) {
      if (!authenticatedRoles.includes('admin.')) return addLog('Unauthorized: admin. signature required.', 'error');
      addLog('Coordinating system resources...', 'info', 'admin.');
    } else if (cmd.startsWith('/adminq')) {
      if (!authenticatedRoles.includes('adminq')) return addLog('Unauthorized: adminq signature required.', 'error');
      addLog('Validating safety protocols...', 'success', 'adminq');
    } else if (cmd === 'clear') {
      setLogs([]);
    } else if (cmd === 'help') {
      addLog('Available commands: session_init, /adminx, /admin., /adminq, clear, help, sync, files, term, logout', 'info');
    } else if (cmd === 'sync') {
      addLog('Initiating GitHub synchronization...', 'info');
      setTimeout(() => addLog('Sync complete: Repository updated.', 'success'), 1500);
    } else if (cmd === 'files') {
      setActiveTab('files');
      addLog('Switching to Core File Editor...', 'info');
    } else if (cmd === 'term') {
      setActiveTab('terminal');
      addLog('Switching to Command Interface...', 'info');
    } else if (cmd === 'logout') {
      setAuthenticatedRoles([]);
      setIsAuthorized(false);
      setIsSessionInitiated(false);
      addLog('Session terminated. Authorities de-aligned.', 'warn');
    } else {
      addLog(`Unknown command: ${cmd}`, 'error');
    }

    setCommand('');
  };

  const handleSaveFile = async (path: string, content: string) => {
    const primaryRole = authenticatedRoles[authenticatedRoles.length - 1];
    addLog(`Saving core file: ${path}...`, 'warn', primaryRole);
    setCoreFiles(prev => prev.map(f => f.path === path ? { ...f, content } : f));
    addLog(`File ${path} updated successfully.`, 'success', primaryRole);
  };

  if (!isAuthorized) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      >
        <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="p-4 bg-emerald-500/10 rounded-full border border-emerald-500/20">
              <Lock className="w-8 h-8 text-emerald-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Privilege Gate</h2>
              <p className="text-zinc-500 text-sm mt-1">Enter role signature to align authority</p>
            </div>
            <form onSubmit={handleAuth} className="w-full space-y-4">
              <input
                autoFocus
                type="password"
                value={authInput}
                onChange={(e) => setAuthInput(e.target.value)}
                placeholder="Role Signature (e.g. adminx)"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-emerald-500 placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/50 transition-colors text-center font-mono"
              />
              <div className="flex space-x-2">
                <button 
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 rounded-xl transition-colors shadow-lg shadow-emerald-900/20"
                >
                  Verify Identity
                </button>
                {authenticatedRoles.length > 0 && (
                  <button 
                    type="button"
                    onClick={() => setIsAuthorized(true)}
                    className="px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl transition-colors"
                  >
                    Enter
                  </button>
                )}
              </div>
            </form>
            <button onClick={onClose} className="text-zinc-600 hover:text-zinc-400 text-sm transition-colors">
              Cancel Alignment
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 sm:inset-4 z-50 bg-zinc-950/95 backdrop-blur-xl sm:border border-zinc-800 sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/5 bg-zinc-900/50">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20">
            <TerminalIcon className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <div className="text-sm font-bold text-white flex items-center space-x-2">
              <span className="hidden sm:inline">Admin Terminal</span>
              <div className="flex space-x-1">
                {authenticatedRoles.map(r => (
                  <span key={r} className={cn(
                    "text-[8px] px-1.5 py-0.5 rounded-md border uppercase tracking-tighter font-black",
                    r === 'adminx' ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" :
                    r === 'adminq' ? "bg-blue-500/20 text-blue-400 border-blue-500/30" :
                    "bg-amber-500/20 text-amber-400 border-amber-500/30"
                  )}>
                    {r}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-[9px] text-zinc-500 font-mono uppercase tracking-[0.2em]">
              DBUG_260304_2
            </div>
          </div>
        </div>
        
        <div className="flex items-center bg-black/40 rounded-xl border border-white/5 p-1">
          <button 
            onClick={() => setActiveTab('terminal')}
            className={cn(
              "flex items-center space-x-2 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
              activeTab === 'terminal' ? "bg-zinc-800 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <MessageSquare className="w-3 h-3" />
            <span className="hidden xs:inline">Terminal</span>
          </button>
          <button 
            onClick={() => setActiveTab('files')}
            className={cn(
              "flex items-center space-x-2 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
              activeTab === 'files' ? "bg-zinc-800 text-white shadow-lg" : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <FileCode className="w-3 h-3" />
            <span className="hidden xs:inline">Core</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-white transition-colors bg-white/5 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar: Privilege Gates */}
        <div className="w-64 border-r border-zinc-800 p-4 space-y-6 hidden md:block overflow-y-auto">
          <div>
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Privilege Gates</h3>
            <div className="space-y-3">
              {activeGates.map(gate => (
                <div key={gate.id} className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-300">{gate.label}</span>
                    <div className={cn(
                      "w-2 h-2 rounded-full transition-all duration-500",
                      gate.status === 'active' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-zinc-700"
                    )} />
                  </div>
                  <p className="text-[10px] text-zinc-600 leading-tight">{gate.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button 
                onClick={() => {
                  setCommand('sync');
                  // Trigger command manually
                  const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
                  handleCommand(fakeEvent);
                }}
                className="w-full flex items-center space-x-2 p-2 rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors text-xs"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Sync</span>
              </button>
              <button className="w-full flex items-center space-x-2 p-2 rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors text-xs">
                <Save className="w-4 h-4" />
                <span>Export Logs</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-black/40">
          {activeTab === 'terminal' ? (
            <>
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 font-mono text-[11px] sm:text-sm space-y-3">
                <div className="text-zinc-600 text-[9px] mb-6 border-b border-white/5 pb-3 uppercase tracking-[0.2em]">
                  Log Stream: DBUG_260304_2
                </div>
                {logs.map(log => (
                  <div key={log.id} className="flex space-x-3 group animate-in fade-in slide-in-from-left-2 duration-300">
                    <span className="text-zinc-800 shrink-0 select-none hidden xs:inline">[{log.timestamp}]</span>
                    {log.role && (
                      <span className={cn(
                        "shrink-0 px-1.5 rounded text-[9px] uppercase font-black",
                        log.role === 'adminx' ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                        log.role === 'adminq' ? "bg-blue-500/10 text-blue-500 border border-blue-500/20" :
                        "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                      )}>
                        {log.role}
                      </span>
                    )}
                    <span className={cn(
                      "break-all leading-relaxed",
                      log.level === 'error' ? "text-red-400" :
                      log.level === 'warn' ? "text-amber-400" :
                      log.level === 'success' ? "text-emerald-400" :
                      "text-zinc-400"
                    )}>
                      {log.message}
                    </span>
                  </div>
                ))}
                <div ref={logEndRef} />
              </div>

              {/* Command Input */}
              <form onSubmit={handleCommand} className="p-4 sm:p-6 border-t border-white/5 bg-zinc-900/50 flex items-center space-x-4">
                <ChevronRight className="w-4 h-4 text-blue-500 shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder="Enter directive..."
                  className="flex-1 bg-transparent border-none text-blue-400 placeholder:text-zinc-800 focus:outline-none font-mono text-xs sm:text-sm"
                />
              </form>
            </>
          ) : (
            <CoreFileEditor files={coreFiles} onSave={handleSaveFile} />
          )}
        </div>
      </div>
    </motion.div>
  );
};
