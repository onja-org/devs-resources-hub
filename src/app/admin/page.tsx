import { AuthProvider } from '@/contexts/AuthContext';
import AdminDashboard from '@/components/AdminDashboard';
import Header from '@/components/Header';

export default function AdminPage() {
  return (
    <AuthProvider>
      <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <AdminDashboard />
      </div>
    </AuthProvider>
  );
}
