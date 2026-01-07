import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  AlertTriangle, 
  Clock, 
  IndianRupee, 
  MapPin, 
  Search,
  Filter,
  Bell,
  TrendingUp,
  Eye,
  CheckCircle2
} from "lucide-react";

const Alerts = () => {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const alerts = [
    {
      id: 1,
      project: "North East–Agra HVDC BiPole",
      type: "Critical",
      category: "Cost Overrun",
      message: "Project showing 60-month delay with 24% cost escalation. ROW issues and logistics problems persist.",
      riskScore: 90,
      delayMonths: 60,
      costOverrun: 24,
      location: "Multiple States",
      timestamp: "2 hours ago",
      status: "Active",
      priority: "Critical"
    },
    {
      id: 2,
      project: "Assam Transmission Strength",
      type: "High",
      category: "Timeline Risk",
      message: "36-month delay detected due to forest clearance issues and weather conditions. Immediate action required.",
      riskScore: 85,
      delayMonths: 36,
      costOverrun: 60,
      location: "Assam",
      timestamp: "4 hours ago",
      status: "Active",
      priority: "High"
    },
    {
      id: 3,
      project: "Kerala I: Tirunelveli–Edamon OHL",
      type: "Medium",
      category: "Weather Impact",
      message: "Monsoon weather causing material delays. Current 12-month delay with 30% cost increase.",
      riskScore: 75,
      delayMonths: 12,
      costOverrun: 30,
      location: "Kerala",
      timestamp: "1 day ago",
      status: "Active",
      priority: "Medium"
    },
    {
      id: 4,
      project: "Tinsukia – Misa Transmission Line",
      type: "High",
      category: "Multiple Factors",
      message: "Forest clearance delays combined with manpower shortage. 24-month delay, 55% cost overrun.",
      riskScore: 82,
      delayMonths: 24,
      costOverrun: 55,
      location: "Assam",
      timestamp: "2 days ago",
      status: "Active",
      priority: "High"
    },
    {
      id: 5,
      project: "Gandhar-Navsari Transmission Line",
      type: "Critical",
      category: "Cost Escalation",
      message: "Significant cost escalation detected - 162% overrun due to material cost hikes and logistics issues.",
      riskScore: 88,
      delayMonths: 24,
      costOverrun: 162,
      location: "Gujarat",
      timestamp: "3 days ago",
      status: "Under Review",
      priority: "Critical"
    },
    {
      id: 6,
      project: "Rajasthan Solar Park Interconnection",
      type: "Low",
      category: "Completed",
      message: "Project completed successfully with minimal cost impact. Good performance by structured vendor.",
      riskScore: 35,
      delayMonths: 0,
      costOverrun: 15,
      location: "Rajasthan",
      timestamp: "5 days ago",
      status: "Resolved",
      priority: "Low"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "border-l-destructive bg-destructive/5";
      case "High":
        return "border-l-warning bg-warning/5";
      case "Medium":
        return "border-l-primary bg-primary/5";
      case "Low":
        return "border-l-success bg-success/5";
      default:
        return "border-l-muted";
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "Critical":
        return <Badge variant="destructive">Critical</Badge>;
      case "High":
        return <Badge className="bg-warning text-warning-foreground">High</Badge>;
      case "Medium":
        return <Badge className="bg-primary text-primary-foreground">Medium</Badge>;
      case "Low":
        return <Badge className="bg-success text-success-foreground">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Active":
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case "Under Review":
        return <Eye className="h-4 w-4 text-warning" />;
      case "Resolved":
        return <CheckCircle2 className="h-4 w-4 text-success" />;
      default:
        return <Bell className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesFilter = filter === "all" || alert.priority.toLowerCase() === filter;
    const matchesSearch = alert.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const alertCounts = {
    total: alerts.length,
    critical: alerts.filter(a => a.priority === "Critical").length,
    high: alerts.filter(a => a.priority === "High").length,
    active: alerts.filter(a => a.status === "Active").length
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Risk Alerts & Notifications</h1>
              <p className="text-white/90 mt-2">High-priority projects requiring immediate attention</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-white">
                <Bell className="h-5 w-5" />
                <span className="font-semibold">{alertCounts.active} Active Alerts</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-white to-red-50 border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Alerts</CardTitle>
              <Bell className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{alertCounts.total}</div>
              <p className="text-xs text-muted-foreground">All notifications</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-white to-red-50 border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Critical</CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{alertCounts.critical}</div>
              <p className="text-xs text-muted-foreground">Immediate action needed</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-white to-orange-50 border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">High Priority</CardTitle>
              <TrendingUp className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{alertCounts.high}</div>
              <p className="text-xs text-muted-foreground">Escalated risks</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-white to-blue-50 border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{alertCounts.active}</div>
              <p className="text-xs text-muted-foreground">Currently open</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-primary" />
              <span>Filter & Search</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by project name or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="critical">Critical Only</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="low">Low Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Alerts List */}
        <div className="space-y-4">
          {filteredAlerts.map((alert) => (
            <Card key={alert.id} className={`border-l-4 ${getPriorityColor(alert.priority)} transition-all hover:shadow-md`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {getStatusIcon(alert.status)}
                      <CardTitle className="text-lg font-semibold text-foreground">
                        {alert.project}
                      </CardTitle>
                      {getPriorityBadge(alert.priority)}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{alert.location}</span>
                      </span>
                      <span>•</span>
                      <span>{alert.category}</span>
                      <span>•</span>
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{alert.message}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">Risk Score:</span>
                    <span className={`text-sm font-semibold ${
                      alert.riskScore >= 85 ? 'text-destructive' : 
                      alert.riskScore >= 70 ? 'text-warning' : 'text-success'
                    }`}>
                      {alert.riskScore}/100
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">Delay:</span>
                    <span className={`text-sm font-semibold ${alert.delayMonths > 0 ? 'text-warning' : 'text-success'}`}>
                      {alert.delayMonths > 0 ? `${alert.delayMonths} months` : 'On time'}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <IndianRupee className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">Cost:</span>
                    <span className={`text-sm font-semibold ${alert.costOverrun > 20 ? 'text-destructive' : 'text-warning'}`}>
                      +{alert.costOverrun}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    Status: {alert.status}
                  </Badge>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button size="sm">
                      Take Action
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No alerts found</h3>
                <p className="text-muted-foreground">
                  {searchTerm ? "Try adjusting your search terms" : "All projects are performing well"}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Alerts;