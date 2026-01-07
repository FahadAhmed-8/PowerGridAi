import { useState } from "react";
import "./stars.css";
import { 
  BarChart3,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
} from "lucide-react";
import Aurora from "@/react-bits/auror";
import { Button } from "@/components/ui/button";

// This is a simplified Aurora component placeholder. 
// You should keep your original Aurora component.
// const Aurora = ({ colorStops, blend, amplitude, speed }) => {
//   return <div className="aurora-placeholder" style={{
//     background: `linear-gradient(to right, ${colorStops.join(', ')})`,
//     opacity: 0.2,
//     position: 'fixed',
//     top: 0,
//     left: 0,
//     width: '100%',
//     height: '100%',
//     zIndex: -1,
//   }}></div>;
// };


const Dashboard = () => {
  // --- Step 1: Add state to manage the active map ---
  // We default to 'projects' map.
  const [activeMap, setActiveMap] = useState('projects');

  // Sample data from your original component
  const projectSummary = {
    active: 12,
    completed: 16,
    highRisk: 8,
    onTrack: 20
  };

  const riskDrivers = [
    { name: "Weather/Seasonal", impact: 85, projects: 15 },
    { name: "ROW Issues", impact: 78, projects: 12 },
    { name: "Forest/Env Clearance", impact: 72, projects: 18 },
    { name: "Material Cost Hike", impact: 68, projects: 10 },
    { name: "Logistics Issues", impact: 55, projects: 8 }
  ];

  // --- Step 2: Define the maps and their source files ---
  // These paths assume you will place the HTML files in your project's `public` folder.
  const mapSources = {
  projects: '/projects_map.html',
  consumption: '/consumption_map.html',
  production: '/production_map.html',
  surplus: '/surplus_deficit_map.html'
};
  
  const mapTabs = [
    { id: 'projects', label: 'Projects View' },
    { id: 'production', label: 'Production' },
    { id: 'consumption', label: 'Consumption' },
    { id: 'surplus', label: 'Surplus/Deficit' }
  ];

  return (
    <div>
      <Aurora
        colorStops={["#5227FF", "#5227FF", "##5227FF"]}
        blend={1}
        amplitude={9.0}
        speed={0.9}
      />
      <div className="min-h-screen bg-black pt-[10px] starry-bg">
        {/* Simple Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent space">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                className="space border-white/20 text-white hover:bg-white/10 backdrop-blur-sm bg-white/10 shadow-inner"
              >
                Export Report
              </Button>
              <Button className="space bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white hover:opacity-90 backdrop-blur-sm border-none shadow-lg">
                New Project
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ">
          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 ">
            {/* Risk Drivers - Left Side */}
            <div className="lg:col-span-1">
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 h-full">
                <div className="flex items-center space-x-2 mb-6">
                  <BarChart3 className="h-5 w-5 text-[#FF9FFC]" />
                  <h3 className="text-lg font-semibold text-white space">Top Risk Drivers</h3>
                </div>
                <p className="text-gray-400 text-sm mb-6 inter">Primary factors causing project delays</p>
                
                <div className="space-y-4">
                  {riskDrivers.map((driver, index) => (
                    <div key={index} className="space-y-2 space">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-white">{driver.name}</span>
                        <span className="text-sm text-gray-400">{driver.projects} projects</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] transition-all duration-500"
                            style={{ width: `${driver.impact}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-white w-10">{driver.impact}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary Cards Grid - Right Side */}
            <div className="lg:col-span-1">
              <div className="grid grid-cols-2 gap-4 h-full">
                {/* Active Projects Card */}
                <div 
                  className="backdrop-blur-md border border-white/20 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(255, 159, 252, 0.15) 0%, rgba(82, 39, 255, 0.25) 50%, rgba(255, 159, 252, 0.10) 100%)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF9FFC]/20 via-[#5227FF]/15 to-[#FF9FFC]/10 opacity-80"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-gray-300 space">Active Projects</h4>
                      <Clock className="h-5 w-5 text-[#FF9FFC]" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white mb-2">{projectSummary.active}</div>
                      <p className="text-sm text-gray-300 inter">In progress</p>
                    </div>
                  </div>
                </div>

                {/* High Risk Card */}
                <div 
                  className="backdrop-blur-md border border-white/20 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(255, 159, 252, 0.10) 0%, rgba(82, 39, 255, 0.30) 50%, rgba(255, 159, 252, 0.15) 100%)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tl from-[#5227FF]/25 via-[#FF9FFC]/10 to-[#5227FF]/15 opacity-70"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-gray-300 space">High Risk</h4>
                      <AlertTriangle className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white mb-2">{projectSummary.highRisk}</div>
                      <p className="text-sm text-gray-300 inter">Need attention</p>
                    </div>
                  </div>
                </div>

                {/* On Track Card */}
                <div 
                  className="backdrop-blur-md border border-white/20 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden"
                  style={{ background: 'linear-gradient(225deg, rgba(82, 39, 255, 0.20) 0%, rgba(255, 159, 252, 0.25) 50%, rgba(82, 39, 255, 0.10) 100%)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#FF9FFC]/15 via-[#5227FF]/20 to-[#FF9FFC]/10 opacity-75"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-gray-300 space">On Track</h4>
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white mb-2">{projectSummary.onTrack}</div>
                      <p className="text-sm text-gray-300 inter">Meeting targets</p>
                    </div>
                  </div>
                </div>
                
                {/* Completed Card */}
                <div 
                  className="backdrop-blur-md border border-white/20 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden"
                  style={{ background: 'linear-gradient(315deg, rgba(255, 159, 252, 0.25) 0%, rgba(82, 39, 255, 0.20) 50%, rgba(255, 159, 252, 0.15) 100%)' }}
                >
                   <div className="absolute inset-0 bg-gradient-to-bl from-[#5227FF]/20 via-[#FF9FFC]/15 to-[#5227FF]/10 opacity-65"></div>
                   <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium text-gray-300 space">Completed</h4>
                      <TrendingUp className="h-5 w-5 text-[#5227FF]" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white mb-2">{projectSummary.completed}</div>
                      <p className="text-sm text-gray-300 inter">Delivered</p>
                    </div>
                   </div>
                </div>

              </div>
            </div>
          </div>

          {/* --- Step 3: Replace the static map with the interactive one --- */}
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 ">
            <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
              <div className="flex items-center space-x-2 mb-4 sm:mb-0">
                <MapPin className="h-5 w-5 text-[#FF9FFC]" />
                <h3 className="text-lg font-semibold text-white space">Project Distribution Map</h3>
              </div>
              {/* Tab navigation for switching maps */}
              <div className="flex items-center space-x-2 border border-white/20 rounded-lg p-1 bg-black/20">
                {mapTabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveMap(tab.id)}
                    className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-300 ${
                      activeMap === tab.id
                        ? 'bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white'
                        : 'text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Iframe to display the selected map */}
            <div className="relative w-full h-[600px] bg-black/20 rounded-lg overflow-hidden">
               <iframe
                title="Interactive Map"
                src={mapSources[activeMap]}
                className="w-full h-full border-0"
                
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
