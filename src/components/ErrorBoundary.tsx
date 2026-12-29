import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
  language: 'en' | 'my';
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught runtime error:", error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6 z-50 select-none">
          <div className="w-full max-w-md p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-red-500/20 dark:border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.1)] text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-amber-500"></div>
            
            <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-500 dark:text-red-400">
              <Sparkles className="w-8 h-8 animate-pulse" />
            </div>

            <h2 className="font-serif text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 tracking-wide">
              {this.props.language === 'en' ? 'Cosmic Alignment Error' : 'စကြဝဠာ ချိတ်ဆက်မှု အဆင်မပြေပါ'}
            </h2>
            
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed">
              {this.props.language === 'en' 
                ? 'An unexpected energy fluctuation has interrupted your session. Please restart to re-align your cosmic reading.' 
                : 'မမျှော်လင့်ထားသော လှိုင်းအနှောင့်အယှက်တစ်ခုကြောင့် စနစ်ပြတ်တောက်သွားပါသည်။ သင်၏ ဇာတာခွင်ကို ပြန်လည်စတင်ပါ။'}
            </p>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 text-left mb-6 overflow-auto max-h-32">
              <code className="text-xs text-red-600 dark:text-red-400 font-mono break-all leading-normal">
                {this.state.error?.toString()}
              </code>
            </div>

            <button
              onClick={this.handleReload}
              className="w-full py-3 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-amber-500 hover:from-red-600 hover:to-amber-600 text-white rounded-full font-semibold transition-all shadow-md active:scale-[0.98]"
            >
              <RefreshCw size={16} />
              <span>{this.props.language === 'en' ? 'Reload Application' : 'အက်ပ်ကို ပြန်လည်စတင်ရန်'}</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
