import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

const numericFeatures = [
  'Age', 'Attendance_Pct', 'Midterm_Score', 'Assignments_Avg', 
  'Quizzes_Avg', 'Projects_Score', 
  'Study_Hours_per_Week', 'Sleep_Hours_per_Night', 'Stress_Level'
];

export default function PredictionForm({ onSubmit, isLoading }) {
  // Define human-readable dropdown states
  const [formData, setFormData] = useState({
    // Numerics empty string
    ...Object.fromEntries(numericFeatures.map(f => [f, ''])),
    
    // Dropdowns
    Gender: 'Male',
    Department: 'CS',
    Extracurricular_Activities: 'No',
    Parent_Education: 'High School',
    Family_Income: 'Medium'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Map the human-readable dropdowns back to the one-hot model format
    const transformedData = {
      ...formData,
      Gender_Male: formData.Gender === 'Male' ? 1 : 0,
      
      Department_CS: formData.Department === 'CS' ? 1 : 0,
      Department_Engineering: formData.Department === 'Engineering' ? 1 : 0,
      Department_Mathematics: formData.Department === 'Mathematics' ? 1 : 0,
      
      Extracurricular_Activities_Yes: formData.Extracurricular_Activities === 'Yes' ? 1 : 0,
      
      'Parent_Education_Level_High School': formData.Parent_Education === 'High School' ? 1 : 0,
      "Parent_Education_Level_Master's": formData.Parent_Education === "Master's" ? 1 : 0,
      'Parent_Education_Level_PhD': formData.Parent_Education === 'PhD' ? 1 : 0,
      'Parent_Education_Level_Unknown': formData.Parent_Education === 'Unknown' ? 1 : 0,
      
      Family_Income_Level_Low: formData.Family_Income === 'Low' ? 1 : 0,
      Family_Income_Level_Medium: formData.Family_Income === 'Medium' ? 1 : 0,
    };

    // Remove the temporary dropdown keys so we only send what the backend expects
    delete transformedData.Gender;
    delete transformedData.Department;
    delete transformedData.Extracurricular_Activities;
    delete transformedData.Parent_Education;
    delete transformedData.Family_Income;

    onSubmit(transformedData);
  };

  const formatLabel = (key) => key.replace(/_/g, ' ');

  return (
    <div className="glass-card max-h-[80vh] overflow-y-auto">
      <h2 className="text-xl font-bold mb-4 text-slate-800">New Prediction</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div>
          <h3 className="text-md font-semibold text-slate-700 mb-3 border-b pb-1">Academic & Personal Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {numericFeatures.map((key) => (
              <div key={key}>
                <label className="label-text capitalize text-xs">{formatLabel(key)}</label>
                <input
                  type="number"
                  step="any"
                  name={key}
                  value={formData[key]}
                  onChange={handleChange}
                  required
                  placeholder={`Enter ${formatLabel(key)}`}
                  className="input-field text-sm p-2"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-md font-semibold text-slate-700 mb-3 border-b pb-1">Demographics & Background</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Gender */}
            <div>
              <label className="label-text capitalize text-xs">Gender</label>
              <select name="Gender" value={formData.Gender} onChange={handleChange} className="input-field text-sm p-2">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            {/* Department */}
            <div>
              <label className="label-text capitalize text-xs">Department</label>
              <select name="Department" value={formData.Department} onChange={handleChange} className="input-field text-sm p-2">
                <option value="CS">Computer Science</option>
                <option value="Engineering">Engineering</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Other">Other</option>
              </select>
            </div>
            


            {/* Extracurricular Activities */}
            <div>
              <label className="label-text capitalize text-xs">Extracurricular Activities</label>
              <select name="Extracurricular_Activities" value={formData.Extracurricular_Activities} onChange={handleChange} className="input-field text-sm p-2">
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            {/* Parent Education */}
            <div>
              <label className="label-text capitalize text-xs">Parent Education Level</label>
              <select name="Parent_Education" value={formData.Parent_Education} onChange={handleChange} className="input-field text-sm p-2">
                <option value="High School">High School</option>
                <option value="Master's">Master's Degree</option>
                <option value="PhD">PhD</option>
                <option value="Unknown">Unknown</option>
                <option value="Other">Other / Bachelor's</option>
              </select>
            </div>

            {/* Family Income */}
            <div>
              <label className="label-text capitalize text-xs">Family Income Level</label>
              <select name="Family_Income" value={formData.Family_Income} onChange={handleChange} className="input-field text-sm p-2">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn btn-primary w-full flex items-center justify-center space-x-2"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isLoading ? 'Processing Pipeline...' : 'Generate Prediction'}</span>
        </button>
      </form>
    </div>
  );
}
