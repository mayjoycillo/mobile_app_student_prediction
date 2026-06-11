import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ResultsCard({ currentResult }) {
  if (!currentResult) {
    return (
      <div className="glass-card h-full flex items-center justify-center text-slate-400">
        <p>No predictions yet. Submit the form to see results.</p>
      </div>
    );
  }

  const { prediction, confidence, feature_importance } = currentResult;
  const isAtRisk = prediction === 'At Risk';

  return (
    <div className="glass-card h-full flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold mb-6 text-slate-800">Latest Result</h2>
        
        <div className="flex items-center space-x-4 mb-6">
          <div className={`p-4 rounded-2xl ${isAtRisk ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
            {isAtRisk ? <AlertCircle className="w-10 h-10" /> : <CheckCircle2 className="w-10 h-10" />}
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Predicted State</p>
            <h3 className={`text-3xl font-bold ${isAtRisk ? 'text-red-600' : 'text-emerald-600'}`}>
              {prediction}
            </h3>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Model Confidence</span>
            <span className="text-sm font-bold text-slate-800">{(confidence * 100).toFixed(1)}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-1000 ${isAtRisk ? 'bg-red-500' : 'bg-emerald-500'}`}
              style={{ width: `${confidence * 100}%` }}
            ></div>
          </div>
        </div>

        {feature_importance && Object.keys(feature_importance).length > 0 && (
          <div>
            <h4 className="text-sm font-bold text-slate-700 mb-3">Key Factors</h4>
            <div className="space-y-2">
              {Object.entries(feature_importance)
                .filter(([feat]) => feat === 'LR_Initial_Risk_Score')
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([feat, imp]) => (
                <div key={feat} className="flex justify-between items-center bg-slate-50 p-2 rounded-lg">
                  <span className="text-xs text-slate-600 truncate max-w-[120px]">{feat}</span>
                  <div className="flex-1 mx-3 bg-slate-200 rounded-full h-1.5">
                    <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${Math.min(imp * 100, 100)}%` }}></div>
                  </div>
                  <span className="text-xs font-medium text-slate-700">{(imp * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
