
import { AuthProvider } from '@/contexts/AuthContext';
import AuthGuard from '@/components/AuthGuard';

const Index = () => {
  return (
    <AuthProvider>
      <AuthGuard />
    </AuthProvider>
  );
};

export default Index;
