'use client';
import {useAppearance} from '@/components/appearance';
export default function LoginTheme(){
 const {mode,toggle}=useAppearance();
 return <button className="btn" type="button" onClick={toggle} aria-pressed={mode==='dark'}>حالت تاریک</button>;
}
