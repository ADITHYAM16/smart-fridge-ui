import { ShoppingCart, Plus, Check, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

interface ShoppingItem {
  id: string;
  name: string;
  quantity: string;
  isUrgent: boolean;
  isChecked: boolean;
}

const initialItems: ShoppingItem[] = [
  { id: "1", name: "Butter", quantity: "250g", isUrgent: true, isChecked: false },
  { id: "2", name: "Bread", quantity: "1 loaf", isUrgent: false, isChecked: false },
  { id: "3", name: "Tomatoes", quantity: "500g", isUrgent: false, isChecked: true },
  { id: "4", name: "Greek Yogurt", quantity: "500g", isUrgent: true, isChecked: false },
  { id: "5", name: "Chicken", quantity: "1kg", isUrgent: false, isChecked: false },
];

const ShoppingReminder = () => {
  const [items, setItems] = useState<ShoppingItem[]>(initialItems);
  const [newItem, setNewItem] = useState("");

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, isChecked: !item.isChecked } : item
    ));
  };

  const addItem = () => {
    if (newItem.trim()) {
      setItems([
        ...items,
        {
          id: Date.now().toString(),
          name: newItem,
          quantity: "",
          isUrgent: false,
          isChecked: false,
        },
      ]);
      setNewItem("");
    }
  };

  const uncheckedCount = items.filter(i => !i.isChecked).length;
  const urgentCount = items.filter(i => i.isUrgent && !i.isChecked).length;

  return (
    <div className="glass-card p-6 slide-up" style={{ animationDelay: "0.4s" }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-success/10">
            <ShoppingCart className="w-5 h-5 text-success" />
          </div>
          <div>
            <h2 className="text-lg font-display font-semibold">Shopping List</h2>
            <p className="text-xs text-muted-foreground">
              {uncheckedCount} items • {urgentCount} urgent
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Add item..."
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          className="bg-secondary/50 border-border/50"
        />
        <Button 
          size="icon" 
          onClick={addItem}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-2 max-h-[210px] overflow-y-auto pr-2">
        {items.filter(i => !i.isChecked).map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all cursor-pointer hover:bg-secondary/50 ${
              item.isUrgent ? "border border-warning/30 bg-warning/5" : "bg-secondary/30"
            }`}
            onClick={() => toggleItem(item.id)}
          >
            <Checkbox
              checked={item.isChecked}
              className="border-muted-foreground data-[state=checked]:bg-success data-[state=checked]:border-success"
            />
            <div className="flex-1">
              <span className="text-sm font-medium">{item.name}</span>
              {item.quantity && (
                <span className="text-xs text-muted-foreground ml-2">{item.quantity}</span>
              )}
            </div>
            {item.isUrgent && (
              <AlertCircle className="w-4 h-4 text-warning" />
            )}
          </div>
        ))}

        {items.filter(i => i.isChecked).length > 0 && (
          <>
            <div className="text-xs text-muted-foreground mt-2 mb-1">Completed</div>
            {items.filter(i => i.isChecked).slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-2 rounded-lg bg-secondary/20 opacity-60 cursor-pointer hover:opacity-80 transition-all"
                onClick={() => toggleItem(item.id)}
              >
                <Checkbox
                  checked={item.isChecked}
                  className="border-muted-foreground data-[state=checked]:bg-success data-[state=checked]:border-success"
                />
                <span className="text-sm line-through">{item.name}</span>
              </div>
            ))}
          </>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-border/30">
        <Button 
          variant="outline" 
          className="w-full bg-secondary/50 hover:bg-primary/20 hover:text-primary hover:border-primary/50"
        >
          <Check className="w-4 h-4 mr-2" />
          Generate Smart List
        </Button>
      </div>
    </div>
  );
};

export default ShoppingReminder;
