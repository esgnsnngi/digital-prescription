import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, AlertCircle, Download, Eye, X } from 'lucide-react';
import { getCurrentUser } from '../utils/auth';
import { getPatientByUHID, getRecordsByUHID } from '../utils/db';
import type { Patient, Record } from '../utils/db';

const PatientDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [records, setRecords] = useState<Record[]>([]);
  const [error, setError] = useState('');
  const [previewData, setPreviewData] = useState<{
    title: string;
    type: 'pdf' | 'image';
    data: string;
  } | null>(null);

  useEffect(() => {
    const loadPatientData = async () => {
      const user = getCurrentUser();
      if (!user || user.role !== 'patient') {
        navigate('/login');
        return;
      }

      try {
        const patientData = await getPatientByUHID(user.uhid);
        if (!patientData) {
          throw new Error('Patient data not found');
        }
        setPatient(patientData);

        const patientRecords = await getRecordsByUHID(user.uhid);
        setRecords(patientRecords);
      } catch (err) {
        setError('Failed to load patient data');
      }
    };

    loadPatientData();
  }, [navigate]);

  const handlePreview = (record: Record) => {
    setPreviewData({
      title: record.title,
      type: record.type === 'pdf' ? 'pdf' : 'image',
      data: record.data
    });
  };

  const handleDownload = (record: Record) => {
    const link = document.createElement('a');
    if (record.type === 'pdf') {
      const binaryData = atob(record.data.split(',')[1]);
      const array = new Uint8Array(binaryData.length);
      for (let i = 0; i < binaryData.length; i++) {
        array[i] = binaryData.charCodeAt(i);
      }
      const blob = new Blob([array], { type: 'application/pdf' });
      link.href = URL.createObjectURL(blob);
      link.download = `${record.title}.pdf`;
    } else {
      link.href = record.data;
      link.download = `${record.title}.${record.data.split(';')[0].split('/')[1]}`;
    }
    link.click();
    URL.revokeObjectURL(link.href);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-red-900/50 border border-red-500 rounded-lg p-4 text-red-200 flex items-center">
            <AlertCircle className="mr-2" size={20} />
            <span>{error}</span>
          </div>
        </div>
      </div>
    );
  }

  if (!patient) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Patient Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400">Name</p>
              <p className="text-white font-medium">{patient.name}</p>
            </div>
            <div>
              <p className="text-gray-400">UHID</p>
              <p className="text-white font-medium">{patient.uhid}</p>
            </div>
            <div>
              <p className="text-gray-400">Age</p>
              <p className="text-white font-medium">{patient.age} years</p>
            </div>
            <div>
              <p className="text-gray-400">Gender</p>
              <p className="text-white font-medium">{patient.gender}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Medical Records</h2>
          {records.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No medical records found</p>
          ) : (
            <div className="space-y-4">
              {records.map((record, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <FileText className="text-purple-400" size={24} />
                    <div>
                      <h4 className="text-white font-medium">{record.title}</h4>
                      <p className="text-gray-400">
                        {new Date(record.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePreview(record)}
                      className="text-purple-400 hover:text-purple-300 p-2 rounded-full hover:bg-gray-500"
                      title="Preview"
                    >
                      <Eye size={20} />
                    </button>
                    <button
                      onClick={() => handleDownload(record)}
                      className="text-purple-400 hover:text-purple-300 p-2 rounded-full hover:bg-gray-500"
                      title="Download"
                    >
                      <Download size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {previewData && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <h3 className="text-xl font-semibold text-white">{previewData.title}</h3>
                <button
                  onClick={() => setPreviewData(null)}
                  className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-gray-700"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-auto p-4">
                {previewData.type === 'pdf' ? (
                  <iframe
                    src={previewData.data}
                    className="w-full h-full min-h-[60vh] rounded-lg"
                    title="PDF Preview"
                  />
                ) : (
                  <img
                    src={previewData.data}
                    alt={previewData.title}
                    className="max-w-full h-auto mx-auto rounded-lg"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;