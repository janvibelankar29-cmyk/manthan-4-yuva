import React from 'react';
import { useAppState } from '../../context/StateContext';
import { ShieldAlert, CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toastMessage, dismissToast } = useAppState();

  if (!toastMessage) return null;

  const { title, desc, type } = toastMessage;

  return (
    <div className="fixed top-20 right-6 z-50 max-w-sm w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl animate-in slide-in-from-top duration-200">
      <div className="flex items-start justify-between space-x-3">
        <div className="flex items-start space-x-3">
          <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${
            type === 'critical' 
              ? 'bg-red-500/20 text-red-500 border border-red-500/30' 
              : type === 'warning' 
              ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30' 
              : type === 'success' 
              ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30' 
              : 'bg-blue-500/20 text-blue-500 border border-blue-500/30'
          }`}>
            {type === 'critical' ? (
              <ShieldAlert className="w-5 h-5 animate-pulse" />
            ) : type === 'success' ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : type === 'warning' ? (
              <AlertTriangle className="w-5 h-5" />
            ) : (
              <Info className="w-5 h-5" />
            )}
          </div>

          <div>
            <h4 className="text-xs font-bold font-mono text-white tracking-wide">{title}</h4>
            <p className="text-xs text-slate-300 mt-0.5 font-sans leading-relaxed">{desc}</p>
          </div>
        </div>

        <button 
          onClick={dismissToast}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
