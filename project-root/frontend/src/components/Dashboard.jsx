import React, { useState, useEffect } from 'react';
import PredictionForm from './PredictionForm';
import ResultsCard from './ResultsCard';
import ChartsSection from './ChartsSection';
import HistoryTable from './HistoryTable';
import InstallButton from './InstallButton';
import { requestPrediction, fetchHistory } from '../services/api';
import { socket } from '../services/socket';

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [currentResult, setCurrentResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Initial fetch
    fetchHistory()
      .then(data => setHistory(data))
      .catch(err => console.error("Error fetching history:", err));

    // Socket listeners
    socket.on('new_prediction', (newPrediction) => {
      setHistory(prev => [newPrediction, ...prev]);
      setCurrentResult(newPrediction);
    });

    return () => {
      socket.off('new_prediction');
    };
  }, []);

  const handlePredict = async (formData) => {
    setIsLoading(true);
    try {
      // The API call triggers real-time socket emit, but we can also set locally
      // if we don't want to rely strictly on socket delay
      await requestPrediction(formData);
    } catch (error) {
      console.error("Prediction Error:", error);
      alert("Failed to run prediction pipeline. Check console.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-6 max-w-7xl mx-auto">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
            AI Risk Intelligence
          </h1>
          <p className="text-slate-500 mt-2">Real-time prediction pipeline dashboard.</p>
        </div>
        <div>
          <InstallButton />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <PredictionForm onSubmit={handlePredict} isLoading={isLoading} />
        </div>
        
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ResultsCard currentResult={currentResult} />
            <ChartsSection history={history} />
          </div>
          <HistoryTable history={history} />
        </div>
      </div>
    </div>
  );
}
