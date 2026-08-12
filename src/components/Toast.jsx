import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  const { message, type } = toastMessage;

  const isSuccess = type === 'success';
  const isError = type === 'error';
  const isInfo = type === 'info';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce transition-all duration-300">
      <div className={`flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl backdrop-blur-md border ${
        isSuccess ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200' :
        isError ? 'bg-rose-950/90 border-rose-500/40 text-rose-200' :
        'bg-indigo-950/90 border-indigo-500/40 text-indigo-200'
      }`}>
        {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
        {isError && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
        {isInfo && <Info className="w-5 h-5 text-indigo-400 shrink-0" />}
        <span className="text-sm font-medium pr-2">{message}</span>
      </div>
    </div>
  );
}
