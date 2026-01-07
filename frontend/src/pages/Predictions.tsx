// import { useState } from "react";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Progress } from "@/components/ui/progress";
// import { Badge } from "@/components/ui/badge";
// import { Textarea } from "@/components/ui/textarea";
// import { 
//   Brain, 
//   TrendingUp, 
//   Clock, 
//   IndianRupee, 
//   AlertTriangle,
//   CheckCircle,
//   BarChart3,
//   Calculator
// } from "lucide-react";

// const Predictions = () => {
//   const [formData, setFormData] = useState({
//     projectName: "",
//     projectType: "",
//     routeLength: "",
//     terrain: "",
//     weather: "",
//     materialCosts: "",
//     regulatoryTimeline: "",
//     vendorPerformance: "",
//     laborManpower: ""
//   });

//   const [prediction, setPrediction] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleInputChange = (field: string, value: string) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

// const handlePredict = async () => {
//     setIsLoading(true);
//     setPrediction(null);

//     // --- Prepare data for the API ---
//     // The backend now expects 'Route Description (in km)' as a feature.
//     const apiPayload = {
//       // ADD THIS LINE: It takes the value from the form and ensures it's a number.
//       "Route Description (in km)": parseFloat(formData.routeLength) || 0,

//       // The rest of the boolean flags
//       "Project Type_Substation": formData.projectType === 'substation',
//       "Project Type_Underground cable": formData.projectType === 'underground',
//       "Material/Labour Costs_Low": formData.materialCosts === 'low',
//       "Material/Labour Costs_Moderate": formData.materialCosts === 'moderate',
//       "Weather/Seasonal Data_Monsoon weather": formData.weather === 'monsoon',
//       "Weather/Seasonal Data_Natural Disaster": formData.weather === 'natural-disaster',
//       "Terrain/Env. Factors_Hill": formData.terrain === 'hill',
//       "Terrain/Env. Factors_Rural": formData.terrain === 'rural',
//       "Terrain/Env. Factors_Urban": formData.terrain === 'urban',
//       "Regulatory/Permitting Timelines_Standard permitting": formData.regulatoryTimeline === 'standard',
//       "Regulatory/Permitting Timelines_Urban/Industrial approval": formData.regulatoryTimeline === 'urban',
//       "Vendor Performance_Structured": formData.vendorPerformance === 'structured',
//       "Trained Manpower Influence_Highly skilled": formData.laborManpower === 'highly-skilled',
//       "Trained Manpower Influence_Sufficient": formData.laborManpower === 'sufficient',
//       "Delay Hindrances_ROW issues": true, 
//       "Delay Hindrances_Weather isssue": formData.weather !== 'moderate' && formData.weather !== 'dry',
//       "Cost Escalation Reasons_Labour cost inflation": formData.materialCosts === 'high',
//       "Cost Escalation Reasons_Material cost hike": formData.materialCosts === 'high',
//       "Demand-Supply Impact_cost surges": formData.materialCosts === 'high',
//       "Demand-Supply Impact_material delays": formData.vendorPerformance !== 'structured',
//     };

//     try {
//       // --- Call the Backend API ---
//       const response = await fetch('http://127.0.0.1:5000/predict', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(apiPayload),
//       });

//       if (!response.ok) {
//         throw new Error('Network response was not ok');
//       }

//       const predictionData = await response.json();
//       setPrediction(predictionData);

//     } catch (error) {
//       console.error("Failed to fetch prediction:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const getRiskColor = (score: number) => {
//     if (score >= 80) return "text-destructive";
//     if (score >= 60) return "text-warning";
//     return "text-success";
//   };

//   const getRiskLevel = (score: number) => {
//     if (score >= 80) return "High";
//     if (score >= 60) return "Medium";
//     return "Low";
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-primary to-primary-light">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="text-center">
//             <h1 className="text-3xl font-bold text-white">ML Prediction Engine</h1>
//             <p className="text-white/90 mt-2">
//               Advanced machine learning models to predict project outcomes
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Input Form */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <Calculator className="h-5 w-5 text-primary" />
//                 <span>Project Parameters</span>
//               </CardTitle>
//               <CardDescription>
//                 Enter project details for AI-powered risk assessment
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="projectName">Project Name</Label>
//                 <Input
//                   id="projectName"
//                   placeholder="e.g., Delhi-Mumbai Transmission Line"
//                   value={formData.projectName}
//                   onChange={(e) => handleInputChange("projectName", e.target.value)}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="projectType">Project Type</Label>
//                   <Select onValueChange={(value) => handleInputChange("projectType", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select type" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="ohl">Overhead Lines</SelectItem>
//                       <SelectItem value="substation">Substation</SelectItem>
//                       <SelectItem value="underground">Underground Cable</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="routeLength">Route Length (km)</Label>
//                   <Input
//                     id="routeLength"
//                     type="number"
//                     placeholder="e.g., 250"
//                     value={formData.routeLength}
//                     onChange={(e) => handleInputChange("routeLength", e.target.value)}
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="terrain">Terrain Type</Label>
//                   <Select onValueChange={(value) => handleInputChange("terrain", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select terrain" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="urban">Urban</SelectItem>
//                       <SelectItem value="rural">Rural</SelectItem>
//                       <SelectItem value="hill">Hill/Mountain</SelectItem>
//                       <SelectItem value="forest">Forest</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="weather">Weather Conditions</Label>
//                   <Select onValueChange={(value) => handleInputChange("weather", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select conditions" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="monsoon">Monsoon Weather</SelectItem>
//                       <SelectItem value="natural-disaster">Natural Disaster Prone</SelectItem>
//                       <SelectItem value="dry">Dry Climate</SelectItem>
//                       <SelectItem value="moderate">Moderate</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="materialCosts">Material/Labor Costs</Label>
//                   <Select onValueChange={(value) => handleInputChange("materialCosts", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select level" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="low">Low</SelectItem>
//                       <SelectItem value="moderate">Moderate</SelectItem>
//                       <SelectItem value="high">High</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="regulatoryTimeline">Regulatory Timeline</Label>
//                   <Select onValueChange={(value) => handleInputChange("regulatoryTimeline", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select timeline" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="standard">Standard Permitting</SelectItem>
//                       <SelectItem value="forest">Forest/Env Clearance</SelectItem>
//                       <SelectItem value="urban">Urban/Industrial Approval</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="vendorPerformance">Vendor Performance</Label>
//                   <Select onValueChange={(value) => handleInputChange("vendorPerformance", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select performance" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="structured">Structured</SelectItem>
//                       <SelectItem value="semi-structured">Semi-structured</SelectItem>
//                       <SelectItem value="unstructured">Unstructured</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="laborManpower">Labor Manpower</Label>
//                   <Select onValueChange={(value) => handleInputChange("laborManpower", value)}>
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select availability" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="highly-skilled">Highly Skilled</SelectItem>
//                       <SelectItem value="efficient">Efficient</SelectItem>
//                       <SelectItem value="sufficient">Sufficient</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//               <Button 
//                 onClick={handlePredict} 
//                 className="w-full" 
//                 size="lg"
//                 disabled={isLoading}
//               >
//                 {isLoading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
//                     Analyzing...
//                   </>
//                 ) : (
//                   <>
//                     <Brain className="mr-2 h-4 w-4" />
//                     Generate Prediction
//                   </>
//                 )}
//               </Button>
//             </CardContent>
//           </Card>

//           {/* Results */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <BarChart3 className="h-5 w-5 text-primary" />
//                 <span>AI Prediction Results</span>
//               </CardTitle>
//               <CardDescription>
//                 Machine learning analysis and risk assessment
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               {!prediction ? (
//                 <div className="h-96 flex items-center justify-center text-center">
//                   <div className="space-y-4">
//                     <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
//                       <Brain className="h-8 w-8 text-primary" />
//                     </div>
//                     <div>
//                       <h3 className="text-lg font-semibold text-foreground">Ready for Analysis</h3>
//                       <p className="text-muted-foreground">
//                         Fill in the project parameters and click "Generate Prediction"
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="space-y-6">
//                   {/* Risk Score */}
//                   <div className="text-center p-6 bg-gradient-to-br from-muted/20 to-primary/5 rounded-lg">
//                     <div className="text-3xl font-bold mb-2">
//                       <span className={getRiskColor(prediction.riskScore)}>
//                         {prediction.riskScore}/100
//                       </span>
//                     </div>
//                     <div className="text-lg font-semibold text-foreground mb-1">
//                       Overall Risk Score
//                     </div>
//                     <Badge 
//                       className={`${
//                         prediction.riskScore >= 80 ? 'bg-destructive' : 
//                         prediction.riskScore >= 60 ? 'bg-warning text-warning-foreground' : 
//                         'bg-success'
//                       }`}
//                     >
//                       {getRiskLevel(prediction.riskScore)} Risk
//                     </Badge>
//                   </div>

//                   {/* Predictions */}
//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="p-4 border border-border rounded-lg bg-gradient-to-r from-white to-orange-50">
//                       <div className="flex items-center space-x-2 mb-2">
//                         <Clock className="h-4 w-4 text-warning" />
//                         <span className="text-sm font-medium text-muted-foreground">Time Delay</span>
//                       </div>
//                       <div className="text-2xl font-bold text-foreground">
//                         {prediction.timeDelay} months
//                       </div>
//                     </div>

//                     <div className="p-4 border border-border rounded-lg bg-gradient-to-r from-white to-red-50">
//                       <div className="flex items-center space-x-2 mb-2">
//                         <IndianRupee className="h-4 w-4 text-destructive" />
//                         <span className="text-sm font-medium text-muted-foreground">Cost Overrun</span>
//                       </div>
//                       <div className="text-2xl font-bold text-foreground">
//                         +{prediction.costOverrun}%
//                       </div>
//                     </div>
//                   </div>

//                   {/* Confidence */}
//                   <div className="p-4 border border-border rounded-lg">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-sm font-medium text-foreground">Model Confidence</span>
//                       <span className="text-sm font-semibold text-success">{prediction.confidence}%</span>
//                     </div>
//                     <Progress value={prediction.confidence} className="h-2" />
//                   </div>

//                   {/* Key Risk Factors */}
//                   <div>
//                     <h4 className="text-lg font-semibold text-foreground mb-3">Key Risk Factors</h4>
//                     <div className="space-y-3">
//                       {prediction.keyFactors.map((factor, index) => (
//                         <div key={index} className="space-y-2">
//                           <div className="flex justify-between items-center">
//                             <span className="text-sm font-medium text-foreground">{factor.name}</span>
//                             <span className="text-sm text-muted-foreground">{factor.impact}% impact</span>
//                           </div>
//                           <Progress value={factor.impact} className="h-1.5" />
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Predictions;

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import "./stars.css";
import { 
  Brain, 
  TrendingUp, 
  Clock, 
  IndianRupee, 
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Calculator
} from "lucide-react";

// Safe color parsing function
const parseHexColor = (hex: string) => {
  const cleanHex = hex.replace('#', '');
  if (!/^[0-9A-Fa-f]{3}$|^[0-9A-Fa-f]{6}$|^[0-9A-Fa-f]{8}$/.test(cleanHex)) {
    console.warn(`Invalid hex color: ${hex}, using fallback`);
    return [0.32, 0.15, 1.0];
  }
  
  let r, g, b;
  if (cleanHex.length === 3) {
    r = parseInt(cleanHex[0] + cleanHex[0], 16);
    g = parseInt(cleanHex[1] + cleanHex[1], 16);
    b = parseInt(cleanHex[2] + cleanHex[2], 16);
  } else {
    r = parseInt(cleanHex.slice(0, 2), 16);
    g = parseInt(cleanHex.slice(2, 4), 16);
    b = parseInt(cleanHex.slice(4, 6), 16);
  }
  
  return [r / 255, g / 255, b / 255];
};

// Aurora component
const Aurora = ({ colorStops = ["#5227FF", "#FF9FFC", "#5227FF"], blend = 0.8, amplitude = 2.5, speed = 0.6 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const colors = colorStops.map(parseHexColor);
    
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    let animationId: number;
    let time = 0;
    
    const animate = () => {
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      
      colors.forEach((color, index) => {
        const [r, g, b] = color;
        const alpha = Math.sin(time * speed + index) * 0.3 + 0.4;
        gradient.addColorStop(index / (colors.length - 1), `rgba(${r * 255}, ${g * 255}, ${b * 255}, ${alpha * blend})`);
      });
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      time += 0.01;
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [colorStops, blend, amplitude, speed]);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none opacity-30 w-full h-full"
      style={{ zIndex: -1 }}
    />
  );
};

const Predictions = () => {
  const [formData, setFormData] = useState({
    projectName: "",
    projectType: "",
    routeLength: "",
    terrain: "",
    weather: "",
    materialCosts: "",
    regulatoryTimeline: "",
    vendorPerformance: "",
    laborManpower: ""
  });

  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePredict = async () => {
    setIsLoading(true);
    setPrediction(null);

    const apiPayload = {
      "Route Description (in km)": parseFloat(formData.routeLength) || 0,
      "Project Type_Substation": formData.projectType === 'substation',
      "Project Type_Underground cable": formData.projectType === 'underground',
      "Material/Labour Costs_Low": formData.materialCosts === 'low',
      "Material/Labour Costs_Moderate": formData.materialCosts === 'moderate',
      "Weather/Seasonal Data_Monsoon weather": formData.weather === 'monsoon',
      "Weather/Seasonal Data_Natural Disaster": formData.weather === 'natural-disaster',
      "Terrain/Env. Factors_Hill": formData.terrain === 'hill',
      "Terrain/Env. Factors_Rural": formData.terrain === 'rural',
      "Terrain/Env. Factors_Urban": formData.terrain === 'urban',
      "Regulatory/Permitting Timelines_Standard permitting": formData.regulatoryTimeline === 'standard',
      "Regulatory/Permitting Timelines_Urban/Industrial approval": formData.regulatoryTimeline === 'urban',
      "Vendor Performance_Structured": formData.vendorPerformance === 'structured',
      "Trained Manpower Influence_Highly skilled": formData.laborManpower === 'highly-skilled',
      "Trained Manpower Influence_Sufficient": formData.laborManpower === 'sufficient',
      "Delay Hindrances_ROW issues": true, 
      "Delay Hindrances_Weather isssue": formData.weather !== 'moderate' && formData.weather !== 'dry',
      "Cost Escalation Reasons_Labour cost inflation": formData.materialCosts === 'high',
      "Cost Escalation Reasons_Material cost hike": formData.materialCosts === 'high',
      "Demand-Supply Impact_cost surges": formData.materialCosts === 'high',
      "Demand-Supply Impact_material delays": formData.vendorPerformance !== 'structured',
    };

    try {
      const response = await fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiPayload),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const predictionData = await response.json();
      setPrediction(predictionData);

    } catch (error) {
      console.error("Failed to fetch prediction:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return "text-red-400";
    if (score >= 60) return "text-yellow-400";
    return "text-green-400";
  };

  const getRiskLevel = (score: number) => {
    if (score >= 80) return "High";
    if (score >= 60) return "Medium";
    return "Low";
  };

  return (
    <div className="relative min-h-screen overflow-hidden pt-[60px] ">
      {/* Aurora Background */}
      <Aurora
        colorStops={["#5227FF", "#FF9FFC", "#5227FF"]}
        blend={0.8}
        amplitude={2.5}
        speed={0.6}
      />
      
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 opacity-20 ">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5227FF]/10 via-transparent to-[#FF9FFC]/10"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-[#FF9FFC]/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-radial from-[#5227FF]/20 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-radial from-[#FF9FFC]/15 to-transparent rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 159, 252, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 159, 252, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>
      
      <div className="min-h-screen bg-gradient-to-b from-black/70 via-black/80 to-black/90 backdrop-blur-sm pt-[100px] relative z-10 starry-bg">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent">ML Prediction Engine</h1>
            
          </div>
          <p className="text-gray-300 mt-2">
            Advanced machine learning models to predict project outcomes
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div 
              className="backdrop-blur-md border border-white/20 rounded-xl p-6 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 159, 252, 0.08) 0%, rgba(82, 39, 255, 0.15) 50%, rgba(255, 159, 252, 0.08) 100%)',
                boxShadow: 'inset 0 1px 0 rgba(255, 159, 252, 0.3), inset 0 -1px 0 rgba(82, 39, 255, 0.3), inset 1px 0 0 rgba(255, 159, 252, 0.2), inset -1px 0 0 rgba(82, 39, 255, 0.2), 0 8px 32px rgba(255, 159, 252, 0.1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF9FFC]/10 via-[#5227FF]/5 to-[#FF9FFC]/10 opacity-60"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-6">
                  <Calculator className="h-5 w-5 text-[#FF9FFC]" />
                  <h3 className="text-lg font-semibold text-white">Project Parameters</h3>
                </div>
                <p className="text-gray-300 text-sm mb-6">Enter project details for AI-powered risk assessment</p>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="projectName" className="text-white">Project Name</Label>
                    <Input
                      id="projectName"
                      placeholder="e.g., Delhi-Mumbai Transmission Line"
                      value={formData.projectName}
                      onChange={(e) => handleInputChange("projectName", e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder-gray-400 backdrop-blur-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="projectType" className="text-white">Project Type</Label>
                      <Select onValueChange={(value) => handleInputChange("projectType", value)}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ohl">Overhead Lines</SelectItem>
                          <SelectItem value="substation">Substation</SelectItem>
                          <SelectItem value="underground">Underground Cable</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="routeLength" className="text-white">Route Length (km)</Label>
                      <Input
                        id="routeLength"
                        type="number"
                        placeholder="e.g., 250"
                        value={formData.routeLength}
                        onChange={(e) => handleInputChange("routeLength", e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder-gray-400 backdrop-blur-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="terrain" className="text-white">Terrain Type</Label>
                      <Select onValueChange={(value) => handleInputChange("terrain", value)}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
                          <SelectValue placeholder="Select terrain" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="urban">Urban</SelectItem>
                          <SelectItem value="rural">Rural</SelectItem>
                          <SelectItem value="hill">Hill/Mountain</SelectItem>
                          <SelectItem value="forest">Forest</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="weather" className="text-white">Weather Conditions</Label>
                      <Select onValueChange={(value) => handleInputChange("weather", value)}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
                          <SelectValue placeholder="Select conditions" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="monsoon">Monsoon Weather</SelectItem>
                          <SelectItem value="natural-disaster">Natural Disaster Prone</SelectItem>
                          <SelectItem value="dry">Dry Climate</SelectItem>
                          <SelectItem value="moderate">Moderate</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="materialCosts" className="text-white">Material/Labor Costs</Label>
                      <Select onValueChange={(value) => handleInputChange("materialCosts", value)}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="moderate">Moderate</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="regulatoryTimeline" className="text-white">Regulatory Timeline</Label>
                      <Select onValueChange={(value) => handleInputChange("regulatoryTimeline", value)}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="standard">Standard Permitting</SelectItem>
                          <SelectItem value="forest">Forest/Env Clearance</SelectItem>
                          <SelectItem value="urban">Urban/Industrial Approval</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="vendorPerformance" className="text-white">Vendor Performance</Label>
                      <Select onValueChange={(value) => handleInputChange("vendorPerformance", value)}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
                          <SelectValue placeholder="Select performance" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="structured">Structured</SelectItem>
                          <SelectItem value="semi-structured">Semi-structured</SelectItem>
                          <SelectItem value="unstructured">Unstructured</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="laborManpower" className="text-white">Labor Manpower</Label>
                      <Select onValueChange={(value) => handleInputChange("laborManpower", value)}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white backdrop-blur-sm">
                          <SelectValue placeholder="Select availability" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="highly-skilled">Highly Skilled</SelectItem>
                          <SelectItem value="efficient">Efficient</SelectItem>
                          <SelectItem value="sufficient">Sufficient</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button 
                    onClick={handlePredict} 
                    className="w-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white hover:opacity-90 backdrop-blur-sm border-none shadow-lg" 
                    size="lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Brain className="mr-2 h-4 w-4" />
                        Generate Prediction
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Results */}
            <div 
              className="backdrop-blur-md border border-white/20 rounded-xl p-6 relative overflow-hidden"
              style={{
                background: 'linear-gradient(225deg, rgba(82, 39, 255, 0.08) 0%, rgba(255, 159, 252, 0.15) 50%, rgba(82, 39, 255, 0.08) 100%)',
                boxShadow: 'inset 0 1px 0 rgba(255, 159, 252, 0.3), inset 0 -1px 0 rgba(82, 39, 255, 0.3), inset 1px 0 0 rgba(255, 159, 252, 0.2), inset -1px 0 0 rgba(82, 39, 255, 0.2), 0 8px 32px rgba(82, 39, 255, 0.1)'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#5227FF]/10 via-[#FF9FFC]/5 to-[#5227FF]/10 opacity-60"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-6">
                  <BarChart3 className="h-5 w-5 text-[#FF9FFC]" />
                  <h3 className="text-lg font-semibold text-white">AI Prediction Results</h3>
                </div>
                <p className="text-gray-300 text-sm mb-6">Machine learning analysis and risk assessment</p>
                
                {!prediction ? (
                  <div className="h-96 flex items-center justify-center text-center">
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-[#FF9FFC]/10 rounded-full flex items-center justify-center mx-auto border border-[#FF9FFC]/20">
                        <Brain className="h-8 w-8 text-[#FF9FFC]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">Ready for Analysis</h3>
                        <p className="text-gray-300">
                          Fill in the project parameters and click "Generate Prediction"
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Risk Score */}
                    <div 
                      className="text-center p-6 rounded-lg relative overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255, 159, 252, 0.1) 0%, rgba(82, 39, 255, 0.2) 50%, rgba(255, 159, 252, 0.1) 100%)',
                        boxShadow: 'inset 0 1px 0 rgba(255, 159, 252, 0.3), inset 0 -1px 0 rgba(82, 39, 255, 0.3)'
                      }}
                    >
                      <div className="text-3xl font-bold mb-2">
                        <span className={getRiskColor(prediction.riskScore)}>
                          {prediction.riskScore}/100
                        </span>
                      </div>
                      <div className="text-lg font-semibold text-white mb-1">
                        Overall Risk Score
                      </div>
                      <Badge 
                        className={`${
                          prediction.riskScore >= 80 ? 'bg-red-500/20 text-red-400 border-red-500/30' : 
                          prediction.riskScore >= 60 ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : 
                          'bg-green-500/20 text-green-400 border-green-500/30'
                        } backdrop-blur-sm`}
                      >
                        {getRiskLevel(prediction.riskScore)} Risk
                      </Badge>
                    </div>

                    {/* Predictions */}
                    <div className="grid grid-cols-2 gap-4">
                      <div 
                        className="p-4 border border-white/20 rounded-lg relative overflow-hidden backdrop-blur-sm"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255, 159, 252, 0.05) 0%, rgba(82, 39, 255, 0.1) 100%)'
                        }}
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          <Clock className="h-4 w-4 text-yellow-400" />
                          <span className="text-sm font-medium text-gray-300">Time Delay</span>
                        </div>
                        <div className="text-2xl font-bold text-white">
                          {prediction.timeDelay} months
                        </div>
                      </div>

                      <div 
                        className="p-4 border border-white/20 rounded-lg relative overflow-hidden backdrop-blur-sm"
                        style={{
                          background: 'linear-gradient(135deg, rgba(82, 39, 255, 0.05) 0%, rgba(255, 159, 252, 0.1) 100%)'
                        }}
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          <IndianRupee className="h-4 w-4 text-red-400" />
                          <span className="text-sm font-medium text-gray-300">Cost Overrun</span>
                        </div>
                        <div className="text-2xl font-bold text-white">
                          +{prediction.costOverrun}%
                        </div>
                      </div>
                    </div>

                    {/* Confidence */}
                    <div className="p-4 border border-white/20 rounded-lg backdrop-blur-sm bg-white/5">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-white">Model Confidence</span>
                        <span className="text-sm font-semibold text-green-400">{prediction.confidence}%</span>
                      </div>
                      <Progress value={prediction.confidence} className="h-2" />
                    </div>

                    {/* Key Risk Factors */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Key Risk Factors</h4>
                      <div className="space-y-3">
                        {prediction.keyFactors?.map((factor, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium text-white">{factor.name}</span>
                              <span className="text-sm text-gray-300">{factor.impact}% impact</span>
                            </div>
                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] transition-all duration-500"
                                style={{ width: `${factor.impact}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predictions;