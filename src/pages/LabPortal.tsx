import React, { useState } from 'react';
import { 
  FlaskConical, 
  Upload, 
  FileText, 
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Shield,
  Database,
  AlertCircle
} from 'lucide-react';
import { useBatches } from '../hooks/useBatches';
import StatusBadge from '../components/StatusBadge';
import FileUpload from '../components/FileUpload';

const LabPortal: React.FC = () => {
  const { batches, updateBatchStatus } = useBatches();
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [uploadingReport, setUploadingReport] = useState<string | null>(null);
  const [showUploadModal, setShowUploadModal] = useState<string | null>(null);

  const pendingBatches = batches.filter(batch => 
    batch.status === 'at-lab' || batch.status === 'in-transit'
  );

  const verifiedBatches = batches.filter(batch => 
    batch.status === 'verified' || batch.status === 'rejected'
  );

  const handleVerify = async (batchId: string, verified: boolean) => {
    setUploadingReport(batchId);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const additionalData = verified ? {
      verificationDate: new Date().toISOString(),
      dnaReportHash: `0x${Math.random().toString(16).substr(2, 20)}`,
      ipfsHash: `Qm${Math.random().toString(36).substr(2, 20)}`,
      blockchainTxHash: `0x${Math.random().toString(16).substr(2, 40)}`
    } : {};

    updateBatchStatus(batchId, verified ? 'verified' : 'rejected', additionalData);
    setUploadingReport(null);
  };

  const handleFileUpload = async (batchId: string, file: File, hash: string, ipfsHash: string) => {
    setUploadingReport(batchId);
    
    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const additionalData = {
      verificationDate: new Date().toISOString(),
      dnaReportHash: hash,
      ipfsHash: ipfsHash,
      blockchainTxHash: `0x${Math.random().toString(16).substr(2, 40)}`
    };

    updateBatchStatus(batchId, 'verified', additionalData);
    setUploadingReport(null);
    setShowUploadModal(null);
  };
  const stats = [
    { label: 'Pending Tests', value: pendingBatches.length, icon: Clock },
    { label: 'Verified Today', value: '12', icon: CheckCircle },
    { label: 'Total Processed', value: '1,247', icon: FlaskConical },
    { label: 'Success Rate', value: '94.2%', icon: Shield }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Lab Portal</h1>
        <p className="text-gray-600 mt-2">DNA Testing & Verification Center</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </div>
                <Icon className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Pending Tests */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Clock className="h-6 w-6 text-orange-500 mr-2" />
            Pending DNA Tests ({pendingBatches.length})
          </h2>
        </div>
        
        <div className="divide-y divide-gray-100">
          {pendingBatches.map((batch) => (
            <div key={batch.id} className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex items-start space-x-4">
                  <img
                    src={batch.imageUrl}
                    alt={batch.plantName}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{batch.plantName}</h3>
                      <StatusBadge status={batch.status} />
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Batch ID: {batch.id}</p>
                      <p>Collector: {batch.collectorName}</p>
                      <p>Weight: {batch.weight} kg</p>
                      <p>AI Confidence: {batch.aiConfidence}%</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                  {uploadingReport === batch.id ? (
                    <div className="flex items-center space-x-2 text-blue-600">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                      <span className="text-sm">Processing...</span>
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => handleVerify(batch.id, false)}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-700 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors duration-200"
                      >
                        <XCircle className="h-4 w-4" />
                        <span>Reject</span>
                      </button>
                      <button
                        onClick={() => handleVerify(batch.id, true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-50 text-green-700 rounded-xl text-sm font-medium hover:bg-green-100 transition-colors duration-200"
                      >
                        <CheckCircle className="h-4 w-4" />
                        <span>Verify</span>
                      </button>
                      <button 
                        onClick={() => setShowUploadModal(batch.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-xl text-sm font-medium hover:bg-purple-100 transition-colors duration-200"
                      >
                        <Upload className="h-4 w-4" />
                        <span>Upload Report</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {pendingBatches.length === 0 && (
            <div className="p-12 text-center">
              <FlaskConical className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No pending tests at the moment</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Upload className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Upload DNA Report</h3>
                <p className="text-sm text-gray-600 mt-2">Batch ID: {showUploadModal}</p>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">Secure Upload Process</p>
                    <ul className="space-y-1 text-xs">
                      <li>• File will be hashed using SHA-256</li>
                      <li>• Stored securely on IPFS network</li>
                      <li>• Hash recorded on Polygon blockchain</li>
                      <li>• Immutable verification proof</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <FileUpload
                onFileUpload={(file, hash, ipfsHash) => 
                  handleFileUpload(showUploadModal, file, hash, ipfsHash)
                }
                accept=".pdf,.jpg,.jpeg,.png"
                maxSize={10}
                label="DNA Analysis Report"
              />
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowUploadModal(null)}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Verified Reports */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Shield className="h-6 w-6 text-green-500 mr-2" />
            Verified Reports ({verifiedBatches.length})
          </h2>
        </div>
        
        <div className="divide-y divide-gray-100">
          {verifiedBatches.map((batch) => (
            <div key={batch.id} className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex items-start space-x-4">
                  <img
                    src={batch.imageUrl}
                    alt={batch.plantName}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{batch.plantName}</h3>
                      <StatusBadge status={batch.status} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-600">
                      <p>Batch ID: {batch.id}</p>
                      <p>Verification Date: {batch.verificationDate ? new Date(batch.verificationDate).toLocaleDateString() : 'N/A'}</p>
                      <p>IPFS Hash: {batch.ipfsHash?.substring(0, 10)}...</p>
                      <p>Blockchain TX: {batch.blockchainTxHash?.substring(0, 10)}...</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors duration-200">
                    <FileText className="h-4 w-4" />
                    <span>View Report</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 transition-colors duration-200">
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-xl text-sm font-medium hover:bg-purple-100 transition-colors duration-200">
                    <Database className="h-4 w-4" />
                    <span>IPFS</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LabPortal;