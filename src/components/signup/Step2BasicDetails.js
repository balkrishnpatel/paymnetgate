






'use client';
import { useState } from 'react';
import { User, Mail, Building2, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Step2BasicDetails({ formData = {}, onComplete, onBack }) {
  const [details, setDetails] = useState({
    fullName: formData.fullName || '',
    emailAddress: formData.emailAddress || '',
    businessName: formData.businessName || ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    
    if (!details.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!details.emailAddress.trim()) {
      newErrors.emailAddress = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(details.emailAddress)) {
      newErrors.emailAddress = 'Enter a valid email address';
    }
    
    if (!details.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onComplete(details);
    }
  };

  const handleChange = (field, value) => {
    setDetails({ ...details, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-6">
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-1">
              Basic Details
            </h2>
            <p className="text-sm text-gray-500">Step 2 of 3</p>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={details.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                placeholder="Enter your full name"
                className={`w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                  errors.fullName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
            </div>
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="email"
                value={details.emailAddress}
                onChange={(e) => handleChange('emailAddress', e.target.value)}
                placeholder="your@email.com"
                className={`w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                  errors.emailAddress ? 'border-red-500' : 'border-gray-300'
                }`}
              />
            </div>
            {errors.emailAddress && (
              <p className="text-red-500 text-xs mt-1">{errors.emailAddress}</p>
            )}
          </div>

          {/* Business Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Business Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={details.businessName}
                onChange={(e) => handleChange('businessName', e.target.value)}
                placeholder="Enter your business name"
                className={`w-full pl-10 pr-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                  errors.businessName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
            </div>
            {errors.businessName && (
              <p className="text-red-500 text-xs mt-1">{errors.businessName}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onBack}
              className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <span>Continue</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-xs text-gray-500 mt-4">
          All information is securely stored
        </p>
      </div>
    </div>
  );
}










// 'use client';
// import { useState } from 'react';
// import { User, Mail, Building2, ArrowRight, ArrowLeft } from 'lucide-react';

// export default function Step2BasicDetails({ formData, onComplete, onBack }) {
//   const [details, setDetails] = useState({
//     fullName: formData.fullName || '',
//     emailAddress: formData.emailAddress || '',
//     businessName: formData.businessName || ''
//   });
//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     const newErrors = {};
    
//     if (!details.fullName.trim()) {
//       newErrors.fullName = 'पूरा नाम आवश्यक है';
//     }
    
//     if (!details.emailAddress.trim()) {
//       newErrors.emailAddress = 'ईमेल आवश्यक है';
//     } else if (!/\S+@\S+\.\S+/.test(details.emailAddress)) {
//       newErrors.emailAddress = 'वैध ईमेल पता दर्ज करें';
//     }
    
//     if (!details.businessName.trim()) {
//       newErrors.businessName = 'व्यवसाय का नाम आवश्यक है';
//     }
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = () => {
//     if (validate()) {
//       onComplete(details);
//     }
//   };

//   const handleChange = (field, value) => {
//     setDetails({ ...details, [field]: value });
//     if (errors[field]) {
//       setErrors({ ...errors, [field]: '' });
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div className="text-center mb-8">
//         <div className="inline-block p-4 bg-indigo-100 rounded-full mb-4">
//           <User className="w-12 h-12 text-indigo-600" />
//         </div>
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
//           बुनियादी विवरण
//         </h2>
//         <p className="text-gray-600 mt-2">Step 2 of 3</p>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           पूरा नाम <span className="text-red-500">*</span>
//         </label>
//         <div className="relative">
//           <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
//           <input
//             type="text"
//             value={details.fullName}
//             onChange={(e) => handleChange('fullName', e.target.value)}
//             placeholder="अपना पूरा नाम दर्ज करें"
//             className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
//               errors.fullName ? 'border-red-500' : 'border-gray-300'
//             }`}
//           />
//         </div>
//         {errors.fullName && (
//           <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
//         )}
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           ईमेल पता <span className="text-red-500">*</span>
//         </label>
//         <div className="relative">
//           <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
//           <input
//             type="email"
//             value={details.emailAddress}
//             onChange={(e) => handleChange('emailAddress', e.target.value)}
//             placeholder="your@email.com"
//             className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
//               errors.emailAddress ? 'border-red-500' : 'border-gray-300'
//             }`}
//           />
//         </div>
//         {errors.emailAddress && (
//           <p className="text-red-500 text-sm mt-1">{errors.emailAddress}</p>
//         )}
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           व्यवसाय का नाम <span className="text-red-500">*</span>
//         </label>
//         <div className="relative">
//           <Building2 className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
//           <input
//             type="text"
//             value={details.businessName}
//             onChange={(e) => handleChange('businessName', e.target.value)}
//             placeholder="अपने व्यवसाय का नाम दर्ज करें"
//             className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
//               errors.businessName ? 'border-red-500' : 'border-gray-300'
//             }`}
//           />
//         </div>
//         {errors.businessName && (
//           <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
//         )}
//       </div>

//       <div className="flex gap-4 pt-4">
//         <button
//           onClick={onBack}
//           className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-200 flex items-center justify-center gap-2"
//         >
//           <ArrowLeft className="w-5 h-5" />
//           पीछे जाएं
//         </button>
//         <button
//           onClick={handleSubmit}
//           className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 flex items-center justify-center gap-2 shadow-lg"
//         >
//           आगे बढ़ें
//           <ArrowRight className="w-5 h-5" />
//         </button>
//       </div>
//     </div>
//   );
// }