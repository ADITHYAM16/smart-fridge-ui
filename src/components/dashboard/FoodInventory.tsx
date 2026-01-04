import { Package, Search, Plus, X } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface FoodItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expiryDate: Date;
  category: string;
  icon: string;
}

const mockInventory: FoodItem[] = [
  { id: "1", name: "Milk", quantity: 2, unit: "L", expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), category: "Dairy", icon: "🥛" },
  { id: "2", name: "Eggs", quantity: 12, unit: "pcs", expiryDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), category: "Dairy", icon: "🥚" },
  { id: "3", name: "Cheese", quantity: 500, unit: "g", expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), category: "Dairy", icon: "🧀" },
  { id: "4", name: "Apples", quantity: 6, unit: "pcs", expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), category: "Fruits", icon: "🍎" },
  { id: "5", name: "Bananas", quantity: 8, unit: "pcs", expiryDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), category: "Fruits", icon: "🍌" },
  { id: "6", name: "Oranges", quantity: 5, unit: "pcs", expiryDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000), category: "Fruits", icon: "🍊" },
  { id: "7", name: "Lettuce", quantity: 1, unit: "head", expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), category: "Vegetables", icon: "🥬" },
  { id: "8", name: "Carrots", quantity: 10, unit: "pcs", expiryDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), category: "Vegetables", icon: "🥕" },
  { id: "9", name: "Tomatoes", quantity: 6, unit: "pcs", expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), category: "Vegetables", icon: "🍅" },
  { id: "10", name: "Potato Chips", quantity: 3, unit: "bags", expiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), category: "Snacks", icon: "🍟" },
  { id: "11", name: "Cookies", quantity: 2, unit: "packs", expiryDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), category: "Snacks", icon: "🍪" },
  { id: "12", name: "Orange Juice", quantity: 1, unit: "L", expiryDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), category: "Drinks", icon: "🧃" },
  { id: "13", name: "Soda", quantity: 6, unit: "cans", expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), category: "Drinks", icon: "🥤" },
];

const getExpiryStatus = (expiryDate: Date) => {
  const now = new Date();
  const daysUntilExpiry = Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysUntilExpiry <= 0) return { status: "expired", label: "Expired", class: "status-expired" };
  if (daysUntilExpiry <= 3) return { status: "warning", label: `${daysUntilExpiry}d left`, class: "status-warning" };
  return { status: "fresh", label: `${daysUntilExpiry}d left`, class: "status-fresh" };
};

const FoodInventory = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isAlbumOpen, setIsAlbumOpen] = useState(false);
  const [inventory, setInventory] = useState<FoodItem[]>(mockInventory);
  const [removedItems, setRemovedItems] = useState<FoodItem[]>([]);

  // Base album items - different from current inventory
  const baseAlbumItems: FoodItem[] = [
    { id: "a1", name: "Strawberries", quantity: 1, unit: "pack", expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), category: "Fruits", icon: "🍓" },
    { id: "a2", name: "Grapes", quantity: 1, unit: "bunch", expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), category: "Fruits", icon: "🍇" },
    { id: "a3", name: "Pineapple", quantity: 1, unit: "pcs", expiryDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), category: "Fruits", icon: "🍍" },
    { id: "a4", name: "Broccoli", quantity: 2, unit: "heads", expiryDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), category: "Vegetables", icon: "🥦" },
    { id: "a5", name: "Bell Peppers", quantity: 3, unit: "pcs", expiryDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000), category: "Vegetables", icon: "🫑" },
    { id: "a6", name: "Spinach", quantity: 1, unit: "bag", expiryDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), category: "Vegetables", icon: "🥬" },
    { id: "a7", name: "Chocolate Bar", quantity: 2, unit: "bars", expiryDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000), category: "Snacks", icon: "🍫" },
    { id: "a8", name: "Nuts Mix", quantity: 1, unit: "pack", expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), category: "Snacks", icon: "🥜" },
    { id: "a9", name: "Crackers", quantity: 1, unit: "box", expiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), category: "Snacks", icon: "🍘" },
    { id: "a10", name: "Water Bottles", quantity: 6, unit: "bottles", expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), category: "Drinks", icon: "💧" },
    { id: "a11", name: "Green Tea", quantity: 1, unit: "box", expiryDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000), category: "Drinks", icon: "🍵" },
    { id: "a12", name: "Energy Drink", quantity: 4, unit: "cans", expiryDate: new Date(Date.now() + 200 * 24 * 60 * 60 * 1000), category: "Drinks", icon: "🥤" },
  ];

  // Combine base album items with removed items
  const albumItems = [...baseAlbumItems, ...removedItems];

  const addToInventory = (item: FoodItem) => {
    const newItem = { ...item, id: `inv_${Date.now()}` };
    setInventory(prev => [...prev, newItem]);
    // Remove from removedItems if it was there
    setRemovedItems(prev => prev.filter(removed => removed.id !== item.id));
    setIsAlbumOpen(false);
  };

  const removeFromInventory = (itemId: string) => {
    const itemToRemove = inventory.find(item => item.id === itemId);
    if (itemToRemove) {
      // Add to removedItems so it appears in album
      const albumItem = { ...itemToRemove, id: `removed_${Date.now()}` };
      setRemovedItems(prev => [...prev, albumItem]);
    }
    setInventory(prev => prev.filter(item => item.id !== itemId));
  };

  const categories = [...new Set(inventory.map(item => item.category))];

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="glass-card p-6 slide-up" style={{ animationDelay: "0.1s" }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Package className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-lg font-display font-semibold">Food Inventory</h2>
        </div>
        <div className="flex gap-2">
          <Dialog open={isAlbumOpen} onOpenChange={setIsAlbumOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline" className="border-primary/50 hover:bg-primary/10">
                <Plus className="w-4 h-4 mr-1" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Food Album</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {["Fruits", "Vegetables", "Snacks", "Drinks", "Dairy"].map(category => {
                  const categoryItems = albumItems.filter(item => item.category === category);
                  if (categoryItems.length === 0) return null;
                  return (
                    <div key={category} className="space-y-3">
                      <h3 className="font-semibold text-lg text-primary border-b border-primary/20 pb-2">{category}</h3>
                      <div className="grid gap-2">
                        {categoryItems.map(item => (
                          <div
                            key={item.id}
                            className="p-3 rounded-lg bg-secondary/30 border-2 border-blue-900 hover:border-primary/50 cursor-pointer transition-all hover:bg-secondary/50"
                            onClick={() => addToInventory(item)}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-xl">{item.icon}</span>
                              <div>
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-xs text-muted-foreground">{item.quantity} {item.unit}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border/50"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Badge
            variant={selectedCategory === null ? "default" : "outline"}
            className="cursor-pointer hover:bg-primary/20 transition-colors"
            onClick={() => setSelectedCategory(null)}
          >
            All
          </Badge>
          {categories.map(category => (
            <Badge
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary/20 transition-colors"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-[400px] overflow-y-auto pr-2">
        {filteredInventory.map((item, index) => {
          const expiry = getExpiryStatus(item.expiryDate);
          return (
            <div
              key={item.id}
              className="p-4 rounded-lg bg-secondary/30 border-2 border-blue-900 hover:border-primary/30 transition-all hover:bg-secondary/50 cursor-pointer group relative"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromInventory(item.id);
                }}
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive/20 hover:bg-destructive/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3 text-destructive" />
              </button>
              <div className="flex items-start justify-between mb-2">
                <span className="text-2xl">{item.icon}</span>
                <Badge variant="outline" className={`text-xs ${expiry.class} border`}>
                  {expiry.label}
                </Badge>
              </div>
              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                {item.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.quantity} {item.unit}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {item.category}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-border/30 flex justify-between text-sm text-muted-foreground">
        <span>{filteredInventory.length} items</span>
        <span>{inventory.filter(i => getExpiryStatus(i.expiryDate).status === "warning").length} expiring soon</span>
      </div>
    </div>
  );
};

export default FoodInventory;
