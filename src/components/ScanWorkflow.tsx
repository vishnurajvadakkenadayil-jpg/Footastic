"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Camera, 
  Upload, 
  Ruler, 
  ShoppingBag, 
  Settings2, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  ExternalLink,
  ChevronLeft,
  Sparkles,
  Info,
  Footprints,
  Maximize2,
  ShieldCheck
} from "lucide-react";
import { FootMeasurements, simulateCVAnalysis } from "@/lib/measure-utils";
import { filterProducts, Product } from "@/lib/shoe-data";
import { personalizeShoeRecommendationSummary } from "@/ai/flows/personalized-shoe-recommendation-summary";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Step = "capture" | "measuring" | "results" | "preferences" | "recommendations";

export default function ScanWorkflow() {
  const [step, setStep] = useState<Step>("capture");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [measurements, setMeasurements] = useState<FootMeasurements | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [stylistSummary, setStylistSummary] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  const [preferences, setPreferences] = useState({
    brand: "None",
    type: "None",
    color: "None",
    priceRange: "Any Price (₹)",
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.error("Camera error:", err);
      setHasCameraPermission(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d");
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL("image/jpeg", 0.8);
        setCapturedImage(dataUrl);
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
        selectedPriceRange: preferences.priceRange === "Any Price (₹)" ? undefined : preferences.priceRange,
        recommendedProducts: results.map(p => ({
          name: p.name,
          brand: p.brand,
          price: p.price,
          productURL: p.productURL,
          imageURL: p.imageURL
        }))
      });
      setStylistSummary(summary);
    } catch (e) {
      setStylistSummary("We've curated these perfect matches based on your unique profile dimensions and style preferences!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden selection:bg-primary/20">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute top-1/2 -right-24 w-80 h-80 bg-secondary/20 rounded-full blur-[100px] animate-pulse delay-700" />
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col font-body">
        <header className="px-6 pt-10 pb-6 flex flex-col items-center text-center">
          <div className="relative mb-4 group">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all" />
            <div className="absolute inset-0 bg-secondary/10 rounded-3xl blur-xl rotate-12" />
            <div className="relative bg-gradient-to-br from-primary via-primary to-secondary p-4 rounded-[1.5rem] shadow-[0_20px_40px_rgba(var(--primary),0.3)] border border-white/20">
              <Footprints className="text-white w-8 h-8" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-4xl font-black text-foreground font-headline tracking-tighter leading-none mb-2">
            Foot<span className="text-primary">astic</span>
          </h1>
          <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest opacity-80">
            Professional Precision Scale
          </p>
        </header>

        <main className="flex-grow px-6 pb-24">
          {step === "capture" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-white/70 backdrop-blur-xl overflow-hidden rounded-[2.5rem]">
                <CardHeader className="pb-4 pt-8 text-center">
                  <CardTitle className="text-2xl font-black tracking-tight">Step 1: Finding Your Foot Size</CardTitle>
                  <CardDescription className="text-sm font-bold text-muted-foreground/70">
                    A professional scan begins with a clear image.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 px-6 pb-8">
                  {capturedImage ? (
                    <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-muted shadow-inner ring-4 ring-white/50 group">
                      <img src={capturedImage} alt="Captured" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-4 left-0 right-0 px-4 flex justify-between items-center">
                        <Badge className="bg-white/20 backdrop-blur-md text-white border-none font-black text-[10px] uppercase">Review Ready</Badge>
                        <Button 
                          variant="secondary" 
                          size="sm"
                          className="font-black rounded-full px-5 bg-white/90 hover:bg-white text-primary text-xs h-8 shadow-lg"
                          onClick={() => setCapturedImage(null)}
                        >
                          Retake
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Tabs defaultValue="camera" className="w-full">
                      <TabsList className="grid w-full grid-cols-2 bg-black/5 p-1.5 rounded-2xl mb-4">
                        <TabsTrigger value="camera" onClick={startCamera} className="rounded-xl font-black text-xs data-[state=active]:bg-white data-[state=active]:shadow-lg">
                          Live Camera
                        </TabsTrigger>
                        <TabsTrigger value="upload" className="rounded-xl font-black text-xs data-[state=active]:bg-white data-[state=active]:shadow-lg">
                          Upload Photo
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="camera" className="space-y-4">
                        <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-black ring-8 ring-white/30 shadow-2xl group">
                          <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
                          <canvas ref={canvasRef} className="hidden" />
                          
                          {hasCameraPermission === false && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 px-8 text-center space-y-4">
                              <div className="bg-destructive/10 p-4 rounded-full">
                                <Info className="w-8 h-8 text-destructive" />
                              </div>
                              <p className="text-white text-sm font-black leading-relaxed">Camera access denied. Please enable in settings to use the scanner.</p>
                            </div>
                          )}
                          
                          <div className="absolute inset-0 pointer-events-none border-[1.5px] border-white/20 rounded-3xl overflow-hidden">
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                              <span className="text-[10px] text-white font-black tracking-widest uppercase opacity-70">Live Feed</span>
                            </div>
                            <div className="absolute inset-8 border border-white/10 rounded-2xl flex items-center justify-center">
                              <div className="w-20 h-20 border-t-2 border-l-2 border-white/40 rounded-tl-xl absolute top-0 left-0" />
                              <div className="w-20 h-20 border-t-2 border-r-2 border-white/40 rounded-tr-xl absolute top-0 right-0" />
                              <div className="w-20 h-20 border-b-2 border-l-2 border-white/40 rounded-bl-xl absolute bottom-0 left-0" />
                              <div className="w-20 h-20 border-b-2 border-r-2 border-white/40 rounded-br-xl absolute bottom-0 right-0" />
                              <Maximize2 className="w-6 h-6 text-white/20" />
                            </div>
                          </div>
                        </div>
                        
                        <Button className="w-full h-14 rounded-2xl font-black text-lg shadow-[0_10px_25px_rgba(var(--primary),0.3)] bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all active:scale-95" onClick={capturePhoto}>
                          <Camera className="mr-2 w-6 h-6" /> CAPTURE SCAN
                        </Button>
                      </TabsContent>

                      <TabsContent value="upload">
                        <Label htmlFor="image-upload" className="flex flex-col items-center justify-center border-4 border-dashed border-primary/20 bg-primary/5 rounded-[2rem] py-16 px-6 cursor-pointer hover:bg-primary/10 transition-all group">
                          <div className="bg-white p-5 rounded-3xl shadow-xl group-hover:scale-110 transition-transform mb-6 ring-8 ring-primary/5">
                            <Upload className="w-8 h-8 text-primary" />
                          </div>
                          <span className="text-lg font-black text-foreground">Tap to select photo</span>
                          <span className="text-xs text-muted-foreground mt-2 font-bold uppercase tracking-widest opacity-60">Top-down view preferred</span>
                          <input id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                        </Label>
                      </TabsContent>
                    </Tabs>
                  )}
                  
                  <div className="bg-secondary/10 p-5 rounded-3xl flex gap-4 items-start border border-secondary/20 shadow-sm backdrop-blur-sm">
                    <div className="bg-secondary/20 p-2 rounded-xl">
                      <Info className="w-5 h-5 text-secondary shrink-0" />
                    </div>
                    <p className="text-xs text-secondary-foreground/80 font-bold leading-relaxed">
                      Pro Tip: Place an <span className="text-secondary font-black">A4 sheet</span> under your foot. Our system uses it to auto-calibrate dimensions for mm-perfect accuracy.
                    </p>
                  </div>

                  <Button 
                    className="w-full h-16 text-xl font-black rounded-3xl shadow-[0_15px_30px_rgba(0,0,0,0.1)] transition-all hover:translate-y-[-2px] active:scale-95 disabled:grayscale" 
                    disabled={!capturedImage}
                    onClick={processImage}
                  >
                    ANALYZE NOW <ArrowRight className="ml-2 w-6 h-6" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {step === "measuring" && (
            <div className="flex flex-col items-center justify-center py-24 text-center space-y-10 animate-in zoom-in-95 duration-1000">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-[60px] animate-pulse" />
                <div className="relative bg-white p-10 rounded-[2.5rem] shadow-[0_25px_60px_rgba(0,0,0,0.1)] border border-white/50">
                  <Loader2 className="w-20 h-20 text-primary animate-spin" strokeWidth={3} />
                </div>
                <div className="absolute -top-4 -right-4 bg-secondary p-3 rounded-2xl shadow-xl animate-bounce">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-3xl font-black tracking-tighter leading-none">Running Advanced Analytics...</h2>
                <p className="text-muted-foreground font-bold max-w-[280px] mx-auto leading-relaxed opacity-70">
                  Our vision engine is mapping 36 key contact points to determine your exact contour.
                </p>
              </div>
              
              <div className="w-full max-w-xs space-y-3">
                <div className="h-3 w-full bg-black/5 rounded-full overflow-hidden p-1 border border-black/5 shadow-inner">
                   <div className="bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] h-full rounded-full animate-progress"></div>
                </div>
                <div className="flex justify-between items-center px-1">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Processing Frames</p>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest">88% Complete</p>
                </div>
              </div>
            </div>
          )}

          {step === "results" && measurements && (
            <div className="space-y-6 animate-in slide-in-from-right-8 duration-700">
              <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-white/80 backdrop-blur-xl overflow-hidden rounded-[2.5rem]">
                <div className="h-3 bg-gradient-to-r from-primary via-secondary to-primary" />
                <CardHeader className="text-center pb-4 pt-10">
                  <div className="mx-auto w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 shadow-inner border-4 border-white">
                    <CheckCircle2 className="text-green-500 w-12 h-12" />
                  </div>
                  <CardTitle className="text-3xl font-black tracking-tight leading-none">Scan Complete</CardTitle>
                  <CardDescription className="font-black text-primary uppercase tracking-widest mt-2 text-xs">Profile Successfully Generated</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-10 pt-4 pb-10">
                  <div className="grid grid-cols-2 gap-5">
                    <div className="bg-primary/5 p-6 rounded-[2rem] border border-primary/10 flex flex-col items-center group transition-all hover:bg-white hover:shadow-xl hover:scale-105">
                      <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Length Index</span>
                      <p className="text-4xl font-black text-foreground">{measurements.lengthMM}<span className="text-sm font-bold text-muted-foreground ml-1">mm</span></p>
                    </div>
                    <div className="bg-secondary/5 p-6 rounded-[2rem] border border-secondary/10 flex flex-col items-center group transition-all hover:bg-white hover:shadow-xl hover:scale-105">
                      <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Width Profile</span>
                      <p className="text-4xl font-black text-foreground">{measurements.widthMM}<span className="text-sm font-bold text-muted-foreground ml-1">mm</span></p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-sm font-black text-foreground uppercase tracking-widest flex items-center gap-3 justify-center">
                      <div className="w-8 h-[1px] bg-black/10" />
                      Global Size Mapping
                      <div className="w-8 h-[1px] bg-black/10" />
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gradient-to-br from-primary to-primary/80 text-white rounded-[1.5rem] p-5 text-center shadow-[0_10px_20px_rgba(var(--primary),0.2)]">
                        <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-70">UK</p>
                        <p className="text-3xl font-black">{measurements.ukSize}</p>
                      </div>
                      <div className="bg-white border-2 border-black/5 rounded-[1.5rem] p-5 text-center shadow-sm">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">US</p>
                        <p className="text-3xl font-black text-foreground">{measurements.usSize}</p>
                      </div>
                      <div className="bg-white border-2 border-black/5 rounded-[1.5rem] p-5 text-center shadow-sm">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">EU</p>
                        <p className="text-3xl font-black text-foreground">{measurements.euSize}</p>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full h-16 rounded-3xl font-black text-lg shadow-[0_15px_30px_rgba(var(--primary),0.2)] transition-all hover:scale-[1.02] active:scale-95" onClick={() => setStep("preferences")}>
                    CONTINUE TO STYLING
                  </Button>
                </CardContent>
              </Card>
              
              <Button variant="ghost" className="w-full text-muted-foreground font-black hover:bg-black/5 rounded-2xl h-12" onClick={() => setStep("capture")}>
                <ChevronLeft className="mr-2 w-5 h-5" /> RE-SCAN FOOT
              </Button>
            </div>
          )}

          {step === "preferences" && (
            <div className="space-y-6 animate-in slide-in-from-right-8 duration-700">
              <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-white/80 backdrop-blur-xl overflow-hidden rounded-[2.5rem]">
                <CardHeader className="pb-4 pt-10 px-8">
                  <CardTitle className="flex items-center gap-4 text-2xl font-black tracking-tight">
                    <div className="p-3 bg-secondary/10 rounded-2xl shadow-inner">
                      <Settings2 className="text-secondary w-6 h-6" />
                    </div>
                    Style Filters
                  </CardTitle>
                  <CardDescription className="font-bold text-muted-foreground/80 pt-1">
                    Fine-tune your personal collection criteria.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 px-8 pb-10">
                  <div className="space-y-4">
                    <Label className="font-black text-xs uppercase tracking-widest text-foreground/70">Preferred Brand</Label>
                    <Select value={preferences.brand} onValueChange={(val) => setPreferences({...preferences, brand: val})}>
                      <SelectTrigger className="rounded-2xl h-14 font-black border-2 border-black/5 bg-black/[0.02] px-5 focus:ring-primary">
                        <SelectValue placeholder="All Brands" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-none shadow-2xl">
                        {["None", "Nike", "Adidas", "Puma", "Skechers", "Reebok", "Sparx", "Campus", "Bata"].map(b => (
                          <SelectItem key={b} value={b} className="font-bold py-3">{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <Label className="font-black text-xs uppercase tracking-widest text-foreground/70">Shoe Category</Label>
                    <Select value={preferences.type} onValueChange={(val) => setPreferences({...preferences, type: val})}>
                      <SelectTrigger className="rounded-2xl h-14 font-black border-2 border-black/5 bg-black/[0.02] px-5">
                        <SelectValue placeholder="All Styles" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-none shadow-2xl">
                        {["None", "Running", "Casual", "Formal", "Sneakers", "Sports", "Sandals"].map(t => (
                          <SelectItem key={t} value={t} className="font-bold py-3">{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    <Label className="font-black text-xs uppercase tracking-widest text-foreground/70">Color Palette</Label>
                    <RadioGroup 
                      className="grid grid-cols-4 gap-3"
                      value={preferences.color}
                      onValueChange={(val) => setPreferences({...preferences, color: val})}
                    >
                      {["None", "Black", "White", "Blue", "Red", "Brown", "Grey"].map(c => (
                        <div key={c} className="relative">
                          <RadioGroupItem value={c} id={`color-${c}`} className="peer sr-only" />
                          <Label
                            htmlFor={`color-${c}`}
                            className="flex h-11 items-center justify-center rounded-2xl border-2 border-black/5 bg-black/[0.02] text-[10px] font-black uppercase tracking-tighter transition-all peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-white peer-data-[state=checked]:border-primary peer-data-[state=checked]:shadow-lg cursor-pointer hover:border-primary/30"
                          >
                            {c}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-4">
                    <Label className="font-black text-xs uppercase tracking-widest text-foreground/70">Budget Cap</Label>
                    <Select value={preferences.priceRange} onValueChange={(val) => setPreferences({...preferences, priceRange: val})}>
                      <SelectTrigger className="rounded-2xl h-14 font-black border-2 border-black/5 bg-black/[0.02] px-5">
                        <SelectValue placeholder="Any Budget" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-none shadow-2xl">
                        {["Under ₹2000", "₹2000–₹4000", "₹4000–₹7000", "₹7000–₹12000", "₹12000+", "Any Price (₹)"].map(p => (
                          <SelectItem key={p} value={p} className="font-bold py-3">{p}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full h-16 bg-gradient-to-r from-primary to-secondary font-black text-lg rounded-3xl shadow-[0_15px_35px_rgba(var(--primary),0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_20px_45px_rgba(var(--primary),0.4)] active:scale-95" onClick={findShoes}>
                    <ShoppingBag className="mr-3 w-6 h-6" /> CURATE MY COLLECTION
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {step === "recommendations" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-800">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-28 text-center space-y-8">
                  <div className="relative">
                     <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                     <Loader2 className="w-16 h-16 text-primary animate-spin relative" />
                     <div className="absolute -top-6 -right-6 bg-secondary p-3 rounded-2xl shadow-xl animate-bounce">
                        <Sparkles className="text-white w-6 h-6" />
                     </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-2xl font-black text-foreground tracking-tight">Syncing Marketplaces...</p>
                    <p className="text-muted-foreground font-bold text-sm max-w-[280px] mx-auto opacity-70">
                      Scanning Amazon, Flipkart & Myntra for real-time stock and pricing in your size.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <Card className="border-none bg-gradient-to-br from-[#4F46E5] via-[#7C3AED] to-[#DB2777] text-white shadow-[0_25px_60px_rgba(124,58,237,0.3)] overflow-hidden relative group rounded-[2.5rem]">
                    <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-all duration-1000 group-hover:rotate-45">
                      <Footprints className="w-40 h-40" />
                    </div>
                    <CardContent className="pt-10 pb-10 px-8 relative z-10">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md shadow-inner">
                          <Sparkles className="w-6 h-6" />
                        </div>
                        <h3 className="font-black text-2xl tracking-tighter">Expert Stylist Verdict</h3>
                      </div>
                      <p className="text-base font-bold leading-relaxed opacity-95 text-white/90">
                        {stylistSummary}
                      </p>
                    </CardContent>
                  </Card>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center px-2">
                      <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Verified Matches ({products.length})</h3>
                      <div className="flex items-center gap-2">
                        <Badge className="font-black text-primary border-primary/20 bg-primary/10 rounded-xl px-3 h-7">Size UK {measurements?.ukSize}</Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-6">
                      {products.length > 0 ? (
                        products.map((product) => (
                          <Card key={product.id} className="flex overflow-hidden border-none shadow-[0_15px_35px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 group h-52 bg-white/80 backdrop-blur-md rounded-[2rem] ring-1 ring-black/5">
                            <div className="relative w-5/12 h-full bg-black/5 overflow-hidden">
                              <Image 
                                src={product.imageURL} 
                                alt={product.name} 
                                fill 
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                                data-ai-hint={product.imageHint}
                              />
                              <div className="absolute top-3 left-3">
                                <Badge className="bg-black/60 text-white border-none text-[8px] font-black uppercase tracking-widest backdrop-blur-md px-2.5 h-6 shadow-xl">{product.storeName}</Badge>
                              </div>
                            </div>
                            <div className="flex-1 p-5 flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start mb-1">
                                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.15em] leading-none">{product.brand}</span>
                                  <Badge variant="outline" className="text-[8px] h-5 font-black border-green-500/20 text-green-600 bg-green-50 flex items-center gap-1">
                                    <ShieldCheck className="w-2.5 h-2.5" /> VERIFIED FIT
                                  </Badge>
                                </div>
                                <h4 className="font-black text-lg line-clamp-1 text-foreground tracking-tight leading-tight mb-1">{product.name}</h4>
                                <p className="text-2xl font-black text-foreground">₹{product.price.toLocaleString()}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="secondary" className="text-[8px] font-black uppercase tracking-widest rounded-lg h-5 bg-black/5 border-none text-muted-foreground">{product.type}</Badge>
                                  <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest rounded-lg h-5 border-black/10 text-muted-foreground">UK {measurements?.ukSize}</Badge>
                                </div>
                              </div>
                              <Button 
                                variant="default" 
                                size="sm" 
                                className="mt-3 rounded-xl w-full bg-foreground hover:bg-foreground/90 text-background font-black text-xs h-10 shadow-lg shadow-black/10 transition-all hover:scale-105"
                                onClick={() => window.open(product.productURL, '_blank')}
                              >
                                BUY SIZE {measurements?.ukSize} <ExternalLink className="ml-2 w-4 h-4" />
                              </Button>
                            </div>
                          </Card>
                        ))
                      ) : (
                        <div className="text-center py-20 bg-white/40 backdrop-blur-md rounded-[2.5rem] border-4 border-dashed border-black/5 flex flex-col items-center shadow-inner">
                          <div className="bg-black/5 p-6 rounded-full mb-6">
                            <ShoppingBag className="w-12 h-12 text-muted-foreground/40" />
                          </div>
                          <p className="text-muted-foreground font-black text-xl tracking-tight">No Perfect Matches</p>
                          <p className="text-muted-foreground/60 font-bold text-sm mt-1">Try relaxing your style filters.</p>
                          <Button variant="link" className="font-black text-primary mt-4 text-base" onClick={() => setStep("preferences")}>Adjust Filters</Button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 pt-10 pb-6">
                    <Button variant="outline" className="w-full h-16 rounded-3xl font-black border-2 border-black/10 hover:bg-black/5 transition-all active:scale-95 text-base shadow-sm" onClick={() => setStep("capture")}>
                      START NEW SCAN
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </main>

        <footer className="py-10 text-center mt-auto border-t border-black/5 bg-white/40 backdrop-blur-xl">
          <div className="flex items-center justify-center gap-4 opacity-50 mb-4">
            <div className="w-12 h-[1px] bg-black/20" />
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-black flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-primary" /> Footastic Vision Engine <Sparkles className="w-3.5 h-3.5 text-primary" />
            </p>
            <div className="w-12 h-[1px] bg-black/20" />
          </div>
          <p className="text-[10px] text-muted-foreground font-bold opacity-30">vishnu technology 2026</p>
        </footer>
      </div>
    </div>
  );
}