import type {Metadata} from 'next';
import Studio from './studio';
export const metadata: Metadata = {title:'Portfolio Studio — Design preview',robots:{index:false,follow:false}};
export default function Page(){return <Studio locale="en"/>;}
