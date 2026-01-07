import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  BarChart3, 
  Map, 
  Settings2, 
  AlertTriangle, 
  Zap,
  TrendingUp,
  Shield,
  Clock,
  IndianRupee,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import heroImage from "@/assets/hero-powergrid.jpg";
import Prism from "../react-bits/prism";
import GradientBlinds from "@/react-bits/gradient";
import grid from "../assets/grid.png";
import "./stars.css";
import "./text.css";
const Index = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Predictions",
      description: "Advanced machine learning models predict project delays and cost overruns with high accuracy",
      color: "text-primary"
    },
    {
      icon: BarChart3,
      title: "Real-time Dashboard",
      description: "Comprehensive project overview with risk scores and performance metrics",
      color: "text-success"
    },
    {
      icon: Map,
      title: "Interactive Maps",
      description: "Visualize all projects across India with geographic risk analysis",
      color: "text-warning"
    },
    {
      icon: Settings2,
      title: "What-If Simulator",
      description: "Test different scenarios and see their impact on project outcomes",
      color: "text-energy"
    },
    {
      icon: AlertTriangle,
      title: "Smart Alerts",
      description: "Proactive notifications for high-risk projects requiring immediate attention",
      color: "text-destructive"
    },
    {
      icon: Shield,
      title: "Risk Assessment",
      description: "Comprehensive analysis of terrain, weather, regulatory, and vendor factors",
      color: "text-primary"
    }
  ];

  const benefits = [
    { icon: Clock, text: "Reduce project delays by up to 40%" },
    { icon: IndianRupee, text: "Minimize cost overruns by 30%" },
    { icon: TrendingUp, text: "Improve project success rate by 50%" },
    { icon: Shield, text: "Enhanced risk management capabilities" }
  ];

  return (
    <div className="min-h-screen bg-transparent">
      {/* Hero Section with GradientBlinds */}
      <section className="relative overflow-hidden bg-black w-screen h-[600px]">
        {/* Animated Background */}
        <div className="absolute inset-0 w-full h-full z-0"
       style={{
    mask: 'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)',
    WebkitMask: 'linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)'
  }}>
          <GradientBlinds
            gradientColors={['#FF9FFC', '#5227FF']}
            angle={45}
            noise={0.2}
            blindCount={22}
            blindMinWidth={30}
            spotlightRadius={0.8}
            spotlightSoftness={1}
            spotlightOpacity={0.4}
            mouseDampening={0.2}
            distortAmount={0.2}
            shineDirection="left"
            mixBlendMode="lighten"
            className="w-full h-full"
          />
        </div>

        {/* Content overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center justify-center h-full pointer-events-none text-white">
          {/* Glass Badge */}
          <div className="inter mb-6 px-4 py-1 rounded-lg border border-white/30 backdrop-blur-md bg-white/10 font-medium select-none ">
            Smart India Hackathon 2025 • POWERGRID Solution
          </div>

          {/* Heading */}
          <h1 className="text-6xl md:text-[80px] font-bold mb-6 text-center ">
            <span className="space">PowerGrid AI</span>
            <span className="block text-2xl md:text-2xl font-normal text-gray-200 mt-2 inter">
              Infrastructure Intelligence Platform
            </span>
          </h1>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pointer-events-auto">
            <a href="/dashboard">
              <button className="space bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-gray-200 transition">
                Explore Dashboard
                <ArrowRight className="ml-2 inline-block h-5 w-5" />
              </button>
            </a>
            <a href="/predictions">
              <button className="space bg-white/20 border border-white/40 text-gray-200 px-8 py-3 rounded-md font-semibold hover:bg-white/30 transition">
                Try ML Predictions
              </button>
            </a>
          </div>
        </div>
      </section>

      <section className="relative py-20 starry-bg bg-black overflow-hidden ">
  



  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div className="text-center mb-16">
      <h2 className="space text-3xl md:text-[55px] font-bold text-white mb-4">
       Our Features
      </h2>
      <p className="inter text-lg text-gray-300 max-w-3xl mx-auto pt-[15px] text-center">
        Comprehensive tools and analytics to transform how POWERGRID<br /> manages 
        and delivers critical infrastructure projects.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <Card
            key={index}
            className="
              group transition-all duration-300
              border border-white/20
              bg-white/10
              backdrop-blur-md
              shadow-xl
              hover:border-purple-400/40
              hover:shadow-2xl
              rounded-2xl
            "
            style={{
              // Optional: Extra glass effect
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.16), rgba(82,39,255,0.10))",
              boxShadow:
                "0 4px 32px 0 rgba(126,96,255,0.12), 0 1.5px 8px 0 rgba(217,34,255,0.09)",
            }}
          >
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#FF9FFC]/20 to-[#5227FF]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon className="h-6 w-6 text-blue-200" />
              </div>
              <CardTitle className="text-xl font-bold text-white space">
                {feature.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300 inter">
                {feature.description}
              </CardDescription>
            </CardContent>
          </Card>
        );
      })}
    </div>
  </div>
</section>



      {/* About Section - Professional Design */}
    <section className="py-24  bg-black starry-bg ">

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-[55px] font-bold text-white mb-6 space">
        Solving Critical Infrastructure Challenges
      </h2>
      <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed inter">
        POWERGRID faces significant challenges in managing large-scale infrastructure projects. <br/>
        Our AI solution addresses these pain points with data-driven insights and predictive analytics.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      {/* Problems Section */}
      <div className="space-y-8">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-3 h-3 bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] rounded-full"></div>
          <h3 className="text-2xl font-bold text-white space">The Problems We're Solving</h3>
        </div>
        
        <div className="space-y-6">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#FF9FFC]/50 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF9FFC]/8 via-transparent to-[#5227FF]/8"></div>
              <div className="absolute inset-0 shadow-inner shadow-[#FF9FFC]/20"></div>
            </div>
            <div className="relative flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#FF9FFC]/20 to-[#5227FF]/20 rounded-lg flex items-center justify-center mt-1 group-hover:from-[#FF9FFC]/30 group-hover:to-[#5227FF]/30 transition-all duration-300">
                <Clock className="h-5 w-5 text-[#FF9FFC]" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2 space">Project Delays</h4>
                <p className="text-gray-300 leading-relaxed inter">
                  60% of infrastructure projects face significant delays due to unforeseen 
                  circumstances and poor risk assessment capabilities.
                </p>
                <div className="mt-3 text-sm text-[#FF9FFC] font-medium space">
                  Average delay: 8-12 months
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#5227FF]/50 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-[#5227FF]/8 via-transparent to-[#FF9FFC]/8"></div>
              <div className="absolute inset-0 shadow-inner shadow-[#5227FF]/20"></div>
            </div>
            <div className="relative flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-[#5227FF]/20 to-[#FF9FFC]/20 rounded-lg flex items-center justify-center mt-1 group-hover:from-[#5227FF]/30 group-hover:to-[#FF9FFC]/30 transition-all duration-300">
                <IndianRupee className="h-5 w-5 text-[#5227FF]" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2 space">Cost Overruns</h4>
                <p className="text-gray-300 leading-relaxed inter">
                  Budget escalations averaging 25-40% across transmission line 
                  and substation infrastructure projects.
                </p>
                <div className="mt-3 text-sm text-[#5227FF] font-medium space">
                  Average overrun: ₹2.5-4 Cr per project
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-400/50 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/8 via-transparent to-pink-400/8"></div>
              <div className="absolute inset-0 shadow-inner shadow-purple-400/20"></div>
            </div>
            <div className="relative flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center mt-1 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300">
                <AlertTriangle className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-2 space">Risk Blind Spots</h4>
                <p className="text-gray-300 leading-relaxed inter">
                  Limited visibility into complex interactions between terrain, weather, 
                  regulatory compliance, and vendor performance factors.
                </p>
                <div className="mt-3 text-sm text-purple-400 font-medium space">
                  85% of risks go undetected early
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Solutions Section */}
      <div className="space-y-8">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-3 h-3 bg-gradient-to-r from-[#5227FF] to-[#FF9FFC] rounded-full"></div>
          <h3 className="text-2xl font-bold text-white space">Our AI-Powered Solution</h3>
        </div>
        
        <div className="space-y-6">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#FF9FFC]/50 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF9FFC]/8 via-transparent to-[#5227FF]/8"></div>
              <div className="absolute inset-0 shadow-inner shadow-[#FF9FFC]/20"></div>
            </div>
            <div className="relative flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#FF9FFC]/20 to-[#5227FF]/20 rounded-lg flex items-center justify-center group-hover:from-[#FF9FFC]/30 group-hover:to-[#5227FF]/30 transition-all duration-300">
                <Clock className="h-6 w-6 text-[#FF9FFC]" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-white leading-relaxed space">
                  Reduce project delays by up to 40%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#5227FF]/50 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-[#5227FF]/8 via-transparent to-[#FF9FFC]/8"></div>
              <div className="absolute inset-0 shadow-inner shadow-[#5227FF]/20"></div>
            </div>
            <div className="relative flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#5227FF]/20 to-[#FF9FFC]/20 rounded-lg flex items-center justify-center group-hover:from-[#5227FF]/30 group-hover:to-[#FF9FFC]/30 transition-all duration-300">
                <IndianRupee className="h-6 w-6 text-[#5227FF]" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-white leading-relaxed space">
                  Minimize cost overruns by 30%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-400/50 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/8 via-transparent to-pink-400/8"></div>
              <div className="absolute inset-0 shadow-inner shadow-purple-400/20"></div>
            </div>
            <div className="relative flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-lg flex items-center justify-center group-hover:from-purple-400/30 group-hover:to-pink-400/30 transition-all duration-300">
                <TrendingUp className="h-6 w-6 text-purple-400" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-white leading-relaxed space">
                  Improve project success rate by 50%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-pink-400/50 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/8 via-transparent to-purple-400/8"></div>
              <div className="absolute inset-0 shadow-inner shadow-pink-400/20"></div>
            </div>
            <div className="relative flex items-center space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-400/20 to-purple-400/20 rounded-lg flex items-center justify-center group-hover:from-pink-400/30 group-hover:to-purple-400/30 transition-all duration-300">
                <Shield className="h-6 w-6 text-pink-400" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-white leading-relaxed space">
                  Enhanced risk management capabilities
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ROI Highlight */}
        <div className="mt-8 bg-gradient-to-r from-[#FF9FFC]/10 to-[#5227FF]/10 rounded-xl p-6 border border-gradient-to-r from-[#FF9FFC]/20 to-[#5227FF]/20 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent mb-2 space">₹50+ Cr</div>
            <div className="text-sm text-gray-300 space">Potential annual savings for POWERGRID</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

     


      
      
    </div>
  );
};

export default Index;