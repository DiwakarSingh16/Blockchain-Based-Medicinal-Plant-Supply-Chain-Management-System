import React, { useState } from 'react';
import { 
  QrCode, 
  Scan,
  Shield,
  MapPin,
  Calendar,
  CheckCircle,
  Award,
  Leaf,
  FlaskConical,
  Package,
  Camera
} from 'lucide-react';
import { useBatches } from '../hooks/useBatches';
import StatusBadge from '../components/StatusBadge';
import QRScanner from '../components/QRScanner';
import ARTraceability from '../components/ARTraceability';

const ConsumerPortal: React.FC = () => {
  const { getBatchById } = useBatches();
  const [qrInput, setQrInput] = useState('');
  const [scannedBatch, setScannedBatch] = useState<string | null>('BTH001'); // Demo: show verified batch
  const [isScanning, setIsScanning] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [showARExperience, setShowARExperience] = useState(false);

  const batch = scannedBatch ? getBatchById(scannedBatch) : null;

  const handleQRScan = (qrCode: string) => {
    // Extract batch ID from QR code
    let batchId = qrCode;
    
    // Handle different QR code formats
    if (qrCode.includes('verify/')) {
      batchId = qrCode.split('verify/')[1];
    } else if (qrCode.includes('QR_')) {
      batchId = qrCode.replace('QR_', '').replace('_2024', '');
    }
    
    setScannedBatch(batchId);
    setShowScanner(false);
  };

  const handleManualInput = () => {
    if (qrInput.trim()) {
      handleQRScan(qrInput.trim());
    }
  };

  const journeySteps = [
    {
      title: 'Collection',
      description: 'Plant collected by verified farmer',
      icon: Package,
      status: 'completed',
      date: batch?.createdAt
    },
    {
      title: 'Lab Testing',
      description: 'DNA analysis and verification',
      icon: FlaskConical,
      status: batch?.status === 'verified' ? 'completed' : 'pending',
      date: batch?.verificationDate
    },
    {
      title: 'Blockchain Record',
      description: 'Immutable verification stored',
      icon: Shield,
      status: batch?.blockchainTxHash ? 'completed' : 'pending',
      date: batch?.verificationDate
    },
    {
      title: 'Quality Assured',
      description: 'Ready for consumer use',
      icon: Award,
      status: batch?.status === 'verified' ? 'completed' : 'pending',
      date: batch?.verificationDate
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-2xl">
            <QrCode className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Verify Product Authenticity</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Scan the QR code on your medicinal plant product to verify its journey from farm to pharmacy
        </p>
      </div>

      {/* QR Scanner */}
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Scan QR Code</h2>
            
            {isScanning ? (
              <div className="w-full h-64 bg-gray-900 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Scan className="h-12 w-12 text-white mx-auto mb-4" />
                  <p className="text-white text-sm">Point camera at QR code</p>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowScanner(true)}
                className="w-full h-64 border-2 border-dashed border-gray-200 rounded-xl hover:border-orange-300 transition-colors duration-200 flex items-center justify-center group"
              >
                <div className="text-center">
                  <div className="relative">
                    <QrCode className="h-16 w-16 text-gray-400 group-hover:text-orange-500 mx-auto mb-4 transition-colors duration-200" />
                    <Camera className="h-6 w-6 text-gray-400 group-hover:text-orange-500 absolute -bottom-1 -right-1 bg-white rounded-full p-1 transition-colors duration-200" />
                  </div>
                  <p className="text-gray-600 group-hover:text-orange-600 transition-colors duration-200">
                    Click to start scanning
                  </p>
                </div>
              </button>
            )}
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-4 text-gray-500">or enter manually</span>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <input
              type="text"
              value={qrInput}
              onChange={(e) => setQrInput(e.target.value)}
              placeholder="Enter QR code or batch ID"
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <button
              onClick={handleManualInput}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-red-700 transition-all duration-200"
            >
              Verify
            </button>
          </div>
        </div>
      </div>

      {/* Product Verification Results */}
      {batch && (
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Verification Badge */}
          <div className="text-center">
            <div className="inline-flex items-center space-x-3 bg-green-50 border border-green-200 rounded-2xl px-6 py-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="text-left">
                <p className="font-semibold text-green-800">Authenticity Verified</p>
                <p className="text-sm text-green-600">This product has been DNA verified</p>
              </div>
            </div>
          </div>

          {/* Product Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="relative">
              <img
                src={batch.imageUrl}
                alt={batch.plantName}
                className="w-full h-64 object-cover"
              />
              <div className="absolute top-4 right-4">
                <StatusBadge status={batch.status} />
              </div>
              <div className="absolute bottom-4 left-4">
                <div className="bg-black/70 text-white px-4 py-2 rounded-xl">
                  <p className="font-semibold text-lg">{batch.plantName}</p>
                  <p className="text-sm opacity-90">{batch.plantSpecies}</p>
                </div>
              </div>
              <div className="absolute bottom-4 right-4">
                <button
                  onClick={() => setShowARExperience(true)}
                  className="bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-purple-700 transition-colors duration-200 flex items-center space-x-2"
                >
                  <Camera className="h-4 w-4" />
                  <span>AR Experience</span>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Product Details</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Batch ID:</span>
                      <span className="font-medium">{batch.id}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Weight:</span>
                      <span className="font-medium">{batch.weight} kg</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">AI Confidence:</span>
                      <span className="font-medium">{batch.aiConfidence}%</span>
                    </div>
                    <div className="flex items-start justify-between">
                      <span className="text-gray-600">Source Location:</span>
                      <span className="font-medium text-right">{batch.location.address}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Collector Information</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{batch.collectorName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Contact:</span>
                      <span className="font-medium">{batch.collectorPhone}</span>
                    </div>
                    <div className="flex items-start justify-between">
                      <span className="text-gray-600">Collection Date:</span>
                      <span className="font-medium text-right">
                        {new Date(batch.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Journey Timeline */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <MapPin className="h-6 w-6 text-blue-500 mr-2" />
              Product Journey
            </h3>
            
            <div className="space-y-6">
              {journeySteps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = step.status === 'completed';
                const isLast = index === journeySteps.length - 1;
                
                return (
                  <div key={index} className="relative">
                    <div className="flex items-start space-x-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-gray-100 text-gray-400'
                      }`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium text-gray-900">{step.title}</h4>
                          {isCompleted && <CheckCircle className="h-4 w-4 text-green-500" />}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                        {step.date && (
                          <div className="flex items-center space-x-2 mt-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="text-xs text-gray-500">
                              {new Date(step.date).toLocaleDateString()} at {new Date(step.date).toLocaleTimeString()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {!isLast && (
                      <div className="absolute left-5 top-10 w-px h-6 bg-gray-200" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Blockchain Verification */}
          {batch.blockchainTxHash && (
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl border border-purple-100 p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Shield className="h-6 w-6 text-purple-600 mr-2" />
                Blockchain Verification
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">IPFS Document Hash</p>
                  <p className="font-mono text-sm bg-white px-3 py-2 rounded-lg border border-gray-200 break-all">
                    {batch.ipfsHash}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Blockchain Transaction</p>
                  <p className="font-mono text-sm bg-white px-3 py-2 rounded-lg border border-gray-200 break-all">
                    {batch.blockchainTxHash}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <button className="inline-flex items-center space-x-2 bg-white text-purple-700 px-4 py-2 rounded-lg border border-purple-200 text-sm font-medium hover:bg-purple-50 transition-colors duration-200">
                  <Leaf className="h-4 w-4" />
                  <span>View on Polygon Explorer</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Demo Instructions */}
      {!batch && (
        <div className="max-w-2xl mx-auto bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Demo Instructions</h3>
          <p className="text-blue-700 text-sm">
            Try entering "BTH001", "BTH002", "BTH003", "BTH004", or "BTH005" to see different verification results, 
            or use the QR scanner to scan product codes.
          </p>
        </div>
      )}

      {/* QR Scanner Modal */}
      {showScanner && (
        <QRScanner
          onScan={handleQRScan}
          onClose={() => setShowScanner(false)}
        />
      )}

      {/* AR Traceability Experience */}
      {showARExperience && batch && (
        <ARTraceability
          batch={batch}
          onClose={() => setShowARExperience(false)}
        />
      )}
    </div>
  );
};

export default ConsumerPortal;