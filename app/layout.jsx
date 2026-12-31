import {Orbitron,Inter} from 'next/font/google';
import './globals.css';
const orbitron=Orbitron({subsets:['latin'],weight:['500','700','900'],variable:'--font-orbitron'});
const inter=Inter({subsets:['latin'],weight:['300','400','500','600'],variable:'--font-inter'});
export const metadata={title:'Team Vidrut | VIDRUT DRONES, VIT Bhopal',description:'Drone team from VIT Bhopal University.'};
export default function Layout({children}){
  return <html lang="en" className={orbitron.variable+' '+inter.variable}><body>{children}</body></html>;
}
