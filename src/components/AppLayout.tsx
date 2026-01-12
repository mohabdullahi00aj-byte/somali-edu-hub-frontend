import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { HomePage } from '../pages/HomePage';
import { BrowsePage } from '../pages/BrowsePage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { UploadPage } from '../pages/UploadPage';
import { ContactPage } from '../pages/ContactPage';
import { ProfilePage } from '../pages/ProfilePage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { DocumentDetailPage } from '../pages/DocumentDetailPage';
import { AdminDashboard } from '../pages/AdminDashboard';

export default function AppLayout() {
  const renderPage = () => {
    const path = window.location.pathname;
    
    if (path === '/browse') return <BrowsePage />;
    if (path === '/login') return <LoginPage />;
    if (path === '/register') return <RegisterPage />;
    if (path === '/upload') return <UploadPage />;
    if (path === '/contact') return <ContactPage />;
    if (path === '/profile') return <ProfilePage />;
    if (path === '/favorites') return <FavoritesPage />;
    if (path === '/admin') return <AdminDashboard />;
    if (path.startsWith('/document/')) return <DocumentDetailPage />;
    
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

