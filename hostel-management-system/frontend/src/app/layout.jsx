import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
export const metadata = { title: 'Hostel Management System', description: 'Luxury hostel management platform' };
export default function RootLayout({ children }) { return <html lang="en"><body><Navbar />{children}<Footer /></body></html>; }
