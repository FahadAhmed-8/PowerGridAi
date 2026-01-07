// import { useState } from "react";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Label } from "@/components/ui/label";
// import { Slider } from "@/components/ui/slider";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Badge } from "@/components/ui/badge";
// import { 
//   Settings2, 
//   TrendingUp, 
//   TrendingDown, 
//   Clock, 
//   IndianRupee, 
//   RotateCcw,
//   PlayCircle,
//   BarChart3
// } from "lucide-react";

// const Simulator = () => {
//   const [selectedProject, setSelectedProject] = useState("");
//   const [scenarios, setScenarios] = useState({
//     materialCosts: [100],
//     laborCosts: [100], 
//     weatherConditions: [50],
//     regulatoryDelay: [30],
//     vendorPerformance: [70]
//   });

//   const [baseline, setBaseline] = useState({
//     timeDelay: 24,
//     costOverrun: 25,
//     riskScore: 75
//   });

//   const [simulation, setSimulation] = useState(null);

//   const projects = [
//     { id: "kerala-1", name: "Kerala I: Tirunelveli–Edamon OHL", type: "OHL" },
//     { id: "ne-agra", name: "North East–Agra HVDC BiPole", type: "OHL" },
//     { id: "amritsar", name: "Amritsar Transmission S/S", type: "Substation" },
//     { id: "rajasthan", name: "Rajasthan Solar Park Interconnection", type: "OHL" }
//   ];

//   const handleScenarioChange = (key: string, value: number[]) => {
//     setScenarios(prev => ({ ...prev, [key]: value }));
//   };

//   const resetScenarios = () => {
//     setScenarios({
//       materialCosts: [100],
//       laborCosts: [100],
//       weatherConditions: [50],
//       regulatoryDelay: [30],
//       vendorPerformance: [70]
//     });
//     setSimulation(null);
//   };

//   const runSimulation = () => {
//     // Calculate impact based on scenario changes
//     const materialImpact = (scenarios.materialCosts[0] - 100) * 0.3;
//     const laborImpact = (scenarios.laborCosts[0] - 100) * 0.2;
//     const weatherImpact = (scenarios.weatherConditions[0] - 50) * 0.4;
//     const regulatoryImpact = (scenarios.regulatoryDelay[0] - 30) * 0.5;
//     const vendorImpact = (70 - scenarios.vendorPerformance[0]) * 0.3;

//     const totalTimeImpact = materialImpact + laborImpact + weatherImpact + regulatoryImpact + vendorImpact;
//     const totalCostImpact = materialImpact * 0.8 + laborImpact * 1.2 + weatherImpact * 0.6;

//     const newTimeDelay = Math.max(0, baseline.timeDelay + Math.round(totalTimeImpact));
//     const newCostOverrun = Math.max(0, baseline.costOverrun + Math.round(totalCostImpact));
//     const newRiskScore = Math.min(100, Math.max(0, baseline.riskScore + Math.round(totalTimeImpact * 1.5)));

//     setSimulation({
//       timeDelay: newTimeDelay,
//       costOverrun: newCostOverrun,
//       riskScore: newRiskScore,
//       changes: {
//         timeChange: newTimeDelay - baseline.timeDelay,
//         costChange: newCostOverrun - baseline.costOverrun,
//         riskChange: newRiskScore - baseline.riskScore
//       }
//     });
//   };

//   const getChangeIcon = (change: number) => {
//     if (change > 0) return <TrendingUp className="h-4 w-4 text-destructive" />;
//     if (change < 0) return <TrendingDown className="h-4 w-4 text-success" />;
//     return null;
//   };

//   const getChangeColor = (change: number) => {
//     if (change > 0) return "text-destructive";
//     if (change < 0) return "text-success";
//     return "text-muted-foreground";
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-primary to-primary-light">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="text-center">
//             <h1 className="text-3xl font-bold text-white">What-If Simulator</h1>
//             <p className="text-white/90 mt-2">
//               Test different scenarios and see their impact on project outcomes
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Project Selection & Controls */}
//           <Card className="lg:col-span-2">
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <Settings2 className="h-5 w-5 text-primary" />
//                 <span>Scenario Controls</span>
//               </CardTitle>
//               <CardDescription>
//                 Adjust variables to see how they impact project outcomes
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-6">
//               {/* Project Selection */}
//               <div className="space-y-2">
//                 <Label htmlFor="project">Select Project</Label>
//                 <Select onValueChange={setSelectedProject}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Choose a project to simulate" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {projects.map((project) => (
//                       <SelectItem key={project.id} value={project.id}>
//                         {project.name} ({project.type})
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               {selectedProject && (
//                 <>
//                   {/* Scenario Sliders */}
//                   <div className="space-y-6">
//                     <div className="space-y-3">
//                       <div className="flex justify-between items-center">
//                         <Label>Material Costs</Label>
//                         <Badge variant="outline">{scenarios.materialCosts[0]}%</Badge>
//                       </div>
//                       <Slider
//                         value={scenarios.materialCosts}
//                         onValueChange={(value) => handleScenarioChange("materialCosts", value)}
//                         max={200}
//                         min={50}
//                         step={5}
//                         className="w-full"
//                       />
//                       <div className="flex justify-between text-xs text-muted-foreground">
//                         <span>50% (Very Low)</span>
//                         <span>200% (Very High)</span>
//                       </div>
//                     </div>

//                     <div className="space-y-3">
//                       <div className="flex justify-between items-center">
//                         <Label>Labor Costs</Label>
//                         <Badge variant="outline">{scenarios.laborCosts[0]}%</Badge>
//                       </div>
//                       <Slider
//                         value={scenarios.laborCosts}
//                         onValueChange={(value) => handleScenarioChange("laborCosts", value)}
//                         max={200}
//                         min={50}
//                         step={5}
//                         className="w-full"
//                       />
//                       <div className="flex justify-between text-xs text-muted-foreground">
//                         <span>50% (Low Cost)</span>
//                         <span>200% (High Cost)</span>
//                       </div>
//                     </div>

//                     <div className="space-y-3">
//                       <div className="flex justify-between items-center">
//                         <Label>Weather Risk Level</Label>
//                         <Badge variant="outline">{scenarios.weatherConditions[0]}%</Badge>
//                       </div>
//                       <Slider
//                         value={scenarios.weatherConditions}
//                         onValueChange={(value) => handleScenarioChange("weatherConditions", value)}
//                         max={100}
//                         min={0}
//                         step={10}
//                         className="w-full"
//                       />
//                       <div className="flex justify-between text-xs text-muted-foreground">
//                         <span>0% (Favorable)</span>
//                         <span>100% (Severe)</span>
//                       </div>
//                     </div>

//                     <div className="space-y-3">
//                       <div className="flex justify-between items-center">
//                         <Label>Regulatory Delays (days)</Label>
//                         <Badge variant="outline">{scenarios.regulatoryDelay[0]} days</Badge>
//                       </div>
//                       <Slider
//                         value={scenarios.regulatoryDelay}
//                         onValueChange={(value) => handleScenarioChange("regulatoryDelay", value)}
//                         max={180}
//                         min={0}
//                         step={15}
//                         className="w-full"
//                       />
//                       <div className="flex justify-between text-xs text-muted-foreground">
//                         <span>0 days (Fast Track)</span>
//                         <span>180 days (Complex)</span>
//                       </div>
//                     </div>

//                     <div className="space-y-3">
//                       <div className="flex justify-between items-center">
//                         <Label>Vendor Performance</Label>
//                         <Badge variant="outline">{scenarios.vendorPerformance[0]}%</Badge>
//                       </div>
//                       <Slider
//                         value={scenarios.vendorPerformance}
//                         onValueChange={(value) => handleScenarioChange("vendorPerformance", value)}
//                         max={100}
//                         min={20}
//                         step={5}
//                         className="w-full"
//                       />
//                       <div className="flex justify-between text-xs text-muted-foreground">
//                         <span>20% (Poor)</span>
//                         <span>100% (Excellent)</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Control Buttons */}
//                   <div className="flex gap-4 pt-4 border-t border-border">
//                     <Button onClick={runSimulation} className="flex-1">
//                       <PlayCircle className="mr-2 h-4 w-4" />
//                       Run Simulation
//                     </Button>
//                     <Button onClick={resetScenarios} variant="outline">
//                       <RotateCcw className="mr-2 h-4 w-4" />
//                       Reset
//                     </Button>
//                   </div>
//                 </>
//               )}
//             </CardContent>
//           </Card>

//           {/* Results */}
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <BarChart3 className="h-5 w-5 text-primary" />
//                 <span>Simulation Results</span>
//               </CardTitle>
//               <CardDescription>
//                 Impact of scenario changes
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               {!selectedProject ? (
//                 <div className="h-64 flex items-center justify-center text-center">
//                   <div className="space-y-4">
//                     <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
//                       <Settings2 className="h-8 w-8 text-primary" />
//                     </div>
//                     <div>
//                       <h3 className="text-lg font-semibold text-foreground">Select a Project</h3>
//                       <p className="text-muted-foreground text-sm">
//                         Choose a project to start the simulation
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               ) : !simulation ? (
//                 <div className="space-y-4">
//                   <div className="text-center p-4 bg-muted/20 rounded-lg">
//                     <h3 className="font-semibold text-foreground mb-2">Baseline Metrics</h3>
//                     <div className="grid grid-cols-1 gap-3 text-sm">
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Time Delay:</span>
//                         <span className="font-medium">{baseline.timeDelay} months</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Cost Overrun:</span>
//                         <span className="font-medium">+{baseline.costOverrun}%</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Risk Score:</span>
//                         <span className="font-medium">{baseline.riskScore}/100</span>
//                       </div>
//                     </div>
//                   </div>
                  
//                   <div className="text-center text-muted-foreground text-sm">
//                     Adjust the scenarios above and click "Run Simulation"
//                   </div>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   <div className="text-center">
//                     <h3 className="font-semibold text-foreground mb-4">Updated Predictions</h3>
//                   </div>

//                   <div className="space-y-3">
//                     <div className="p-3 border border-border rounded-lg">
//                       <div className="flex items-center justify-between mb-1">
//                         <div className="flex items-center space-x-2">
//                           <Clock className="h-4 w-4 text-warning" />
//                           <span className="text-sm font-medium">Time Delay</span>
//                         </div>
//                         {getChangeIcon(simulation.changes.timeChange)}
//                       </div>
//                       <div className="flex justify-between items-center">
//                         <span className="text-lg font-bold">{simulation.timeDelay} months</span>
//                         <span className={`text-sm font-medium ${getChangeColor(simulation.changes.timeChange)}`}>
//                           {simulation.changes.timeChange > 0 ? '+' : ''}{simulation.changes.timeChange}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="p-3 border border-border rounded-lg">
//                       <div className="flex items-center justify-between mb-1">
//                         <div className="flex items-center space-x-2">
//                           <IndianRupee className="h-4 w-4 text-destructive" />
//                           <span className="text-sm font-medium">Cost Overrun</span>
//                         </div>
//                         {getChangeIcon(simulation.changes.costChange)}
//                       </div>
//                       <div className="flex justify-between items-center">
//                         <span className="text-lg font-bold">+{simulation.costOverrun}%</span>
//                         <span className={`text-sm font-medium ${getChangeColor(simulation.changes.costChange)}`}>
//                           {simulation.changes.costChange > 0 ? '+' : ''}{simulation.changes.costChange}%
//                         </span>
//                       </div>
//                     </div>

//                     <div className="p-3 border border-border rounded-lg">
//                       <div className="flex items-center justify-between mb-1">
//                         <div className="flex items-center space-x-2">
//                           <BarChart3 className="h-4 w-4 text-primary" />
//                           <span className="text-sm font-medium">Risk Score</span>
//                         </div>
//                         {getChangeIcon(simulation.changes.riskChange)}
//                       </div>
//                       <div className="flex justify-between items-center">
//                         <span className="text-lg font-bold">{simulation.riskScore}/100</span>
//                         <span className={`text-sm font-medium ${getChangeColor(simulation.changes.riskChange)}`}>
//                           {simulation.changes.riskChange > 0 ? '+' : ''}{simulation.changes.riskChange}
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="pt-3 border-t border-border text-xs text-muted-foreground text-center">
//                     Changes compared to baseline scenario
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

// export default Simulator;

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Settings2, 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  IndianRupee, 
  RotateCcw,
  PlayCircle,
  BarChart3,
  Zap,
  Activity,
  AlertTriangle,
  Target
} from "lucide-react";

// Aurora and parseHexColor components remain unchanged...

const Simulator = () => {
  // Default selected project added
  const [selectedProject, setSelectedProject] = useState("kerala-1");
  const [scenarios, setScenarios] = useState({
    materialCosts: [100],
    laborCosts: [100], 
    weatherConditions: [50],
    regulatoryDelay: [30],
    vendorPerformance: [70]
  });

  const [baseline, setBaseline] = useState({
    timeDelay: 24,
    costOverrun: 25,
    riskScore: 75
  });

  const [simulation, setSimulation] = useState(null);

  const projects = [
    { id: "kerala-1", name: "Kerala I: Tirunelveli–Edamon OHL", type: "OHL", region: "South" },
    { id: "ne-agra", name: "North East–Agra HVDC BiPole", type: "OHL", region: "North" },
    { id: "amritsar", name: "Amritsar Transmission S/S", type: "Substation", region: "North" },
    { id: "rajasthan", name: "Rajasthan Solar Park Interconnection", type: "OHL", region: "West" }
  ];

  const handleScenarioChange = (key: string, value: number[]) => {
    setScenarios(prev => ({ ...prev, [key]: value }));
  };

  const resetScenarios = () => {
    setScenarios({
      materialCosts: [100],
      laborCosts: [100],
      weatherConditions: [50],
      regulatoryDelay: [30],
      vendorPerformance: [70]
    });
    setSimulation(null);
  };

  const runSimulation = () => {
    const materialImpact = (scenarios.materialCosts[0] - 100) * 0.3;
    const laborImpact = (scenarios.laborCosts[0] - 100) * 0.2;
    const weatherImpact = (scenarios.weatherConditions[0] - 50) * 0.4;
    const regulatoryImpact = (scenarios.regulatoryDelay[0] - 30) * 0.5;
    const vendorImpact = (70 - scenarios.vendorPerformance[0]) * 0.3;

    const totalTimeImpact = materialImpact + laborImpact + weatherImpact + regulatoryImpact + vendorImpact;
    const totalCostImpact = materialImpact * 0.8 + laborImpact * 1.2 + weatherImpact * 0.6;

    const newTimeDelay = Math.max(0, baseline.timeDelay + Math.round(totalTimeImpact));
    const newCostOverrun = Math.max(0, baseline.costOverrun + Math.round(totalCostImpact));
    const newRiskScore = Math.min(100, Math.max(0, baseline.riskScore + Math.round(totalTimeImpact * 1.5)));

    setSimulation({
      timeDelay: newTimeDelay,
      costOverrun: newCostOverrun,
      riskScore: newRiskScore,
      changes: {
        timeChange: newTimeDelay - baseline.timeDelay,
        costChange: newCostOverrun - baseline.costOverrun,
        riskChange: newRiskScore - baseline.riskScore
      }
    });
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-red-400" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-green-400" />;
    return null;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-red-400";
    if (change < 0) return "text-green-400";
    return "text-gray-400";
  };

  // Gradient from #FF9FFC to #5227FF applied to slider backgrounds
  const getSliderBackground = (value: number, min: number, max: number) => {
    const percentage = ((value - min) / (max - min)) * 100;
    return {
      background: `linear-gradient(to right, 
        #FF9FFC 0%, 
        #5227FF ${percentage}%, 
        rgba(255, 255, 255, 0.1) ${percentage}%, 
        rgba(255, 255, 255, 0.1) 100%)`
    };
  };

  return (
    <div>
      {/* <Aurora
        colorStops={["#5227FF", "#5227FF", "#5227FF"]}
        blend={1}
        amplitude={9.0}
        speed={0.9}
      /> */}
      <div className="min-h-screen bg-black pt-[100px]">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent mb-4">
              What-If Simulator
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Test different scenarios and see their impact on project outcomes with advanced ML predictions
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Project Selection & Controls */}
            <div className="xl:col-span-2 space-y-6">
              {/* Project Selection Card */}
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Target className="h-5 w-5 text-[#FF9FFC]" />
                  <h3 className="text-lg font-semibold text-white">Project Selection</h3>
                </div>
                <Select onValueChange={setSelectedProject} value={selectedProject}>
                  <SelectTrigger className="bg-white/5 border-white/20 text-white">
                    <SelectValue placeholder="Choose a project to simulate" />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((project) => (
                      <SelectItem key={project.id} value={project.id}>
                        <div className="flex items-center justify-between w-full">
                          <span>{project.name}</span>
                          <div className="flex space-x-2 ml-4">
                            <Badge variant="outline" className="text-xs">{project.type}</Badge>
                            <Badge variant="secondary" className="text-xs">{project.region}</Badge>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Scenario Controls */}
              {selectedProject && (
                <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6">
                  <div className="flex items-center space-x-2 mb-6">
                    <Settings2 className="h-5 w-5 text-[#FF9FFC]" />
                    <h3 className="text-lg font-semibold text-white">Scenario Controls</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-6">Adjust variables to see their impact on project outcomes</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Material Costs */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label className="text-white font-medium">Material Costs</Label>
                        <Badge 
                          style={getSliderBackground(scenarios.materialCosts[0], 50, 200)}
                          className="text-white border-white/20"
                        >
                          {scenarios.materialCosts[0]}%
                        </Badge>
                      </div>
                      <div className="relative">
                        <Slider
                          value={scenarios.materialCosts}
                          onValueChange={(value) => handleScenarioChange("materialCosts", value)}
                          max={200}
                          min={50}
                          step={5}
                          className="w-full"
                          style={getSliderBackground(scenarios.materialCosts[0], 50, 200)}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>50% (Very Low)</span>
                        <span>200% (Very High)</span>
                      </div>
                    </div>

                    {/* Labor Costs */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label className="text-white font-medium">Labor Costs</Label>
                        <Badge 
                          style={getSliderBackground(scenarios.laborCosts[0], 50, 200)}
                          className="text-white border-white/20"
                        >
                          {scenarios.laborCosts[0]}%
                        </Badge>
                      </div>
                      <Slider
                        value={scenarios.laborCosts}
                        onValueChange={(value) => handleScenarioChange("laborCosts", value)}
                        max={200}
                        min={50}
                        step={5}
                        className="w-full"
                        style={getSliderBackground(scenarios.laborCosts[0], 50, 200)}
                      />
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>50% (Low Cost)</span>
                        <span>200% (High Cost)</span>
                      </div>
                    </div>

                    {/* Weather Risk */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label className="text-white font-medium">Weather Risk Level</Label>
                        <Badge 
                          style={getSliderBackground(scenarios.weatherConditions[0], 0, 100)}
                          className="text-white border-white/20"
                        >
                          {scenarios.weatherConditions[0]}%
                        </Badge>
                      </div>
                      <Slider
                        value={scenarios.weatherConditions}
                        onValueChange={(value) => handleScenarioChange("weatherConditions", value)}
                        max={100}
                        min={0}
                        step={10}
                        className="w-full"
                        style={getSliderBackground(scenarios.weatherConditions[0], 0, 100)}
                      />
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>0% (Favorable)</span>
                        <span>100% (Severe)</span>
                      </div>
                    </div>

                    {/* Regulatory Delays */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label className="text-white font-medium">Regulatory Delays</Label>
                        <Badge 
                          style={getSliderBackground(scenarios.regulatoryDelay[0], 0, 180)}
                          className="text-white border-white/20"
                        >
                          {scenarios.regulatoryDelay[0]} days
                        </Badge>
                      </div>
                      <Slider
                        value={scenarios.regulatoryDelay}
                        onValueChange={(value) => handleScenarioChange("regulatoryDelay", value)}
                        max={180}
                        min={0}
                        step={15}
                        className="w-full"
                        style={getSliderBackground(scenarios.regulatoryDelay[0], 0, 180)}
                      />
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>0 days (Fast Track)</span>
                        <span>180 days (Complex)</span>
                      </div>
                    </div>

                    {/* Vendor Performance */}
                    <div className="space-y-3 md:col-span-2">
                      <div className="flex justify-between items-center">
                        <Label className="text-white font-medium">Vendor Performance</Label>
                        <Badge 
                          style={getSliderBackground(scenarios.vendorPerformance[0], 20, 100)}
                          className="text-white border-white/20"
                        >
                          {scenarios.vendorPerformance[0]}%
                        </Badge>
                      </div>
                      <Slider
                        value={scenarios.vendorPerformance}
                        onValueChange={(value) => handleScenarioChange("vendorPerformance", value)}
                        max={100}
                        min={20}
                        step={5}
                        className="w-full"
                        style={getSliderBackground(scenarios.vendorPerformance[0], 20, 100)}
                      />
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>20% (Poor)</span>
                        <span>100% (Excellent)</span>
                      </div>
                    </div>
                  </div>

                  {/* Control Buttons */}
                  <div className="flex gap-4 pt-6 border-t border-white/10 mt-6">
                    <Button 
                      onClick={runSimulation} 
                      className="flex-1 bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white hover:opacity-90 backdrop-blur-sm border-none shadow-lg"
                    >
                      <PlayCircle className="mr-2 h-4 w-4" />
                      Run Simulation
                    </Button>
                    <Button 
                      onClick={resetScenarios} 
                      variant="outline" 
                      className="border-white/20 text-white hover:bg-white/10 backdrop-blur-sm bg-white/5"
                    >
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Reset
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Results Panel */}
            <div className="xl:col-span-1">
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 h-full">
                <div className="flex items-center space-x-2 mb-6">
                  <BarChart3 className="h-5 w-5 text-[#FF9FFC]" />
                  <h3 className="text-lg font-semibold text-white">Simulation Results</h3>
                </div>

                {!selectedProject ? (
                  <div className="h-64 flex items-center justify-center text-center">
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-[#FF9FFC]/20 to-[#5227FF]/20 rounded-full flex items-center justify-center mx-auto border border-white/10">
                        <Settings2 className="h-8 w-8 text-[#FF9FFC]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">Select a Project</h3>
                        <p className="text-gray-400 text-sm">
                          Choose a project to start the simulation
                        </p>
                      </div>
                    </div>
                  </div>
                ) : !simulation ? (
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                      <h3 className="font-semibold text-white mb-4">Baseline Metrics</h3>
                      <div className="grid grid-cols-1 gap-3 text-sm">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4 text-[#FF9FFC]" />
                            <span className="text-gray-300">Time Delay:</span>
                          </div>
                          <span className="font-medium text-white">{baseline.timeDelay} months</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <IndianRupee className="h-4 w-4 text-[#5227FF]" />
                            <span className="text-gray-300">Cost Overrun:</span>
                          </div>
                          <span className="font-medium text-white">+{baseline.costOverrun}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <AlertTriangle className="h-4 w-4 text-yellow-400" />
                            <span className="text-gray-300">Risk Score:</span>
                          </div>
                          <span className="font-medium text-white">{baseline.riskScore}/100</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center text-gray-400 text-sm p-4 bg-white/5 rounded-lg border border-white/10">
                      <Activity className="h-6 w-6 text-[#FF9FFC] mx-auto mb-2" />
                      Adjust the scenarios and click "Run Simulation"
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-center mb-6">
                      <h3 className="font-semibold text-white mb-2">Updated Predictions</h3>
                      <div className="w-12 h-12 bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] rounded-full flex items-center justify-center mx-auto">
                        <Zap className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div 
                        className="p-4 border border-white/20 rounded-lg relative overflow-hidden"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255, 159, 252, 0.15) 0%, rgba(82, 39, 255, 0.25) 50%, rgba(255, 159, 252, 0.10) 100%)',
                          boxShadow: 'inset 0 1px 0 rgba(255, 159, 252, 0.3), 0 4px 16px rgba(255, 159, 252, 0.1)'
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4 text-[#FF9FFC]" />
                            <span className="text-sm font-medium text-white">Time Delay</span>
                          </div>
                          {getChangeIcon(simulation.changes.timeChange)}
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold text-white">{simulation.timeDelay} months</span>
                          <span className={`text-sm font-medium ${getChangeColor(simulation.changes.timeChange)}`}>
                            {simulation.changes.timeChange > 0 ? '+' : ''}{simulation.changes.timeChange}
                          </span>
                        </div>
                      </div>

                      <div 
                        className="p-4 border border-white/20 rounded-lg relative overflow-hidden"
                        style={{
                          background: 'linear-gradient(225deg, rgba(82, 39, 255, 0.20) 0%, rgba(255, 159, 252, 0.25) 50%, rgba(82, 39, 255, 0.10) 100%)',
                          boxShadow: 'inset 0 1px 0 rgba(82, 39, 255, 0.3), 0 4px 16px rgba(82, 39, 255, 0.1)'
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <IndianRupee className="h-4 w-4 text-[#5227FF]" />
                            <span className="text-sm font-medium text-white">Cost Overrun</span>
                          </div>
                          {getChangeIcon(simulation.changes.costChange)}
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold text-white">+{simulation.costOverrun}%</span>
                          <span className={`text-sm font-medium ${getChangeColor(simulation.changes.costChange)}`}>
                            {simulation.changes.costChange > 0 ? '+' : ''}{simulation.changes.costChange}%
                          </span>
                        </div>
                      </div>

                      <div 
                        className="p-4 border border-white/20 rounded-lg relative overflow-hidden"
                        style={{
                          background: 'linear-gradient(315deg, rgba(255, 159, 252, 0.25) 0%, rgba(82, 39, 255, 0.20) 50%, rgba(255, 159, 252, 0.15) 100%)',
                          boxShadow: 'inset 0 1px 0 rgba(255, 159, 252, 0.3), 0 4px 16px rgba(255, 159, 252, 0.1)'
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <AlertTriangle className="h-4 w-4 text-yellow-400" />
                            <span className="text-sm font-medium text-white">Risk Score</span>
                          </div>
                          {getChangeIcon(simulation.changes.riskChange)}
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xl font-bold text-white">{simulation.riskScore}/100</span>
                          <span className={`text-sm font-medium ${getChangeColor(simulation.changes.riskChange)}`}>
                            {simulation.changes.riskChange > 0 ? '+' : ''}{simulation.changes.riskChange}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 text-xs text-gray-400 text-center">
                      Changes compared to baseline scenario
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

export default Simulator;
