'use client';

import { createContext, createElement, useContext, type ReactNode } from 'react';
import type { Kind, useSuitePage } from './use-suite-page';

type SuiteState = ReturnType<typeof useSuitePage>;
const Context = createContext<SuiteState | null>(null);

export function SuiteProvider({ children, state }: { children: ReactNode; state: SuiteState }) {
  return <Context.Provider value={state}>{children}</Context.Provider>;
}

export function SuiteNode({tag,kind,attrs={},detail,children}:{tag:string;kind:Kind;attrs?:Record<string,string|number|boolean>;detail?:string;children?:ReactNode}) {
  const state = useContext(Context);
  if (!state) throw new Error('SuiteNode requires SuiteProvider');
  const { attributes, content } = state.bind({ kind, attrs, detail, children });
  return content == null ? createElement(tag, attributes) : createElement(tag, attributes, content);
}
