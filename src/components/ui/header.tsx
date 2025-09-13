import { Heart, Menu, User, Stethoscope, X, LogOut, Settings, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { LoginDialog } from "@/components/auth/LoginDialog";
import { UserDashboard } from "@/components/dashboard/UserDashboard";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface HeaderProps {
  className?: string;
}

export const Header = ({ className }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const { user, signOut, loading } = useAuth();

  const handleGetStarted = () => {
    if (user) {
      setShowDashboard(true);
    } else {
      document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const getUserInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <header className={cn("border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50", className)}>
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-primary rounded-lg">
              <Stethoscope className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">HealthAdvise</h1>
              <p className="text-xs text-muted-foreground">Smart Health Advisory</p>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Services
          </a>
          <a href="#assessment" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Health Check
          </a>
          <a href="#consultation" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Consultation
          </a>
          <a href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            About
          </a>
        </nav>

        {/* Desktop Navigation & Actions */}
        <div className="hidden md:flex items-center space-x-6">
          <nav className="flex items-center space-x-6">
            <a href="#services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Services
            </a>
            <a href="#assessment" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Health Check
            </a>
            <a href="#consultation" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Consultation
            </a>
            <a href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About
            </a>
          </nav>
          
          {!loading && (
            user ? (
              <div className="flex items-center gap-4">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10 border-2 border-primary/20">
                        <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                          {getUserInitials(user.user_metadata?.full_name || user.email || 'U')}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-card/95 backdrop-blur-sm" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">
                          {user.user_metadata?.full_name || 'User'}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setShowDashboard(true)}>
                      <Activity className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sign out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button 
                  size="sm" 
                  className="bg-gradient-primary hover:bg-primary-dark transition-all"
                  onClick={handleGetStarted}
                >
                  Dashboard
                </Button>
              </div>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-foreground hover:text-primary"
                  onClick={() => setShowLoginDialog(true)}
                >
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
                <Button 
                  size="sm" 
                  className="bg-gradient-primary hover:bg-primary-dark transition-all"
                  onClick={handleGetStarted}
                >
                  Get Started
                </Button>
              </>
            )
          )}
        </div>
        {/* Mobile Menu Button */}
        <Button 
          variant="ghost" 
          size="sm" 
          className="md:hidden"
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-sm border-t border-border">
          <nav className="container py-4 space-y-4">
            <a 
              href="#services" 
              className="block text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={closeMobileMenu}
            >
              Services
            </a>
            <a 
              href="#assessment" 
              className="block text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={closeMobileMenu}
            >
              Health Check
            </a>
            <a 
              href="#consultation" 
              className="block text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={closeMobileMenu}
            >
              Consultation
            </a>
            <a 
              href="#about" 
              className="block text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={closeMobileMenu}
            >
              About
            </a>
            <div className="pt-2 border-t border-border">
              {user ? (
                <div className="space-y-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-start"
                    onClick={() => setShowDashboard(true)}
                  >
                    <Activity className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full justify-start text-destructive hover:text-destructive"
                    onClick={handleSignOut}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => setShowLoginDialog(true)}
                >
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Auth Dialog */}
      <LoginDialog open={showLoginDialog} onOpenChange={setShowLoginDialog} />
      
      {/* Dashboard */}
      {showDashboard && (
        <div className="fixed inset-0 z-[100] bg-background">
          <UserDashboard onClose={() => setShowDashboard(false)} />
        </div>
      )}
    </header>
  );
};