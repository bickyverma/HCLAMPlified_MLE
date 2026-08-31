import { NavLink } from 'react-router-dom';
import { Compass, Home, User, Settings } from 'lucide-react';
import { cn } from '../../utils/cn';
import { motion } from 'framer-motion';

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/dashboard' },
  { icon: Compass, label: 'Roadmap', path: '/roadmap' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

const Sidebar = () => {
  return (
    <aside className="w-64 border-r border-border bg-card hidden lg:flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-border shrink-0">
        <div className="flex items-center gap-2 text-primary">
          <Compass className="h-6 w-6" />
          <span className="text-lg font-bold">PathFinder</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors relative',
                isActive 
                  ? 'text-primary bg-primary/10' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className="h-4 w-4" />
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 w-1 h-full bg-primary rounded-r-full top-0"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
