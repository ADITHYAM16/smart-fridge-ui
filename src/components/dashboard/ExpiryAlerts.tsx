import { AlertTriangle, Clock, Trash2, ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

interface ExpiryAlert {
  id: string;
  name: string;
  icon: string;
  daysLeft: number;
  quantity: string;
}

const alerts: ExpiryAlert[] = [
  { id: "1", name: "Chicken Breast", icon: "🍗", daysLeft: 1, quantity: "500g" },
  { id: "2", name: "Milk", icon: "🥛", daysLeft: 2, quantity: "2L" },
  { id: "3", name: "Lettuce", icon: "🥬", daysLeft: 3, quantity: "1 head" },
  { id: "4", name: "Yogurt", icon: "🥣", daysLeft: 2, quantity: "4 cups" },
  { id: "5", name: "Bread", icon: "🍞", daysLeft: 1, quantity: "1 loaf" },
  { id: "6", name: "Tomatoes", icon: "🍅", daysLeft: 4, quantity: "6 pcs" },
];

const recipes = {
  "Chicken Breast": {
    title: "Grilled Chicken Breast",
    ingredients: ["500g chicken breast", "2 tbsp olive oil", "1 tsp garlic powder", "Salt and pepper", "1 lemon"],
    instructions: ["Season chicken with salt, pepper, and garlic powder", "Heat olive oil in pan", "Cook chicken 6-7 minutes each side", "Squeeze lemon juice before serving"]
  },
  "Milk": {
    title: "Creamy Milk Pancakes",
    ingredients: ["2 cups milk", "2 cups flour", "2 eggs", "2 tbsp sugar", "1 tsp baking powder", "Pinch of salt"],
    instructions: ["Mix dry ingredients", "Whisk milk and eggs", "Combine wet and dry ingredients", "Cook on griddle until golden"]
  },
  "Lettuce": {
    title: "Fresh Garden Salad",
    ingredients: ["1 head lettuce", "2 tomatoes", "1 cucumber", "Olive oil", "Vinegar", "Salt and pepper"],
    instructions: ["Wash and chop lettuce", "Dice tomatoes and cucumber", "Mix vegetables", "Dress with oil and vinegar"]
  }
};

const ExpiryAlerts = () => {
  const [selectedRecipe, setSelectedRecipe] = useState<string | null>(null);
  const getSeverityColor = (days: number) => {
    if (days <= 1) return "border-destructive/50 bg-destructive/5";
    if (days <= 2) return "border-warning/50 bg-warning/5";
    return "border-primary/50 bg-primary/5";
  };

  const getIconColor = (days: number) => {
    if (days <= 1) return "text-destructive";
    if (days <= 2) return "text-warning";
    return "text-primary";
  };

  return (
    <div className="glass-card p-6 slide-up" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-warning/10">
          <AlertTriangle className="w-5 h-5 text-warning" />
        </div>
        <div>
          <h2 className="text-lg font-display font-semibold">Expiry Alerts</h2>
          <p className="text-xs text-muted-foreground">{alerts.length} items need attention</p>
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
        {alerts.map((alert, index) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border ${getSeverityColor(alert.daysLeft)} transition-all hover:scale-[1.02]`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{alert.icon}</span>
                <div>
                  <h3 className="font-medium">{alert.name}</h3>
                  <p className="text-sm text-muted-foreground">{alert.quantity}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className={`flex items-center gap-1 ${getIconColor(alert.daysLeft)}`}>
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {alert.daysLeft === 1 ? "Tomorrow" : `${alert.daysLeft} days`}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2 mt-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1 text-xs h-8 bg-secondary/50 hover:bg-primary/20 hover:text-primary hover:border-primary/50"
                    onClick={() => setSelectedRecipe(alert.name)}
                  >
                    <ChefHat className="w-3 h-3 mr-1" />
                    Find Recipe
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <ChefHat className="w-5 h-5 text-primary" />
                      {selectedRecipe && recipes[selectedRecipe as keyof typeof recipes]?.title}
                    </DialogTitle>
                  </DialogHeader>
                  {selectedRecipe && recipes[selectedRecipe as keyof typeof recipes] && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold mb-2 text-primary">Ingredients:</h3>
                        <ul className="space-y-1">
                          {recipes[selectedRecipe as keyof typeof recipes].ingredients.map((ingredient, idx) => (
                            <li key={idx} className="text-sm flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-primary/50"></span>
                              {ingredient}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-primary">Instructions:</h3>
                        <ol className="space-y-2">
                          {recipes[selectedRecipe as keyof typeof recipes].instructions.map((step, idx) => (
                            <li key={idx} className="text-sm flex gap-3">
                              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-medium">
                                {idx + 1}
                              </span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
              <Button size="sm" variant="outline" className="text-xs h-8 bg-secondary/50 hover:bg-destructive/20 hover:text-destructive hover:border-destructive/50">
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {alerts.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <AlertTriangle className="w-12 h-12 mx-auto mb-3 opacity-20" />
          <p>No expiry alerts</p>
          <p className="text-sm">All your food is fresh!</p>
        </div>
      )}
    </div>
  );
};

export default ExpiryAlerts;
