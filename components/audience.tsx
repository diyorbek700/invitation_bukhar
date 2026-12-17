'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Audience } from '@/content/event';

export const AUDIENCE_KEY = 'fs-audience';

/** Скрипт для <head>: ставит html[data-audience] до отрисовки, учитывая ?type= и localStorage */
export const audienceBootScript = `(function(){try{var d=document.documentElement;var q=(new URLSearchParams(location.search).get('type')||'').toLowerCase();var map={mfo:'mfo',lombard:'lombard',pawnshop:'lombard'};var a=map[q];if(a){localStorage.setItem('${AUDIENCE_KEY}',a)}else{a=localStorage.getItem('${AUDIENCE_KEY}')}if(a==='mfo'||a==='lombard'){d.setAttribute('data-audience',a)}}catch(e){}})();`;

type Ctx = { audience: Audience | null; setAudience: (a: Audience) => void };
const AudienceContext = createContext<Ctx>({ audience: null, setAudience: () => {} });

export function AudienceProvider({ children }: { children: React.ReactNode }) {
  const [audience, setState] = useState<Audience | null>(null);

  useEffect(() => {
    const a = document.documentElement.getAttribute('data-audience');
    if (a === 'mfo' || a === 'lombard') setState(a);
  }, []);

  const setAudience = useCallback((a: Audience) => {
    document.documentElement.setAttribute('data-audience', a);
    try {
      localStorage.setItem(AUDIENCE_KEY, a);
    } catch {}
    setState(a);
  }, []);

  const value = useMemo(() => ({ audience, setAudience }), [audience, setAudience]);
  return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>;
}

export const useAudience = () => useContext(AudienceContext);
