import { Mic, MicOff, Volume2 } from "lucide-react";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const VoiceRecognition = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Mock inventory for checking
  const inventory = ["Milk", "Eggs", "Cheese", "Apples", "Bananas", "Oranges", "Lettuce", "Carrots", "Tomatoes", "Chicken", "Bread"];

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1;
    speechSynthesis.speak(utterance);
  };

  const checkFoodAvailability = (spokenText: string) => {
    const text = spokenText.toLowerCase();
    
    // Extract food name from various question formats
    let foodName = "";
    
    // Handle different question patterns
    if (text.includes("do i have") || text.includes("is there") || text.includes("do we have")) {
      foodName = text.replace(/(do i have|is there|do we have|any|some|a|an|the)/g, "").trim();
    } else {
      foodName = text.trim();
    }
    
    // Clean up the food name
    foodName = foodName.replace(/[^a-zA-Z\s]/g, "").trim();
    
    const foundFood = inventory.find(food => 
      foodName.includes(food.toLowerCase()) || 
      food.toLowerCase().includes(foodName) ||
      foodName === food.toLowerCase()
    );

    if (foundFood) {
      const responseText = `Yes, ${foundFood} is available in your refrigerator`;
      setResponse(responseText);
      speak(responseText);
    } else if (foodName) {
      const responseText = `Sorry, ${foodName} is not available in your refrigerator`;
      setResponse(responseText);
      speak(responseText);
    } else {
      const responseText = "I didn't understand the food item. Please try again";
      setResponse(responseText);
      speak(responseText);
    }
  };

  const startListening = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognitionAPI = (window as Window & typeof globalThis & { webkitSpeechRecognition?: typeof SpeechRecognition }).webkitSpeechRecognition || window.SpeechRecognition;
      if (!SpeechRecognitionAPI) {
        setResponse("Voice recognition not supported in this browser");
        return;
      }
      recognitionRef.current = new SpeechRecognitionAPI();
      
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript("");
        setResponse("");
      };

      recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
        const spokenText = event.results[0][0].transcript;
        setTranscript(spokenText);
        checkFoodAvailability(spokenText);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (_event: SpeechRecognitionErrorEvent) => {
        setIsListening(false);
        setResponse("Voice recognition error. Please try again.");
      };

      recognitionRef.current.start();
    } else {
      setResponse("Voice recognition not supported in this browser");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  return (
    <Card className="glass-card p-4 slide-up" style={{ animationDelay: "0.5s" }}>
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Volume2 className="w-4 h-4 text-primary" />
        </div>
        <h3 className="text-sm font-semibold">Voice Assistant</h3>
      </div>

      <div className="text-center space-y-3">
        <Button
          onClick={isListening ? stopListening : startListening}
          className={`w-16 h-16 rounded-full ${
            isListening 
              ? 'bg-destructive hover:bg-destructive/90 animate-pulse' 
              : 'bg-primary hover:bg-primary/90'
          }`}
        >
          {isListening ? (
            <MicOff className="w-6 h-6" />
          ) : (
            <Mic className="w-6 h-6" />
          )}
        </Button>

        <p className="text-xs text-muted-foreground">
          {isListening ? "🎤 Listening... Say 'Do I have milk?' or just 'Apple'" : "🗣️ Ask about food availability"}
        </p>

        {transcript && (
          <div className="p-2 rounded bg-secondary/30 border border-blue-900">
            <p className="text-xs">
              <span className="font-medium">You said:</span> "{transcript}"
            </p>
          </div>
        )}

        {response && (
          <div className="p-2 rounded bg-primary/10 border border-primary/30">
            <p className="text-xs text-primary font-medium">{response}</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default VoiceRecognition;