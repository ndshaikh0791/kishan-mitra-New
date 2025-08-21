import react, { useState } from 'react';
import "./Register.css";
import { motion } from 'framer-motion';
import { ChevronRight, User, Phone, MapPin, Upload, Shield, Check } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    mobile: '',
    aadhar: '',
    state: '',
    district: '',
    village: '',
    landArea: '',
    accountNumber: '',
    ifsc: ''
  });

  const [step, setStep] = useState(1);
  const [uploadedDocs, setUploadedDocs] = useState({
    aadhar: null,
    passbook: null,
    photo: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (type, file) => {
    setUploadedDocs(prev => ({ ...prev, [type]: file }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50">
      {/* Header Section */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-orange-600 to-green-600 text-white p-4 shadow-lg"
      >
        <div className="max-w-6xl mx-auto flex items-center">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold">भारत सरकार</h1>
              <p className="text-sm opacity-90">कृषि एवं किसान कल्याण मंत्रालय</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto mt-6 px-4">
        <div className="flex items-center justify-between">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  ${step >= item ? 'bg-orange-600 text-white' : 'bg-gray-300 text-gray-600'}`}
              >
                {step > item ? <Check className="w-4 h-4" /> : item}
              </motion.div>
              {item < 3 && (
                <div className={`w-24 h-1 ${step > item ? 'bg-orange-600' : 'bg-gray-300'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span>व्यक्तिगत जानकारी</span>
          <span>दस्तावेज़ अपलोड</span>
          <span>समीक्षा</span>
        </div>
      </div>

      {/* Main Form */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-xl"
      >
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <User className="mr-2 text-orange-600" />
              व्यक्तिगत जानकारी
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  पूरा नाम (अंग्रेज़ी में) *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="जैसे: राम कुमार शर्मा"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  पिता/पति का नाम *
                </label>
                <input
                  type="text"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                  placeholder="पिता का नाम दर्ज करें"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  मोबाइल नंबर *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                    placeholder="10 अंकों का नंबर"
                    maxLength="10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  आधार नंबर *
                </label>
                <input
                  type="text"
                  name="aadhar"
                  value={formData.aadhar}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                  placeholder="12 अंकों का आधार नंबर"
                  maxLength="12"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  राज्य *
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">राज्य चुनें</option>
                  <option value="uttar-pradesh">उत्तर प्रदेश</option>
                  <option value="bihar">बिहार</option>
                  <option value="rajasthan">राजस्थान</option>
                  <option value="punjab">पंजाब</option>
                  <option value="haryana">हरियाणा</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  जिला *
                </label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500"
                  placeholder="जिले का नाम"
                />
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              className="mt-8 w-full md:w-auto px-8 py-3 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors flex items-center justify-center"
            >
              आगे बढ़ें <ChevronRight className="ml-2" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <Upload className="mr-2 text-orange-600" />
              आवश्यक दस्तावेज़ अपलोड करें
            </h2>

            <div className="space-y-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                <h3 className="font-medium text-gray-700 mb-3">आधार कार्ड *</h3>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={(e) => handleFileUpload('aadhar', e.target.files[0])}
                  className="w-full"
                />
                {uploadedDocs.aadhar && (
                  <p className="text-sm text-green-600 mt-2">✓ आधार कार्ड अपलोड हो गया है</p>
                )}
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                <h3 className="font-medium text-gray-700 mb-3">बैंक पासबुक (पहला पेज) *</h3>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={(e) => handleFileUpload('passbook', e.target.files[0])}
                  className="w-full"
                />
                {uploadedDocs.passbook && (
                  <p className="text-sm text-green-600 mt-2">✓ पासबुक अपलोड हो गई है</p>
                )}
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                <h3 className="font-medium text-gray-700 mb-3">पासपोर्ट साइज़ फोटो *</h3>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('photo', e.target.files[0])}
                  className="w-full"
                />
                {uploadedDocs.photo && (
                  <p className="text-sm text-green-600 mt-2">✓ फोटो अपलोड हो गई है</p>
                )}
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 border border-orange-600 text-orange-600 rounded-md hover:bg-orange-50 transition-colors"
              >
                पिछला
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-8 py-3 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors flex items-center"
              >
                समीक्षा करें <ChevronRight className="ml-2" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">समीक्षा करें और सबमिट करें</h2>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-4">आपकी जानकारी का सारांश</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div><strong>नाम:</strong> {formData.fullName}</div>
                <div><strong>पिता का नाम:</strong> {formData.fatherName}</div>
                <div><strong>मोबाइल:</strong> {formData.mobile}</div>
                <div><strong>आधार:</strong> {formData.aadhar}</div>
                <div><strong>राज्य:</strong> {formData.state}</div>
                <div><strong>जिला:</strong> {formData.district}</div>
              </div>
            </div>

            <div className="mt-6 p-4 border-l-4 border-green-500 bg-green-50">
              <p className="text-sm text-green-700">
                <Shield className="inline w-4 h-4 mr-2" />
                आपकी सभी जानकारी सुरक्षित रूप से सरकारी सर्वर पर संग्रहीत की जाएगी।
              </p>
            </div>

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 border border-orange-600 text-orange-600 rounded-md hover:bg-orange-50 transition-colors"
              >
                पिछला
              </button>
              <button className="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                पंजीकरण पूरा करें
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* Footer */}
      <div className="max-w-4xl mx-auto mt-8 p-4 text-center text-sm text-gray-600">
        <p>© 2025 भारत सरकार - कृषि एवं किसान कल्याण मंत्रालय</p>
        <p className="mt-1">सहायता के लिए: 1800-180-1551 | support@farmer.gov.in</p>
      </div>
    </div>
  );
};

export default Register;