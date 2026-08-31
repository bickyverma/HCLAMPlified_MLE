import { useAuth } from '../../context/AuthContext';
import { LogOut, Menu } from 'lucide-react';
import { Button } from '../ui/Button';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center lg:hidden">
        <Button variant="ghost" size="sm" className="mr-2">
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      
      <div className="flex-1" />
      
      <div className="flex items-center gap-4">
        {user && (
          <>
            <span className="text-sm font-medium text-foreground">{user.name}</span>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
