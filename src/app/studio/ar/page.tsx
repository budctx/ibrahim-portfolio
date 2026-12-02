import type {Metadata} from 'next';
import Studio from '../studio';
export const metadata: Metadata = {title:'معاينة البورتفوليو',robots:{index:false,follow:false}};
export default function Page(){return <Studio locale="ar"/>;}
