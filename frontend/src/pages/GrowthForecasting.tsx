import React, { useState, useRef } from 'react';

// --- Helper Icon Components ---
const UploadCloudIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/>
    <path d="M12 12v9"/>
    <path d="m16 16-4-4-4 4"/>
  </svg>
);

const ChartIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
);

const BoltIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);


// --- Main Component ---
interface ProcessedData {
  Year: number;
  Urbanization_Ratio: number;
  Estimated_Consumption_kWh: number;
}
interface StateData {
    avg_kwh_per_household_yr: number;
    annual_growth_rate: number;
}
interface PredictionResult {
  predicted_year: number;
  predicted_urbanization_ratio: number;
  predicted_consumption_kwh: number;
  processed_data: ProcessedData[];
  state_data_used: StateData;
}

const indianStates = [
    "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Gujarat", "Haryana",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab",
    "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal", "Other"
];

const GrowthForecasting = () => {
  const [imageEntries, setImageEntries] = useState<{ id: string; file: File; year: string }[]>([]);
  const [selectedState, setSelectedState] = useState<string>(indianStates[0]); // <-- New state for dropdown
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (files: FileList | null) => {
    if (files) {
      const newEntries = Array.from(files).map(file => ({
        id: `${file.name}-${file.lastModified}`,
        file,
        year: '',
      }));
      setImageEntries(prev => {
        const existingIds = new Set(prev.map(e => e.id));
        const filteredNew = newEntries.filter(e => !existingIds.has(e.id));
        return [...prev, ...filteredNew].sort((a, b) => (a.year || "0").localeCompare(b.year || "0"));
      });
    }
  };
  
  const handleDragEvents = (e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); };
  const handleDragEnter = (e: React.DragEvent) => { handleDragEvents(e); setIsDragging(true); };
  const handleDragLeave = (e: React.DragEvent) => { handleDragEvents(e); setIsDragging(false); };
  const handleDrop = (e: React.DragEvent) => { handleDragEvents(e); setIsDragging(false); handleFileChange(e.dataTransfer.files); };

  const handleYearChange = (index: number, year: string) => {
    const updatedEntries = [...imageEntries];
    updatedEntries[index].year = year;
    setImageEntries(updatedEntries.sort((a, b) => (a.year || "0").localeCompare(b.year || "0")));
  };

  const handleSubmit = async () => {
    if (imageEntries.some(entry => !entry.year || !/^\d{4}$/.test(entry.year))) {
      setError('Please enter a valid 4-digit year for every image.');
      return;
    }
    if (!selectedState) {
        setError('Please select a state.');
        return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('state', selectedState); // <-- Add state to form data
    imageEntries.forEach(entry => {
      formData.append('images', entry.file);
      formData.append('years', entry.year);
    });

    try {
      const response = await fetch('http://127.0.0.1:5000/predict_growth', { method: 'POST', body: formData });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Server responded with an error.');
      }
      const data: PredictionResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-8 pt-40 text-white">
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-purple-500 pb-2">Power Demand & Urban Growth Forecasting</h1>
        <p className="text-gray-400 mt-3 max-w-2xl mx-auto">Analyze satellite imagery to predict future urbanization and electricity consumption.</p>
      </div>
      
      <div className="space-y-8 max-w-4xl mx-auto">
        {/* Step 1: Select State */}
        <div className="bg-gray-800/50 p-6 rounded-xl shadow-2xl border border-white/10">
          <h2 className="text-xl font-semibold mb-1 text-white">Step 1: Select State/Region</h2>
          <p className="text-sm text-gray-400 mb-4">Choose the state to use its average consumption data for the forecast.</p>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="w-full p-3 bg-gray-900 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
          >
            {indianStates.map(state => <option key={state} value={state}>{state}</option>)}
          </select>
        </div>

        {/* Step 2: Upload */}
        <div className="bg-gray-800/50 p-6 rounded-xl shadow-2xl border border-white/10">
          <h2 className="text-xl font-semibold mb-1 text-white">Step 2: Upload Satellite Images</h2>
          <p className="text-sm text-gray-400 mb-4">Drag & drop or click to select multiple images from different years.</p>
          <div className={`relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300 ${isDragging ? 'border-violet-500 bg-violet-500/10' : 'border-gray-600 hover:border-violet-500 hover:bg-gray-700/50'}`} onClick={() => fileInputRef.current?.click()} onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDragOver={handleDragEvents} onDrop={handleDrop}>
            <div className="flex flex-col items-center text-gray-400">
                <UploadCloudIcon className={`w-12 h-12 mb-4 transition-transform duration-300 ${isDragging ? 'scale-110' : ''}`} />
                <p className="font-semibold"><span className="text-violet-400">Click to upload</span> or drag and drop</p>
                <p className="text-xs">PNG, JPG, or TIFF files</p>
            </div>
            <input ref={fileInputRef} type="file" multiple accept="image/png, image/jpeg, image/tiff" onChange={(e) => handleFileChange(e.target.files)} className="hidden"/>
          </div>
        </div>

        {imageEntries.length > 0 && (
          <div className="bg-gray-800/50 p-6 rounded-xl shadow-2xl border border-white/10">
            <h2 className="font-semibold text-xl mb-4 text-white">Step 3: Assign a Year to Each Image</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {imageEntries.map((entry, index) => (
                <div key={entry.id} className="flex items-center space-x-3 bg-gray-700/50 p-3 rounded-lg border border-gray-600">
                   <img src={URL.createObjectURL(entry.file)} alt={`preview ${index}`} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
                   <div className='flex-1'>
                      <p className="text-sm truncate text-gray-300" title={entry.file.name}>{entry.file.name}</p>
                      <input type="number" placeholder="YYYY" value={entry.year} onChange={(e) => handleYearChange(index, e.target.value)} className="w-full mt-1 p-2 bg-gray-900 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 transition"/>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="bg-gray-800/50 p-6 rounded-xl shadow-2xl border border-white/10">
          <h2 className="font-semibold text-xl mb-4 text-white">Step 4: Run Forecast</h2>
          <button onClick={handleSubmit} disabled={isLoading || imageEntries.length < 2} className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-lg transform hover:scale-105">
            {isLoading ? 'Analyzing...' : 'Forecast Future Growth'}
          </button>
        </div>
      </div>
      
      {error && <div className="mt-8 bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg text-center max-w-4xl mx-auto">{error}</div>}

      {result && (
        <div className="mt-12 bg-gray-800/50 p-6 rounded-xl shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <h2 className="text-2xl font-semibold text-white mb-4">Analysis Result</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-900/50 p-4 rounded-lg">
                    <div className="flex items-center text-gray-400 text-sm mb-1">
                        <ChartIcon className="w-4 h-4 mr-2"/>
                        <span>Predicted Urbanization Ratio for {result.predicted_year}</span>
                    </div>
                    <p className="text-3xl font-bold text-violet-400">{(result.predicted_urbanization_ratio * 100).toFixed(2)}%</p>
                </div>
                <div className="bg-gray-900/50 p-4 rounded-lg">
                    <div className="flex items-center text-gray-400 text-sm mb-1">
                        <BoltIcon className="w-4 h-4 mr-2"/>
                        <span>Predicted Consumption for {result.predicted_year}</span>
                    </div>
                    <p className="text-3xl font-bold text-violet-400">{(result.predicted_consumption_kwh / 1000).toFixed(2)} MWh/yr</p>
                    <p className="text-xs text-gray-500">per household</p>
                </div>
            </div>

            <div>
              <h3 className="text-gray-300 font-semibold">Calculation based on:</h3>
              <div className="text-sm text-gray-400 mt-2 space-y-2 bg-gray-900/50 p-4 rounded-lg">
                <p><strong>State/Region:</strong> {selectedState}</p>
                <p><strong>Avg. Annual Consumption:</strong> {result.state_data_used.avg_kwh_per_household_yr.toLocaleString()} kWh/household</p>
                <p><strong>Assumed Annual Growth Rate:</strong> {(result.state_data_used.annual_growth_rate * 100).toFixed(1)}%</p>
              </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default GrowthForecasting;

