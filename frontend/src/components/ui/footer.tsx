import { Link } from "react-router-dom";
import { Zap, Github, Mail, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FF9FFC] to-[#5227FF] rounded-lg flex items-center justify-center">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold text-white space">PowerGrid AI</div>
                <div className="text-sm text-gray-400 inter">Infrastructure Intelligence Platform</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm max-w-md inter">
              Empowering POWERGRID with machine learning predictions to minimize delays 
              and cost overruns in critical infrastructure projects across India.
            </p>
            <div className="mt-4 text-xs text-gray-500 space">
              Built for Smart India Hackathon 2025
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 space">
              Platform
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors inter">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/predictions" className="text-sm text-gray-400 hover:text-white transition-colors inter">
                  ML Predictions
                </Link>
              </li>
              <li>
                <Link to="/maps" className="text-sm text-gray-400 hover:text-white transition-colors inter">
                  Interactive Maps
                </Link>
              </li>
              <li>
                <Link to="/simulator" className="text-sm text-gray-400 hover:text-white transition-colors inter">
                  What-If Simulator
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 space">
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://powergrid.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors flex items-center space-x-1 inter"
                >
                  <span>POWERGRID Official</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a 
                  href="https://sih.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors flex items-center space-x-1 inter"
                >
                  <span>Smart India Hackathon</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <Link to="/alerts" className="text-sm text-gray-400 hover:text-white transition-colors inter">
                  Risk Alerts
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-xs text-gray-400 space">
              © 2025 PowerGrid AI. Built for Smart India Hackathon. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;