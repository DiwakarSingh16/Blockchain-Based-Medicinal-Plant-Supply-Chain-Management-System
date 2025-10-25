import { useState, useEffect } from 'react';
import { Batch } from '../types';

const mockBatches: Batch[] = [
  {
    id: 'BTH001',
    plantName: 'Sarpagandha',
    collectorName: 'Ravi Kumar',
    collectorPhone: '+91-9876543210',
    location: {
      latitude: 28.6139,
      longitude: 77.2090,
      address: 'Haridwar, Uttarakhand'
    },
    weight: 15.5,
    imageUrl: 'https://images.pexels.com/photos/4750274/pexels-photo-4750274.jpeg?auto=compress&cs=tinysrgb&w=400',
    qrCode: 'QR_BTH001_2024',
    status: 'verified',
    createdAt: '2024-01-15T10:30:00Z',
    verificationDate: '2024-01-18T14:20:00Z',
    dnaReportHash: '0x1a2b3c4d5e6f7g8h9i0j',
    ipfsHash: 'QmX1Y2Z3A4B5C6D7E8F9G0H',
    blockchainTxHash: '0xabcdef123456789',
    aiConfidence: 95.6,
    plantSpecies: 'Rauvolfia serpentina'
  },
  {
    id: 'BTH002',
    plantName: 'Ashwagandha',
    collectorName: 'Priya Sharma',
    collectorPhone: '+91-9876543211',
    location: {
      latitude: 11.0168,
      longitude: 76.9558,
      address: 'Coimbatore, Tamil Nadu'
    },
    weight: 25.0,
    imageUrl: 'https://images.pexels.com/photos/6146968/pexels-photo-6146968.jpeg?auto=compress&cs=tinysrgb&w=400',
    qrCode: 'QR_BTH002_2024',
    status: 'at-lab',
    createdAt: '2024-01-16T08:15:00Z',
    aiConfidence: 98.2,
    plantSpecies: 'Withania somnifera'
  },
  {
    id: 'BTH003',
    plantName: 'Turmeric',
    collectorName: 'Suresh Patel',
    collectorPhone: '+91-9876543212',
    location: {
      latitude: 23.0225,
      longitude: 72.5714,
      address: 'Ahmedabad, Gujarat'
    },
    weight: 8.2,
    imageUrl: 'https://images.pexels.com/photos/4198015/pexels-photo-4198015.jpeg?auto=compress&cs=tinysrgb&w=400',
    qrCode: 'QR_BTH003_2024',
    status: 'collected',
    createdAt: '2024-01-17T12:45:00Z',
    aiConfidence: 92.8,
    plantSpecies: 'Curcuma longa'
  },
  {
    id: 'BTH004',
    plantName: 'Brahmi',
    collectorName: 'Meera Devi',
    collectorPhone: '+91-9876543213',
    location: {
      latitude: 26.9124,
      longitude: 75.7873,
      address: 'Jaipur, Rajasthan'
    },
    weight: 12.3,
    imageUrl: 'https://images.pexels.com/photos/7656745/pexels-photo-7656745.jpeg?auto=compress&cs=tinysrgb&w=400',
    qrCode: 'QR_BTH004_2024',
    status: 'in-transit',
    createdAt: '2024-01-18T09:30:00Z',
    aiConfidence: 94.1,
    plantSpecies: 'Bacopa monnieri'
  },
  {
    id: 'BTH005',
    plantName: 'Neem',
    collectorName: 'Rajesh Singh',
    collectorPhone: '+91-9876543214',
    location: {
      latitude: 21.1458,
      longitude: 79.0882,
      address: 'Nagpur, Maharashtra'
    },
    weight: 18.7,
    imageUrl: 'https://images.pexels.com/photos/6146968/pexels-photo-6146968.jpeg?auto=compress&cs=tinysrgb&w=400',
    qrCode: 'QR_BTH005_2024',
    status: 'collected',
    createdAt: '2024-01-19T11:15:00Z',
    aiConfidence: 96.8,
    plantSpecies: 'Azadirachta indica'
  }
];

export const useBatches = () => {
  const [batches, setBatches] = useState<Batch[]>(mockBatches);
  const [loading, setLoading] = useState(false);

  const addBatch = (batch: Omit<Batch, 'id' | 'createdAt'>) => {
    const newBatch: Batch = {
      ...batch,
      id: `BTH${String(batches.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString()
    };
    setBatches(prev => [...prev, newBatch]);
    return newBatch;
  };

  const updateBatchStatus = (id: string, status: Batch['status'], additionalData?: Partial<Batch>) => {
    setBatches(prev => 
      prev.map(batch => 
        batch.id === id 
          ? { ...batch, status, ...additionalData }
          : batch
      )
    );
  };

  const getBatchById = (id: string) => {
    return batches.find(batch => batch.id === id);
  };

  return {
    batches,
    loading,
    addBatch,
    updateBatchStatus,
    getBatchById
  };
};