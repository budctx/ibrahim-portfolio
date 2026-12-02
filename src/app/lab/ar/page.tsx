import type {Metadata} from 'next';
import LabServer from '../lab-server';
export const metadata:Metadata={title:'معاينة الأعمال التفاعلية',robots:{index:false,follow:false}};
export default function Page(){return <LabServer locale="ar"/>;}
