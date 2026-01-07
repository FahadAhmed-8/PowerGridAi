import { useState } from "react";
// Note: Assuming these shadcn/ui components are available in your project
// If not, you might need to install them: `npx shadcn-ui@latest add card button badge select`
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Map,
  Filter,
  MapPin,
  Zap,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

const Maps = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  // State to manage the active map file
  const [activeMap, setActiveMap] = useState("projects_map.html");

  const projectTypes = [
    { value: "all", label: "All Projects", count: 28 },
    { value: "ohl", label: "Overhead Lines", count: 20 },
    { value: "substation", label: "Substations", count: 6 },
    { value: "underground", label: "Underground Cables", count: 2 }
  ];

  const regions = [
    { name: "Northern Region", projects: 8, risk: "Medium" },
    { name: "Western Region", projects: 6, risk: "Low" },
    { name: "Southern Region", projects: 7, risk: "High" },
    { name: "Eastern Region", projects: 4, risk: "Medium" },
    { name: "North Eastern Region", projects: 3, risk: "High" }
  ];

  const mapProjects = [
    {
      id: 1,
      name: "Kerala I: Tirunelveli–Edamon OHL",
      type: "OHL",
      state: "Kerala",
      coordinates: { lat: 8.5241, lng: 76.9366 },
      status: "At Risk",
      riskScore: 75
    },
    {
      id: 2,
      name: "North East–Agra HVDC BiPole",
      type: "OHL",
      state: "Multiple States",
      coordinates: { lat: 27.1767, lng: 78.0081 },
      status: "Critical",
      riskScore: 90
    },
    {
      id: 3,
      name: "Amritsar Transmission S/S",
      type: "Substation",
      state: "Punjab",
      coordinates: { lat: 31.6340, lng: 74.8723 },
      status: "On Track",
      riskScore: 25
    },
    {
      id: 4,
      name: "Rajasthan Solar Park Interconnection",
      type: "OHL",
      state: "Rajasthan",
      coordinates: { lat: 27.0238, lng: 74.2179 },
      status: "Completed",
      riskScore: 35
    }
  ];
  
  const mapOptions = [
      { id: 'projects', file: 'projects_map.html', title: 'Projects' },
      { id: 'consumption', file: 'consumption_map.html', title: 'Consumption' },
      { id: 'production', file: 'production_map.html', title: 'Production' },
      { id: 'surplus_deficit', file: 'surplus_deficit_map.html', title: 'Surplus/Deficit' }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "Critical":
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case "At Risk":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "On Track":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "Completed":
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Critical":
        return <Badge variant="destructive">Critical</Badge>;
      case "At Risk":
        return <Badge className="bg-yellow-100 text-yellow-800">At Risk</Badge>;
      case "On Track":
        return <Badge className="bg-green-100 text-green-800">On Track</Badge>;
      case "Completed":
        return <Badge variant="secondary">Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getRiskColor = (region) => {
    switch (region) {
      case "High":
        return "text-red-500";
      case "Medium":
        return "text-yellow-500";
      case "Low":
        return "text-green-500";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Interactive Project Maps</h1>
              <p className="text-white/90 mt-2">Geographic visualization of POWERGRID infrastructure projects</p>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label} ({type.count})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex justify-between items-center">
                 <CardTitle className="flex items-center space-x-2">
                    <Map className="h-5 w-5 text-blue-600" />
                    <span>India Infrastructure Map</span>
                 </CardTitle>
              </div>
              <CardDescription>
                Interactive map showing project locations and energy data. Select a tab to change the view.
              </CardDescription>
               <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-6">
                  {mapOptions.map((map) => (
                    <button
                      key={map.id}
                      onClick={() => setActiveMap(map.file)}
                      className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm ${
                        activeMap === map.file
                          ? 'border-blue-600 text-blue-700'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {map.title}
                    </button>
                  ))}
                </nav>
              </div>
            </CardHeader>
            <CardContent>
               {/* Iframe to display the selected HTML map */}
               {/* IMPORTANT: Make sure your .html map files are in the 'public' directory of your project. */}
               <div className="aspect-video w-full h-full rounded-lg border border-gray-200 overflow-hidden">
                 <iframe
                    src={`/${activeMap}`}
                    title="Interactive Map"
                    className="w-full h-full"
                    style={{minHeight: '480px'}}
                    frameBorder="0"
                  />
               </div>
            </CardContent>
          </Card>

          {/* Regional Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-blue-600" />
                <span>Regional Overview</span>
              </CardTitle>
              <CardDescription>
                Project distribution across India
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regions.map((region, index) => (
                  <div key={index} className="p-3 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium text-gray-800">{region.name}</h4>
                      <span className={`text-sm font-semibold ${getRiskColor(region.risk)}`}>
                        {region.risk} Risk
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{region.projects} projects</span>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project List */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>Project Locations</span>
            </CardTitle>
            <CardDescription>
              Detailed view of projects with geographic and risk information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mapProjects.map((project) => (
                <div key={project.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">{project.name}</h4>
                      <p className="text-sm text-gray-500 flex items-center mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {project.state} • {project.type}
                      </p>
                    </div>
                    {getStatusBadge(project.status)}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(project.status)}
                      <span className="text-sm text-gray-500">Risk Score:</span>
                      <span className={`text-sm font-semibold ${project.riskScore >= 80 ? 'text-red-600' : project.riskScore >= 60 ? 'text-yellow-600' : 'text-green-600'}`}>
                        {project.riskScore}/100
                      </span>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setActiveMap('projects_map.html')}>
                      View on Map
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Maps;

