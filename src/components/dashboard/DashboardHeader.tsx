import { Refrigerator, Settings, Bell, Wifi, WifiOff, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useState, useEffect } from "react";

const DashboardHeader = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  
  const notifications = [
    { id: 1, message: "Chicken Breast expires in 1 day", type: "expiry" },
    { id: 2, message: "Milk expires in 2 days", type: "expiry" },
    { id: 3, message: "Shopping list: 5 items pending", type: "shopping" },
    { id: 4, message: "All temperatures normal", type: "temperature" },
    { id: 5, message: "Daily consumption: 8 items used", type: "consumption" }
  ];
  
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);
  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="glass-card px-6 py-4 mb-6 flex items-center justify-between fade-in">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
          <Refrigerator className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-gradient">
            Smart Automation Refrigerator
          </h1>
          <p className="text-sm text-muted-foreground">
            {currentDate} • {currentTime}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
          isConnected 
            ? "bg-success/10 text-success border border-success/20" 
            : "bg-destructive/10 text-destructive border border-destructive/20"
        }`}>
          {isConnected ? (
            <>
              <Wifi className="w-3 h-3" />
              <span>Connected</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3 h-3" />
              <span>Offline</span>
            </>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="outline" 
              size="icon" 
              className="relative bg-secondary/50 border-border/50 hover:bg-primary/20 hover:text-primary hover:border-primary/50"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-warning text-warning-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                {notifications.length}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="p-2">
              <h3 className="font-semibold text-sm mb-2">Notifications</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {notifications.map((notification) => (
                  <div key={notification.id} className="p-2 rounded-lg bg-secondary/30 border border-border/30">
                    <p className="text-sm">{notification.message}</p>
                    <span className="text-xs text-muted-foreground capitalize">{notification.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="outline" 
              size="icon"
              className="bg-secondary/50 border-border/50 hover:bg-primary/20 hover:text-primary hover:border-primary/50"
            >
              <Settings className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme('light')} className="cursor-pointer">
              <Sun className="w-4 h-4 mr-2" />
              Light Mode
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme('dark')} className="cursor-pointer">
              <Moon className="w-4 h-4 mr-2" />
              Dark Mode
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default DashboardHeader;
