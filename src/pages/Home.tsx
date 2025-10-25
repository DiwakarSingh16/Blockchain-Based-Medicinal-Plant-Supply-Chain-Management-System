import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  FlaskConical, 
  Building2, 
  QrCode,
  Shield,
  Leaf,
  TrendingUp,
  Users,
  MapPin,
  CheckCircle
} from 'lucide-react';

const Home: React.FC = () => {
  const portals = [
    {
      title: 'Collector Portal',
      description: 'Register medicinal plant batches, upload photos, and track payments',
      icon: Package,
      link: '/collector',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50 hover:bg-green-100'
    },
    {
      title: 'Lab Portal',
      description: 'DNA testing, verification, and IPFS document storage',
      icon: FlaskConical,
      link: '/lab',
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100'
    },
    {
      title: 'B2B Dashboard',
      description: 'Source authentic plants with blockchain verification',
      icon: Building2,
      link: '/b2b',
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100'
    },
    {
      title: 'Consumer Portal',
      description: 'Scan QR codes to verify product authenticity',
      icon: QrCode,
      link: '/consumer',
      color: 'from-orange-500 to-red-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100'
    }
  ];

  const stats = [
    { label: 'Verified Batches', value: '2,847', icon: CheckCircle },
    { label: 'Active Collectors', value: '456', icon: Users },
    { label: 'Partner Labs', value: '23', icon: FlaskConical },
    { label: 'B2B Buyers', value: '89', icon: Building2 }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="bg-gradient-to-r from-green-600 to-blue-600 p-3 rounded-2xl">
            <Leaf className="h-12 w-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
          ArogyaChain
        </h1>
        
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Blockchain-powered medicinal plant supply chain ensuring authenticity, 
          traceability, and fair compensation from farm to pharmacy
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-green-100">
            <Shield className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-gray-700">DNA Verified</span>
          </div>
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-blue-100">
            <MapPin className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">GPS Tracked</span>
          </div>
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-purple-100">
            <TrendingUp className="h-5 w-5 text-purple-600" />
            <span className="text-sm font-medium text-gray-700">Blockchain Secured</span>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </div>
                <Icon className="h-8 w-8 text-green-600" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Portals Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {portals.map((portal, index) => {
          const Icon = portal.icon;
          return (
            <Link
              key={index}
              to={portal.link}
              className="group"
            >
              <div className={`${portal.bgColor} p-6 rounded-2xl border border-gray-100 transition-all duration-300 group-hover:shadow-lg group-hover:scale-105`}>
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${portal.color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700">
                      {portal.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">
                      {portal.description}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Features Section */}
      <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Complete Supply Chain Transparency
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From collection to consumer, every step is verified and recorded on the blockchain
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
              <Package className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold">Collection & AI ID</h3>
            <p className="text-gray-600 text-sm">
              Collectors register batches with GPS location, photos, and AI-powered plant identification
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto">
              <FlaskConical className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold">Lab Verification</h3>
            <p className="text-gray-600 text-sm">
              DNA testing and reports stored securely on IPFS with blockchain hashes for immutable proof
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold">Consumer Trust</h3>
            <p className="text-gray-600 text-sm">
              QR codes on final products allow consumers to verify the complete journey and authenticity
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;