import { Video, Camera, Package, AlertCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DetectedItem {
  name: string;
  confidence: number;
  inStock: boolean;
  quantity?: number;
  unit?: string;
  category: string;
  icon: string;
  expiryDays?: number;
}

const CameraScanner = () => {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [detectedItem, setDetectedItem] = useState<DetectedItem | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Enhanced inventory with detailed information
  const inventory = [
    { name: "Milk", quantity: 2, unit: "L", category: "Dairy", icon: "🥛", expiryDays: 2 },
    { name: "Eggs", quantity: 12, unit: "pcs", category: "Dairy", icon: "🥚", expiryDays: 14 },
    { name: "Cheese", quantity: 500, unit: "g", category: "Dairy", icon: "🧀", expiryDays: 30 },
    { name: "Apples", quantity: 6, unit: "pcs", category: "Fruits", icon: "🍎", expiryDays: 7 },
    { name: "Bananas", quantity: 8, unit: "pcs", category: "Fruits", icon: "🍌", expiryDays: 4 },
    { name: "Oranges", quantity: 5, unit: "pcs", category: "Fruits", icon: "🍊", expiryDays: 8 },
    { name: "Lettuce", quantity: 1, unit: "head", category: "Vegetables", icon: "🥬", expiryDays: 3 },
    { name: "Carrots", quantity: 10, unit: "pcs", category: "Vegetables", icon: "🥕", expiryDays: 12 },
    { name: "Tomatoes", quantity: 6, unit: "pcs", category: "Vegetables", icon: "🍅", expiryDays: 5 }
  ];

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      });
      setIsCameraOpen(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        // Start auto-detection after 1 second
        setTimeout(() => {
          startAutoDetection();
        }, 1000);
      }
    } catch (error) {
      alert('Camera access denied');
    }
  };

  const startAutoDetection = () => {
    setIsDetecting(true);
    // Auto-detect every 3 seconds
    intervalRef.current = setInterval(() => {
      detectFood();
    }, 3000);
    // Initial detection
    detectFood();
  };

  const detectFood = () => {
    const detectableFoods = [
      { name: "Apple", category: "Fruits", icon: "🍎" },
      { name: "Banana", category: "Fruits", icon: "🍌" },
      { name: "Orange", category: "Fruits", icon: "🍊" },
      { name: "Milk", category: "Dairy", icon: "🥛" },
      { name: "Cheese", category: "Dairy", icon: "🧀" },
      { name: "Bread", category: "Bakery", icon: "🍞" },
      { name: "Lettuce", category: "Vegetables", icon: "🥬" },
      { name: "Carrots", category: "Vegetables", icon: "🥕" },
      { name: "Tomatoes", category: "Vegetables", icon: "🍅" },
      { name: "Eggs", category: "Dairy", icon: "🥚" }
    ];
    
    const randomFood = detectableFoods[Math.floor(Math.random() * detectableFoods.length)];
    const confidence = Math.floor(Math.random() * 20) + 80; // 80-99% confidence
    
    // Check if item is in inventory
    const inventoryItem = inventory.find(item => 
      item.name.toLowerCase().includes(randomFood.name.toLowerCase())
    );
    
    const detected: DetectedItem = {
      name: randomFood.name,
      confidence,
      inStock: !!inventoryItem,
      quantity: inventoryItem?.quantity,
      unit: inventoryItem?.unit,
      category: randomFood.category,
      icon: randomFood.icon,
      expiryDays: inventoryItem?.expiryDays
    };
    
    setDetectedItem(detected);
  };

  const closeCamera = () => {
    if (videoRef.current) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setIsCameraOpen(false);
    setIsDetecting(false);
    setDetectedItem(null);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <Card className="glass-card p-4 slide-up" style={{ animationDelay: "0.6s" }}>
      <div className="flex items-center gap-2 mb-3">
        <Video className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold">Camera Scanner</h3>
      </div>

      <div className="space-y-3">
        {!isCameraOpen && (
          <div className="border border-dashed border-border/50 rounded p-2 text-center">
            <div className="py-7">
              <Button
                onClick={openCamera}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-8 text-sm"
              >
                <Camera className="w-4 h-4 mr-2" />
                Open Camera
              </Button>
            </div>
          </div>
        )}

        {/* Live Camera View with Auto-Detection */}
        {isCameraOpen && (
          <div>
            <div className="relative border border-dashed border-border/50 rounded p-2">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-40 object-cover rounded"
              />
              {isDetecting && (
                <div className="absolute top-2 right-2 bg-primary/20 text-primary text-xs px-2 py-1 rounded animate-pulse">
                  Auto-Detecting...
                </div>
              )}
            </div>
            <Button onClick={closeCamera} variant="outline" className="w-full h-8 text-sm mt-3">
              Stop Camera
            </Button>
          </div>
        )}

        {/* Enhanced Detection Results */}
        {isCameraOpen && detectedItem && (
          <div className="p-3 rounded-lg bg-secondary/30 border border-blue-900 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{detectedItem.icon}</span>
                <span className="font-medium text-sm">{detectedItem.name}</span>
              </div>
              <Badge variant="outline" className="text-xs">
                {detectedItem.confidence}% sure
              </Badge>
            </div>
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{detectedItem.category}</span>
              <div className="flex items-center gap-1">
                {detectedItem.inStock ? (
                  <>
                    <Package className="w-3 h-3 text-green-500" />
                    <span className="text-green-500 font-medium">
                      {detectedItem.quantity} {detectedItem.unit} in stock
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3 h-3 text-orange-500" />
                    <span className="text-orange-500 font-medium">Not in stock</span>
                  </>
                )}
              </div>
            </div>
            
            {detectedItem.inStock && detectedItem.expiryDays && (
              <div className="text-xs text-muted-foreground text-center pt-1 border-t border-border/30">
                Expires in {detectedItem.expiryDays} days
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default CameraScanner;