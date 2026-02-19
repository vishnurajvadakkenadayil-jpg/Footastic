"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Camera, Upload, Ruler, ShoppingBag, Settings2, CheckCircle2, Loader2, ArrowRight, ExternalLink } from "lucide-react";
import { FootMeasurements, simulateCVAnalysis } from "@/lib/measure-utils";
import { filterProducts, Product } from "@/lib/shoe-data";
import { personalizeShoeRecommendationSummary } from "@/ai/flows/personalized-shoe-recommendation-summary";
import Image from "next/image";

type Step = "capture" | "measuring" | "results" | "preferences" | "recommendations";

export default function ScanWorkflow() {
  const [step, setStep] = useState<Step>("capture");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [measurements, setMeasurements] = useState<FootMeasurements | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [aiSummary, setAiSummary] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  // Preference state
  const [preferences, setPreferences] = useState({
    brand: "None",
    type: "None",
    color: "None",
    priceRange: "No limit",
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.error("Camera error:", err);
      alert("Please allow camera access to scan your feet.");
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL("image/jpeg");
        setCapturedImage(dataUrl);
        // Stop camera
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setCapturedImage(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!capturedImage) return;
    setStep("measuring");
    setIsLoading(true);
    try {
      const result = await simulateCVAnalysis(capturedImage);
      setMeasurements(result);
      setStep("results");
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const findShoes = async () => {
    if (!measurements) return;
    setIsLoading(true);
    setStep("recommendations");
    
    const results = filterProducts(
      measurements.ukSize,
      preferences.brand,
      preferences.type,
      preferences.color,
      preferences.priceRange
    );
    
    setProducts(results);

    try {
      const summary = await personalizeShoeRecommendationSummary({
        footLengthMM: measurements.lengthMM,
        footWidthMM: measurements.widthMM,
        recommendedUKSize: measurements.ukSize,
        recommendedUSSize: measurements.usSize,
        recommendedEUSize: measurements.euSize,
        selectedBrand: preferences.brand === "None" ? undefined : preferences.brand,
        selectedShoeType: preferences.type === "None" ? undefined : preferences.type,
        selectedColor: preferences.color === "None" ? undefined : preferences.color,
        selectedPriceRange: preferences.priceRange === "No limit" ? undefined : preferences.priceRange,
        recommendedProducts: results.map(p => ({
          name: p.name,
          brand: p.brand,
          price: p.price,
          productURL: p.productURL,
          imageURL: p.imageURL
        }))
      });
      setAiSummary(summary);
    } catch (e) {
      console.error("AI Summary generation failed", e);
      setAiSummary("We've found these recommendations based on your unique profile!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background p-4 flex flex-col gap-6">
      
      {/* Header */}
      <header className="flex flex-col items-center text-center pt-6 pb-2">
        <div className="bg-primary p-3 rounded-2xl mb-4 shadow-lg shadow-primary/20">
          <Ruler className="text-white w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">Footastic</h1>
        <p className="text-muted-foreground mt-1 font-medium">Scan your feet. Find your perfect fit.</p>
      </header>

      {/* Main Flow */}
      <main className="flex-grow">
        {step === "capture" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="overflow-hidden border-none shadow-xl bg-white/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Capture Your Feet</CardTitle>
                <CardDescription>
                  Follow these steps for the best measurement:
                  <ul className="list-disc list-inside mt-2 text-xs space-y-1">
                    <li>Place both feet flat on the floor</li>
                    <li>Keep camera directly above</li>
                    <li>Include an A4 sheet for calibration</li>
                  </ul>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {capturedImage ? (
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-muted">
                    <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
                    <Button 
                      variant="secondary" 
                      className="absolute bottom-4 right-4"
                      onClick={() => setCapturedImage(null)}
                    >
                      Retake
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Tabs defaultValue="upload">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="upload">Upload</TabsTrigger>
                        <TabsTrigger value="camera" onClick={startCamera}>Camera</TabsTrigger>
                      </TabsList>
                      <TabsContent value="upload" className="pt-4">
                        <Label htmlFor="image-upload" className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/20 rounded-xl py-12 px-4 cursor-pointer hover:bg-accent transition-colors">
                          <Upload className="w-10 h-10 text-muted-foreground mb-4" />
                          <span className="text-sm font-medium">Click to select an image</span>
                          <input id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                        </Label>
                      </TabsContent>
                      <TabsContent value="camera" className="pt-4 space-y-4">
                        <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-black">
                          <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
                          <canvas ref={canvasRef} className="hidden" />
                        </div>
                        <Button className="w-full" size="lg" onClick={capturePhoto}>
                          <Camera className="mr-2" /> Take Photo
                        </Button>
                      </TabsContent>
                    </Tabs>
                  </div>
                )}
                
                <Button 
                  className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/20" 
                  disabled={!capturedImage}
                  onClick={processImage}
                >
                  Analyze My Feet <ArrowRight className="ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {step === "measuring" && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-6 animate-in zoom-in-95 duration-500">
            <div className="relative">
              <Loader2 className="w-20 h-20 text-primary animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Ruler className="w-8 h-8 text-primary/50" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Scanning Your Feet...</h2>
              <p className="text-muted-foreground">Isolating foot contours and calibrating using reference object.</p>
            </div>
            <div className="w-full max-w-xs bg-muted h-2 rounded-full overflow-hidden">
               <div className="bg-primary h-full animate-[progress_3s_ease-in-out_infinite]" style={{width: '60%'}}></div>
            </div>
          </div>
        )}

        {step === "results" && measurements && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <Card className="border-none shadow-xl">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <CheckCircle2 className="text-green-600 w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">Measurement Complete</CardTitle>
                <CardDescription>Based on your scan, here is your profile.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-accent p-4 rounded-xl text-center">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Length</p>
                    <p className="text-2xl font-bold text-primary">{measurements.lengthMM} <span className="text-sm font-normal">mm</span></p>
                  </div>
                  <div className="bg-accent p-4 rounded-xl text-center">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Width</p>
                    <p className="text-2xl font-bold text-primary">{measurements.widthMM} <span className="text-sm font-normal">mm</span></p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-sm text-muted-foreground">Recommended Sizes</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="border-2 border-primary rounded-xl p-3 text-center bg-primary/5">
                      <p className="text-[10px] font-bold text-primary uppercase">UK</p>
                      <p className="text-xl font-bold">{measurements.ukSize}</p>
                    </div>
                    <div className="border border-input rounded-xl p-3 text-center">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">US</p>
                      <p className="text-xl font-bold">{measurements.usSize}</p>
                    </div>
                    <div className="border border-input rounded-xl p-3 text-center">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">EU</p>
                      <p className="text-xl font-bold">{measurements.euSize}</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full h-12" onClick={() => setStep("preferences")}>
                  Continue to Preferences
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {step === "preferences" && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings2 className="text-secondary" /> Style Preferences
                </CardTitle>
                <CardDescription>Tell us what you like to narrow down your search.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label>Preferred Brand</Label>
                  <Select value={preferences.brand} onValueChange={(val) => setPreferences({...preferences, brand: val})}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select Brand" />
                    </SelectTrigger>
                    <SelectContent>
                      {["None", "Nike", "Adidas", "Puma", "Skechers", "Reebok", "Sparx", "Campus"].map(b => (
                        <SelectItem key={b} value={b}>{b}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Shoe Type</Label>
                  <Select value={preferences.type} onValueChange={(val) => setPreferences({...preferences, type: val})}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {["None", "Running", "Casual", "Formal", "Sneakers", "Sports", "Sandals"].map(t => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Color</Label>
                  <RadioGroup 
                    className="grid grid-cols-3 gap-2"
                    value={preferences.color}
                    onValueChange={(val) => setPreferences({...preferences, color: val})}
                  >
                    {["None", "Black", "White", "Blue", "Red", "Multi", "Brown", "Grey"].map(c => (
                      <div key={c}>
                        <RadioGroupItem value={c} id={`color-${c}`} className="peer sr-only" />
                        <Label
                          htmlFor={`color-${c}`}
                          className="flex flex-col items-center justify-center rounded-xl border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                        >
                          <span className="text-xs">{c}</span>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-3">
                  <Label>Price Range (₹)</Label>
                  <Select value={preferences.priceRange} onValueChange={(val) => setPreferences({...preferences, priceRange: val})}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                      {["Under ₹2000", "₹2000–₹4000", "₹4000–₹7000", "₹7000–₹12000", "₹12000+", "No limit"].map(p => (
                        <SelectItem key={p} value={p}>{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full h-14 bg-secondary hover:bg-secondary/90 shadow-lg shadow-secondary/20 font-bold" onClick={findShoes}>
                  <ShoppingBag className="mr-2" /> Find My Shoes
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {step === "recommendations" && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                <Loader2 className="w-12 h-12 text-secondary animate-spin" />
                <p className="text-muted-foreground font-medium">Curating your collection...</p>
              </div>
            ) : (
              <>
                <Card className="border-none bg-gradient-to-br from-primary to-secondary text-white shadow-xl">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <ShoppingBag className="w-5 h-5" />
                      <h3 className="font-bold text-lg">Personal Stylist Pick</h3>
                    </div>
                    <p className="text-sm opacity-90 leading-relaxed italic">
                      "{aiSummary}"
                    </p>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-4">
                  {products.length > 0 ? (
                    products.map((product) => (
                      <Card key={product.id} className="flex overflow-hidden border-none shadow-md group">
                        <div className="relative w-1/3 aspect-square bg-muted">
                          <Image 
                            src={product.imageURL} 
                            alt={product.name} 
                            fill 
                            className="object-cover group-hover:scale-105 transition-transform"
                            data-ai-hint={`${product.brand} ${product.type} shoe`}
                          />
                        </div>
                        <div className="flex-1 p-4 flex flex-col justify-between">
                          <div>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{product.brand} • {product.type}</p>
                            <h4 className="font-bold text-lg line-clamp-1">{product.name}</h4>
                            <p className="text-secondary font-bold">₹{product.price.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground mt-1">Available at {product.storeName}</p>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="mt-2 rounded-lg w-fit"
                            onClick={() => window.open(product.productURL, '_blank')}
                          >
                            Shop Now <ExternalLink className="ml-1 w-3 h-3" />
                          </Button>
                        </div>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-10 bg-white/50 rounded-2xl border-2 border-dashed border-muted-foreground/10">
                      <p className="text-muted-foreground">No shoes found for these specific criteria.</p>
                      <Button variant="link" onClick={() => setStep("preferences")}>Try adjusting filters</Button>
                    </div>
                  )}
                </div>

                <Button variant="ghost" className="w-full text-muted-foreground" onClick={() => setStep("capture")}>
                  Start Over
                </Button>
              </>
            )}
          </div>
        )}
      </main>

      {/* Footer Branding */}
      <footer className="py-4 text-center">
        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Powered by Footastic AI</p>
      </footer>
    </div>
  );
}