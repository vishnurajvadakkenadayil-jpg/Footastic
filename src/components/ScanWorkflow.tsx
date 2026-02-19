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
  Info
} from "lucide-react";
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
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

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
      setAiSummary("We've curated these perfect matches based on your unique profile!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background flex flex-col font-body selection:bg-primary/10">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex flex-col items-center">
        <div className="bg-primary/10 p-2.5 rounded-2xl mb-3">
          <Ruler className="text-primary w-6 h-6" />
        </div>
        <h1 className="text-3xl font-extrabold text-foreground font-headline tracking-tighter">
          Foot<span className="text-primary">astic</span>
        </h1>
        <p className="text-muted-foreground text-sm font-medium mt-1">Precision fit, personal style.</p>
      </header>

      <main className="flex-grow px-6 pb-20">
        {step === "capture" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <Card className="border-none shadow-2xl shadow-primary/5 bg-card/80 backdrop-blur-md overflow-hidden">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold">Start Your Scan</CardTitle>
                <CardDescription className="text-sm font-medium">
                  Follow the guide for a professional-grade fit assessment.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {capturedImage ? (
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-muted shadow-inner ring-1 ring-border">
                    <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                    <Button 
                      variant="secondary" 
                      size="sm"
                      className="absolute bottom-4 right-4 font-bold rounded-full px-4"
                      onClick={() => setCapturedImage(null)}
                    >
                      Retake Photo
                    </Button>
                  </div>
                ) : (
                  <Tabs defaultValue="upload" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 rounded-xl">
                      <TabsTrigger value="upload" className="rounded-lg font-bold data-[state=active]:shadow-sm">Upload</TabsTrigger>
                      <TabsTrigger value="camera" onClick={startCamera} className="rounded-lg font-bold data-[state=active]:shadow-sm">Camera</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="upload" className="pt-4 mt-0">
                      <Label htmlFor="image-upload" className="flex flex-col items-center justify-center border-2 border-dashed border-primary/20 bg-primary/5 rounded-2xl py-12 px-4 cursor-pointer hover:bg-primary/10 transition-all group">
                        <div className="bg-white p-3 rounded-full shadow-sm group-hover:scale-110 transition-transform mb-4">
                          <Upload className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-sm font-bold text-foreground">Tap to choose a photo</span>
                        <span className="text-xs text-muted-foreground mt-1 font-medium italic">Clear top-down view works best</span>
                        <input id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                      </Label>
                    </TabsContent>
                    
                    <TabsContent value="camera" className="pt-4 mt-0 space-y-4">
                      <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-black ring-1 ring-border shadow-2xl">
                        <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
                        <canvas ref={canvasRef} className="hidden" />
                        
                        {hasCameraPermission === false && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/80 px-8 text-center">
                            <p className="text-white text-sm font-bold">Please enable camera access in settings to use the scanner.</p>
                          </div>
                        )}
                        
                        {/* Camera Overlay Guide */}
                        <div className="absolute inset-4 border-2 border-white/20 rounded-xl pointer-events-none flex items-center justify-center">
                          <div className="w-32 h-32 border border-white/40 rounded-full opacity-20" />
                        </div>
                      </div>
                      
                      <Button className="w-full h-12 rounded-xl font-bold text-base shadow-lg shadow-primary/20" onClick={capturePhoto}>
                        <Camera className="mr-2 w-5 h-5" /> Capture Now
                      </Button>
                    </TabsContent>
                  </Tabs>
                )}
                
                <div className="bg-accent/50 p-4 rounded-xl flex gap-3 items-start border border-accent">
                  <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                    Place an A4 sheet under your foot for the most accurate sizing. Our AI uses it as a scale reference.
                  </p>
                </div>

                <Button 
                  className="w-full h-14 text-lg font-extrabold rounded-2xl shadow-xl shadow-primary/30 transition-all hover:scale-[1.02] active:scale-95" 
                  disabled={!capturedImage}
                  onClick={processImage}
                >
                  Analyze My Scan <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {step === "measuring" && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-8 animate-in zoom-in-95 duration-1000">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
              <div className="relative bg-white p-8 rounded-full shadow-2xl">
                <Loader2 className="w-16 h-16 text-primary animate-spin" strokeWidth={3} />
              </div>
              <Sparkles className="absolute -top-2 -right-2 text-secondary w-8 h-8 animate-bounce" />
            </div>
            
            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold tracking-tight">Detecting Fit Points...</h2>
              <p className="text-muted-foreground font-medium max-w-[250px] mx-auto leading-relaxed">
                Our computer vision is isolating foot contours and calculating dimensions.
              </p>
            </div>
            
            <div className="w-full max-w-xs space-y-2">
              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                 <div className="bg-gradient-to-r from-primary to-secondary h-full animate-progress" style={{width: '100%'}}></div>
              </div>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Optimizing calibration</p>
            </div>
          </div>
        )}

        {step === "results" && measurements && (
          <div className="space-y-6 animate-in slide-in-from-right-6 duration-700">
            <Card className="border-none shadow-2xl bg-white/90 backdrop-blur-md overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-primary to-secondary" />
              <CardHeader className="text-center pb-2">
                <div className="mx-auto w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4 shadow-sm border border-green-100">
                  <CheckCircle2 className="text-green-600 w-10 h-10" />
                </div>
                <CardTitle className="text-2xl font-extrabold">Scan Successful</CardTitle>
                <CardDescription className="font-bold text-primary">Your foot profile is ready</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-8 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 p-5 rounded-2xl border border-muted flex flex-col items-center group transition-colors hover:bg-white hover:shadow-lg">
                    <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest mb-1">Length</span>
                    <p className="text-3xl font-black text-foreground">{measurements.lengthMM}<span className="text-sm font-bold text-muted-foreground ml-1">mm</span></p>
                  </div>
                  <div className="bg-muted/50 p-5 rounded-2xl border border-muted flex flex-col items-center group transition-colors hover:bg-white hover:shadow-lg">
                    <span className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-widest mb-1">Width</span>
                    <p className="text-3xl font-black text-foreground">{measurements.widthMM}<span className="text-sm font-bold text-muted-foreground ml-1">mm</span></p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-extrabold text-foreground/80 uppercase tracking-wider flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-primary" /> Recommended Sizes
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-primary/5 border-2 border-primary rounded-2xl p-4 text-center shadow-sm">
                      <p className="text-[10px] font-black text-primary uppercase tracking-tighter mb-1">UK</p>
                      <p className="text-2xl font-black">{measurements.ukSize}</p>
                    </div>
                    <div className="bg-white border border-border rounded-2xl p-4 text-center shadow-sm">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter mb-1">US</p>
                      <p className="text-2xl font-black">{measurements.usSize}</p>
                    </div>
                    <div className="bg-white border border-border rounded-2xl p-4 text-center shadow-sm">
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter mb-1">EU</p>
                      <p className="text-2xl font-black">{measurements.euSize}</p>
                    </div>
                  </div>
                </div>

                <Button className="w-full h-14 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20" onClick={() => setStep("preferences")}>
                  Set Style Preferences
                </Button>
              </CardContent>
            </Card>
            
            <Button variant="ghost" className="w-full text-muted-foreground font-bold hover:bg-transparent" onClick={() => setStep("capture")}>
              <ChevronLeft className="mr-1 w-4 h-4" /> Retake Scan
            </Button>
          </div>
        )}

        {step === "preferences" && (
          <div className="space-y-6 animate-in slide-in-from-right-6 duration-700">
            <Card className="border-none shadow-2xl bg-card">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl font-bold">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Settings2 className="text-secondary w-5 h-5" />
                  </div>
                  Refine Results
                </CardTitle>
                <CardDescription className="font-medium">
                  We'll use these to filter the best available matches.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <Label className="font-bold text-foreground">Preferred Brand</Label>
                  <Select value={preferences.brand} onValueChange={(val) => setPreferences({...preferences, brand: val})}>
                    <SelectTrigger className="rounded-xl h-12 font-medium border-muted bg-muted/20">
                      <SelectValue placeholder="All Brands" />
                    </SelectTrigger>
                    <SelectContent>
                      {["None", "Nike", "Adidas", "Puma", "Skechers", "Reebok", "Sparx", "Campus", "Bata"].map(b => (
                        <SelectItem key={b} value={b} className="font-medium">{b}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label className="font-bold text-foreground">Style Profile</Label>
                  <Select value={preferences.type} onValueChange={(val) => setPreferences({...preferences, type: val})}>
                    <SelectTrigger className="rounded-xl h-12 font-medium border-muted bg-muted/20">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      {["None", "Running", "Casual", "Formal", "Sneakers", "Sports", "Sandals"].map(t => (
                        <SelectItem key={t} value={t} className="font-medium">{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label className="font-bold text-foreground">Color Preference</Label>
                  <RadioGroup 
                    className="grid grid-cols-4 gap-2"
                    value={preferences.color}
                    onValueChange={(val) => setPreferences({...preferences, color: val})}
                  >
                    {["None", "Black", "White", "Blue", "Red", "Brown", "Grey"].map(c => (
                      <div key={c}>
                        <RadioGroupItem value={c} id={`color-${c}`} className="peer sr-only" />
                        <Label
                          htmlFor={`color-${c}`}
                          className="flex h-10 items-center justify-center rounded-xl border border-muted bg-muted/20 text-xs font-bold transition-all peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-white peer-data-[state=checked]:border-primary cursor-pointer"
                        >
                          {c}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-3">
                  <Label className="font-bold text-foreground">Budget Range</Label>
                  <Select value={preferences.priceRange} onValueChange={(val) => setPreferences({...preferences, priceRange: val})}>
                    <SelectTrigger className="rounded-xl h-12 font-medium border-muted bg-muted/20">
                      <SelectValue placeholder="Any Price" />
                    </SelectTrigger>
                    <SelectContent>
                      {["Under ₹2000", "₹2000–₹4000", "₹4000–₹7000", "₹7000–₹12000", "₹12000+", "No limit"].map(p => (
                        <SelectItem key={p} value={p} className="font-medium">{p}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full h-14 bg-primary hover:bg-primary/90 font-black text-lg rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]" onClick={findShoes}>
                  <ShoppingBag className="mr-2 w-5 h-5" /> Curate My Collection
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {step === "recommendations" && (
          <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-800">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
                <div className="relative">
                   <Loader2 className="w-14 h-14 text-primary animate-spin" />
                   <Sparkles className="absolute -top-4 -right-4 text-secondary w-6 h-6 animate-pulse" />
                </div>
                <p className="text-xl font-extrabold text-foreground">Searching Global Marketplaces...</p>
                <p className="text-muted-foreground font-medium text-sm">Matching your size across Amazon, Myntra & more.</p>
              </div>
            ) : (
              <>
                {/* AI Summary Card */}
                <Card className="border-none bg-gradient-to-br from-primary via-primary to-secondary text-white shadow-2xl overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Sparkles className="w-32 h-32 rotate-12" />
                  </div>
                  <CardContent className="pt-8 pb-8 relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
                        <ShoppingBag className="w-5 h-5" />
                      </div>
                      <h3 className="font-black text-xl tracking-tight">AI Stylist Verdict</h3>
                    </div>
                    <p className="text-base font-bold leading-relaxed opacity-95">
                      {aiSummary}
                    </p>
                  </CardContent>
                </Card>

                {/* Products Section */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center px-1">
                    <h3 className="text-sm font-black text-muted-foreground uppercase tracking-widest">Available Matches ({products.length})</h3>
                    <Badge variant="outline" className="font-black text-primary border-primary/20 bg-primary/5">Size UK {measurements?.ukSize}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-5">
                    {products.length > 0 ? (
                      products.map((product) => (
                        <Card key={product.id} className="flex overflow-hidden border-none shadow-lg shadow-primary/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group h-44 bg-card ring-1 ring-border">
                          <div className="relative w-2/5 h-full bg-muted overflow-hidden">
                            <Image 
                              src={product.imageURL} 
                              alt={product.name} 
                              fill 
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                              data-ai-hint={product.imageHint}
                            />
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-white/90 text-black border-none text-[8px] font-black uppercase tracking-tighter backdrop-blur-sm shadow-sm">{product.storeName}</Badge>
                            </div>
                          </div>
                          <div className="flex-1 p-5 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start mb-1">
                                <span className="text-[10px] font-black text-primary/80 uppercase tracking-widest leading-none">{product.brand}</span>
                              </div>
                              <h4 className="font-black text-base line-clamp-1 text-foreground leading-tight mb-1">{product.name}</h4>
                              <p className="text-xl font-black text-foreground">₹{product.price.toLocaleString()}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary" className="text-[8px] font-black uppercase tracking-tighter rounded-md h-5">{product.type}</Badge>
                                <Badge variant="outline" className="text-[8px] font-black uppercase tracking-tighter rounded-md h-5">{product.color}</Badge>
                              </div>
                            </div>
                            <Button 
                              variant="default" 
                              size="sm" 
                              className="mt-3 rounded-xl w-full bg-primary hover:bg-primary/90 font-black text-xs h-9 shadow-md shadow-primary/10"
                              onClick={() => window.open(product.productURL, '_blank')}
                            >
                              Shop Now <ExternalLink className="ml-1.5 w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </Card>
                      ))
                    ) : (
                      <div className="text-center py-16 bg-muted/30 rounded-3xl border-2 border-dashed border-muted flex flex-col items-center">
                        <ShoppingBag className="w-12 h-12 text-muted-foreground/30 mb-4" />
                        <p className="text-muted-foreground font-bold">No exact matches found.</p>
                        <Button variant="link" className="font-black text-primary mt-1" onClick={() => setStep("preferences")}>Adjust Filters</Button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-6">
                  <Button variant="outline" className="w-full h-12 rounded-2xl font-black border-border hover:bg-accent transition-colors" onClick={() => setStep("capture")}>
                    New Scan
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* Footer Branding */}
      <footer className="py-8 text-center mt-auto border-t border-muted/50 bg-white/50 backdrop-blur-md">
        <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black flex items-center justify-center gap-2">
          <Sparkles className="w-3 h-3 text-primary" /> Powered by Footastic AI Vision <Sparkles className="w-3 h-3 text-primary" />
        </p>
      </footer>
    </div>
  );
}