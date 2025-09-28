import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, FileText, Database } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-blue-500 to-blue-700 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Welcome to Digital Prescription</h1>
          <p className="text-xl mb-8">Accelerating India's Healthcare Digitization</p>
          <Link to="/signup" className="bg-white text-blue-600 px-6 py-3 rounded-full text-lg font-semibold hover:bg-blue-100 transition duration-300">Get Started</Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white text-blue-600 rounded-lg p-6 shadow-lg transform hover:scale-105 transition duration-300">
            <Mic size={48} className="mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Voice Input Search</h3>
            <p className="text-gray-700">Quickly search medicines using voice commands for faster prescription writing.</p>
          </div>
          <div className="bg-white text-blue-600 rounded-lg p-6 shadow-lg transform hover:scale-105 transition duration-300">
            <FileText size={48} className="mb-4" />
            <h3 className="text-2xl font-semibold mb-2">UHID Integration</h3>
            <p className="text-gray-700">Seamlessly link prescriptions with Unique Health ID for better patient tracking.</p>
          </div>
          <div className="bg-white text-blue-600 rounded-lg p-6 shadow-lg transform hover:scale-105 transition duration-300">
            <Database size={48} className="mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Digitized Prescription Storage</h3>
            <p className="text-gray-700">Securely store and access patient prescriptions anytime, anywhere.</p>
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Healthcare?</h2>
          <p className="text-xl mb-8">Join Digital Prescription and be part of India's digital health revolution.</p>
          <Link to="/about" className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300">Learn More</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;