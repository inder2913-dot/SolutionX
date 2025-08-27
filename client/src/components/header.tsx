import { Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50" data-testid="header-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4" data-testid="header-logo">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-cube text-primary-foreground text-sm"></i>
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Hexaware SolutionX</h1>
                <p className="text-xs text-muted-foreground">Internal Solutions Portal</p>
              </div>
            </div>
          </div>
          
          {/* User Profile */}
          <div className="flex items-center space-x-4" data-testid="header-user-section">
            <button 
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
              data-testid="button-notifications"
            >
              <Bell className="h-4 w-4" />
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground text-sm font-medium">JD</span>
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-foreground" data-testid="text-user-name">John Doe</p>
                <p className="text-xs text-muted-foreground" data-testid="text-user-role">Solutions Architect</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
