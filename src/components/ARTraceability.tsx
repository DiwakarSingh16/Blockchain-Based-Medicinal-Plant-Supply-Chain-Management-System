import React, { useState, useRef, useEffect } from 'react';
import { Camera, Map, Clock, Scan, Eye, Play } from 'lucide-react';
import { Batch } from '../types';

interface ARTraceabilityProps {
  batch: Batch;
  onClose: () => void;
}

const ARTraceability: React.FC<ARTraceabilityProps> = ({ batch, onClose }) => {
  const [isARActive, setIsARActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const journeySteps = [
    {
      title: 'Farm Collection',
      location: batch.location.address,
      date: batch.createdAt,
      description: `Collected by ${batch.collectorName}`,
      icon: '🌱',
      coordinates: [batch.location.latitude, batch.location.longitude]
    },
    {
      title: 'Quality Testing',
      location: 'Certified Lab, Mumbai',
      date: batch.verificationDate || batch.createdAt,
      description: 'DNA analysis and verification completed',
      icon: '🔬',
      coordinates: [19.0760, 72.8777]
    },
    {
      title: 'Blockchain Record',
      location: 'Polygon Network',
      date: batch.verificationDate || batch.createdAt,
      description: 'Immutable record created',
      icon: '⛓️',
      coordinates: [0, 0]
    },
    {
      title: 'Distribution',
      location: 'Warehouse, Delhi',
      date: new Date().toISOString(),
      description: 'Ready for final distribution',
      icon: '📦',
      coordinates: [28.6139, 77.2090]
    }
  ];

  useEffect(() => {
    if (isARActive && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => console.error('Camera access denied:', err));
    }
  }, [isARActive]);

  const startARExperience = () => {
    setIsARActive(true);
    // Simulate AR journey progression
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= journeySteps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">AR Traceability Experience</h2>
              <p className="text-purple-100">Interactive journey visualization for {batch.plantName}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-purple-200 text-2xl"
            >
              ×
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row h-[600px]">
          {/* AR Camera View */}
          <div className="flex-1 relative bg-gray-900">
            {isARActive ? (
              <div className="relative w-full h-full">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                
                {/* AR Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/70 text-white p-6 rounded-2xl max-w-sm mx-4 backdrop-blur-sm">
                    <div className="text-center space-y-4">
                      <div className="text-4xl">{journeySteps[currentStep].icon}</div>
                      <h3 className="text-xl font-bold">{journeySteps[currentStep].title}</h3>
                      <p className="text-sm text-gray-300">{journeySteps[currentStep].description}</p>
                      <div className="flex items-center justify-center space-x-2 text-sm">
                        <Map className="h-4 w-4" />
                        <span>{journeySteps[currentStep].location}</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-sm">
                        <Clock className="h-4 w-4" />
                        <span>{new Date(journeySteps[currentStep].date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Indicator */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/50 rounded-full p-2 backdrop-blur-sm">
                    <div className="flex space-x-2">
                      {journeySteps.map((_, index) => (
                        <div
                          key={index}
                          className={`w-3 h-3 rounded-full transition-all duration-500 ${
                            index <= currentStep ? 'bg-green-400' : 'bg-gray-400'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                    <Camera className="h-12 w-12 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">AR Journey Experience</h3>
                    <p className="text-gray-600 mb-6">
                      Experience the complete journey of your medicinal plant through augmented reality
                    </p>
                    <button
                      onClick={startARExperience}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center space-x-2 mx-auto"
                    >
                      <Play className="h-5 w-5" />
                      <span>Start AR Experience</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Journey Timeline */}
          <div className="w-full lg:w-80 bg-gray-50 p-6 overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Supply Chain Journey</h3>
            
            <div className="space-y-4">
              {journeySteps.map((step, index) => (
                <div
                  key={index}
                  className={`relative p-4 rounded-xl border-2 transition-all duration-300 ${
                    index <= currentStep && isARActive
                      ? 'border-green-400 bg-green-50'
                      : index === currentStep && isARActive
                      ? 'border-blue-400 bg-blue-50 animate-pulse'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{step.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{step.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Map className="h-3 w-3" />
                          <span>{step.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{new Date(step.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {index <= currentStep && isARActive && (
                    <div className="absolute top-2 right-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Batch Information */}
            <div className="mt-6 p-4 bg-white rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-3">Batch Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Batch ID:</span>
                  <span className="font-medium">{batch.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Plant:</span>
                  <span className="font-medium">{batch.plantName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Weight:</span>
                  <span className="font-medium">{batch.weight} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">AI Confidence:</span>
                  <span className="font-medium">{batch.aiConfidence}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARTraceability;