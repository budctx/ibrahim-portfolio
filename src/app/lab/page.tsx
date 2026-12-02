import type {Metadata} from 'next';
import LabServer from './lab-server';
export const metadata:Metadata={title:'Interactive Portfolio Lab',robots:{index:false,follow:false}};
export default function Page(){return <LabServer locale="en"/>;}
