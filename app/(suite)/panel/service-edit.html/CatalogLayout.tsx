import type {ReactNode} from 'react';import ui from './service-ui.module.css';
export function CatalogHeader({branch,title,action}:{branch:string;title:string;action:ReactNode}){return <header className={ui.bar}><div><small>شعبه: {branch}</small><h2>{title}</h2></div>{action}</header>}
export function CatalogTable({columns,children}:{columns:string[];children:ReactNode}){return <div className={ui.scroll}><table><thead><tr>{columns.map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead><tbody>{children}</tbody></table></div>}
