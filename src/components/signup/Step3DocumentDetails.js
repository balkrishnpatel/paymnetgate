// ==================== src/components/signup/Step3DocumentDetails.js (English) ====================

'use client';
import { useState } from 'react';
import { FileText, Upload, ArrowRight, ArrowLeft, CreditCard } from 'lucide-react';
import apiService from '@/services/apiService';

export default function Step3DocumentDetails({ formData = {}, onComplete, onBack }) {
  const [documents, setDocuments] = useState({
    aadhaarCardNumber: formData.aadhaarCardNumber || '',
    aadhaarCardImage: null,
    panCardNumber: formData.panCardNumber || '',
    panCardImage: null,
    gstNumber: formData.gstNumber || ''
  });
  const [previews, setPreviews] = useState({
    aadhaar: null,
    pan: null
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleFileChange = (field, file) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews({
          ...previews,
          [field === 'aadhaarCardImage' ? 'aadhaar' : 'pan']: reader.result
        });
      };
      reader.readAsDataURL(file);
      setDocuments({ ...documents, [field]: file });
      if (errors[field]) {
        setErrors({ ...errors, [field]: '' });
      }
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!documents.aadhaarCardNumber || documents.aadhaarCardNumber.length !== 12) {
      newErrors.aadhaarCardNumber = 'Enter 12-digit Aadhaar number';
    }
    
    if (!documents.aadhaarCardImage) {
      newErrors.aadhaarCardImage = 'Upload Aadhaar card photo';
    }
    
    if (!documents.panCardNumber || documents.panCardNumber.length !== 10) {
      newErrors.panCardNumber = 'Enter 10-character PAN number';
    }
    
    if (!documents.panCardImage) {
      newErrors.panCardImage = 'Upload PAN card photo';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    
    setLoading(true);
    setErrors({});
    
    // Use mobileId from formData (passed from Step 1)
    const mobileIdToUse = formData.mobileId || 1;
    
    const clientData = {
      mobileId: mobileIdToUse,
      fullName: formData.fullName,
      emailAddress: formData.emailAddress,
      businessName: formData.businessName,
      aadhaarCardNumber: documents.aadhaarCardNumber,
      aadhaarCardImage: documents.aadhaarCardImage,
      panCardNumber: documents.panCardNumber,
      panCardImage: documents.panCardImage,
      gstNumber: documents.gstNumber || ''
    };
    
    console.log('=== Final Form Data Being Sent ===');
    console.log('Mobile ID:', clientData.mobileId);
    console.log('Full Name:', clientData.fullName);
    console.log('Email Address:', clientData.emailAddress);
    console.log('Business Name:', clientData.businessName);
    console.log('Aadhaar Number:', clientData.aadhaarCardNumber);
    console.log('Aadhaar Image:', clientData.aadhaarCardImage ? clientData.aadhaarCardImage.name : 'Not uploaded');
    console.log('PAN Number:', clientData.panCardNumber);
    console.log('PAN Image:', clientData.panCardImage ? clientData.panCardImage.name : 'Not uploaded');
    console.log('GST Number:', clientData.gstNumber || 'Not provided');
    console.log('==================================');
    
    try {
      const result = await apiService.addClientDetails(clientData);
      
      console.log('=== API Response ===');
      console.log('Success:', result.success);
      console.log('Message:', result.message);
      console.log('Response Data:', result.data);
      console.log('===================');
      
      if (result.success) {
        // IMPORTANT: Pass the complete result data to parent
        onComplete(result.data || clientData);
      } else {
        setErrors({ submit: result.message || 'Failed to add details' });
      }
    } catch (err) {
      console.error('Submit Error:', err);
      setErrors({ submit: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-indigo-100 rounded-full mb-4">
          <CreditCard className="w-12 h-12 text-indigo-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Document Details
        </h2>
        <p className="text-gray-600 mt-2">Step 3 of 3</p>
        {formData.mobileId && (
          <p className="text-xs text-green-600 mt-1">
            Mobile ID: {formData.mobileId}
          </p>
        )}
      </div>

      {errors.submit && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded">
          <p className="text-sm">{errors.submit}</p>
        </div>
      )}

      {/* Aadhaar Card */}
      <div className="border-2 border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Aadhaar Card
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Aadhaar Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={documents.aadhaarCardNumber}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 12);
                setDocuments({ ...documents, aadhaarCardNumber: value });
                if (errors.aadhaarCardNumber) setErrors({ ...errors, aadhaarCardNumber: '' });
              }}
              placeholder="Enter 12-digit Aadhaar number"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                errors.aadhaarCardNumber ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.aadhaarCardNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.aadhaarCardNumber}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Aadhaar Card Photo <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-4">
              <label className="flex-1 cursor-pointer">
                <div className={`border-2 border-dashed rounded-lg p-4 text-center hover:border-indigo-500 transition ${
                  errors.aadhaarCardImage ? 'border-red-500' : 'border-gray-300'
                }`}>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {documents.aadhaarCardImage ? documents.aadhaarCardImage.name : 'Choose file'}
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange('aadhaarCardImage', e.target.files[0])}
                  className="hidden"
                />
              </label>
              {previews.aadhaar && (
                <img src={previews.aadhaar} alt="Aadhaar" className="w-20 h-20 object-cover rounded" />
              )}
            </div>
            {errors.aadhaarCardImage && (
              <p className="text-red-500 text-sm mt-1">{errors.aadhaarCardImage}</p>
            )}
          </div>
        </div>
      </div>

      {/* PAN Card */}
      <div className="border-2 border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <CreditCard className="w-5 h-5" />
          PAN Card
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              PAN Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={documents.panCardNumber}
              onChange={(e) => {
                const value = e.target.value.toUpperCase().slice(0, 10);
                setDocuments({ ...documents, panCardNumber: value });
                if (errors.panCardNumber) setErrors({ ...errors, panCardNumber: '' });
              }}
              placeholder="Enter 10-character PAN number"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
                errors.panCardNumber ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.panCardNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.panCardNumber}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              PAN Card Photo <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-4">
              <label className="flex-1 cursor-pointer">
                <div className={`border-2 border-dashed rounded-lg p-4 text-center hover:border-indigo-500 transition ${
                  errors.panCardImage ? 'border-red-500' : 'border-gray-300'
                }`}>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {documents.panCardImage ? documents.panCardImage.name : 'Choose file'}
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange('panCardImage', e.target.files[0])}
                  className="hidden"
                />
              </label>
              {previews.pan && (
                <img src={previews.pan} alt="PAN" className="w-20 h-20 object-cover rounded" />
              )}
            </div>
            {errors.panCardImage && (
              <p className="text-red-500 text-sm mt-1">{errors.panCardImage}</p>
            )}
          </div>
        </div>
      </div>

      {/* GST Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          GST Number <span className="text-gray-400">(Optional)</span>
        </label>
        <input
          type="text"
          value={documents.gstNumber}
          onChange={(e) => setDocuments({ ...documents, gstNumber: e.target.value.toUpperCase() })}
          placeholder="Enter GST number"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          onClick={onBack}
          disabled={loading}
          className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 disabled:bg-gray-400 flex items-center justify-center gap-2 shadow-lg"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
              Submitting...
            </>
          ) : (
            <>
              Complete
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}






// 'use client';
// import { useState } from 'react';
// import { FileText, Upload, ArrowRight, ArrowLeft, CreditCard } from 'lucide-react';
// import apiService from '@/services/apiService';

// export default function Step3DocumentDetails({ formData, onComplete, onBack }) {
//   const [documents, setDocuments] = useState({
//     aadhaarCardNumber: formData.aadhaarCardNumber || '',
//     aadhaarCardImage: null,
//     panCardNumber: formData.panCardNumber || '',
//     panCardImage: null,
//     gstNumber: formData.gstNumber || ''
//   });
//   const [previews, setPreviews] = useState({
//     aadhaar: null,
//     pan: null
//   });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const handleFileChange = (field, file) => {
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setPreviews({
//           ...previews,
//           [field === 'aadhaarCardImage' ? 'aadhaar' : 'pan']: reader.result
//         });
//       };
//       reader.readAsDataURL(file);
//       setDocuments({ ...documents, [field]: file });
//       if (errors[field]) {
//         setErrors({ ...errors, [field]: '' });
//       }
//     }
//   };

//   const validate = () => {
//     const newErrors = {};
    
//     if (!documents.aadhaarCardNumber || documents.aadhaarCardNumber.length !== 12) {
//       newErrors.aadhaarCardNumber = '12 अंकों का आधार नंबर दर्ज करें';
//     }
    
//     if (!documents.aadhaarCardImage) {
//       newErrors.aadhaarCardImage = 'आधार कार्ड की फोटो अपलोड करें';
//     }
    
//     if (!documents.panCardNumber || documents.panCardNumber.length !== 10) {
//       newErrors.panCardNumber = '10 अक्षरों का PAN नंबर दर्ज करें';
//     }
    
//     if (!documents.panCardImage) {
//       newErrors.panCardImage = 'PAN कार्ड की फोटो अपलोड करें';
//     }
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async () => {
//     if (!validate()) return;
    
//     setLoading(true);
//     setErrors({});
    
//     try {
//       const clientData = {
//         mobileId: formData.mobileId || 1,
//         fullName: formData.fullName,
//         emailAddress: formData.emailAddress,
//         businessName: formData.businessName,
//         aadhaarCardNumber: documents.aadhaarCardNumber,
//         aadhaarCardImage: documents.aadhaarCardImage,
//         panCardNumber: documents.panCardNumber,
//         panCardImage: documents.panCardImage,
//         gstNumber: documents.gstNumber
//       };
      
//       const result = await apiService.addClientDetails(clientData);
      
//       if (result.success) {
//         onComplete(result.data);
//       } else {
//         setErrors({ submit: result.message || 'विवरण जोड़ने में विफल' });
//       }
//     } catch (err) {
//       setErrors({ submit: 'नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div className="text-center mb-8">
//         <div className="inline-block p-4 bg-indigo-100 rounded-full mb-4">
//           <CreditCard className="w-12 h-12 text-indigo-600" />
//         </div>
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
//           दस्तावेज़ विवरण
//         </h2>
//         <p className="text-gray-600 mt-2">Step 3 of 3</p>
//       </div>

//       {errors.submit && (
//         <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded">
//           <p className="text-sm">{errors.submit}</p>
//         </div>
//       )}

//       {/* Aadhaar Card */}
//       <div className="border-2 border-gray-200 rounded-lg p-4">
//         <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
//           <FileText className="w-5 h-5" />
//           आधार कार्ड
//         </h3>
        
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               आधार नंबर <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               value={documents.aadhaarCardNumber}
//               onChange={(e) => {
//                 const value = e.target.value.replace(/\D/g, '').slice(0, 12);
//                 setDocuments({ ...documents, aadhaarCardNumber: value });
//                 if (errors.aadhaarCardNumber) setErrors({ ...errors, aadhaarCardNumber: '' });
//               }}
//               placeholder="12 अंकों का आधार नंबर"
//               className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
//                 errors.aadhaarCardNumber ? 'border-red-500' : 'border-gray-300'
//               }`}
//             />
//             {errors.aadhaarCardNumber && (
//               <p className="text-red-500 text-sm mt-1">{errors.aadhaarCardNumber}</p>
//             )}
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               आधार कार्ड फोटो <span className="text-red-500">*</span>
//             </label>
//             <div className="flex items-center gap-4">
//               <label className="flex-1 cursor-pointer">
//                 <div className={`border-2 border-dashed rounded-lg p-4 text-center hover:border-indigo-500 transition ${
//                   errors.aadhaarCardImage ? 'border-red-500' : 'border-gray-300'
//                 }`}>
//                   <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                   <p className="text-sm text-gray-600">
//                     {documents.aadhaarCardImage ? documents.aadhaarCardImage.name : 'फाइल चुनें'}
//                   </p>
//                 </div>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => handleFileChange('aadhaarCardImage', e.target.files[0])}
//                   className="hidden"
//                 />
//               </label>
//               {previews.aadhaar && (
//                 <img src={previews.aadhaar} alt="Aadhaar" className="w-20 h-20 object-cover rounded" />
//               )}
//             </div>
//             {errors.aadhaarCardImage && (
//               <p className="text-red-500 text-sm mt-1">{errors.aadhaarCardImage}</p>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* PAN Card */}
//       <div className="border-2 border-gray-200 rounded-lg p-4">
//         <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
//           <CreditCard className="w-5 h-5" />
//           PAN कार्ड
//         </h3>
        
//         <div className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               PAN नंबर <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               value={documents.panCardNumber}
//               onChange={(e) => {
//                 const value = e.target.value.toUpperCase().slice(0, 10);
//                 setDocuments({ ...documents, panCardNumber: value });
//                 if (errors.panCardNumber) setErrors({ ...errors, panCardNumber: '' });
//               }}
//               placeholder="10 अक्षरों का PAN नंबर"
//               className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${
//                 errors.panCardNumber ? 'border-red-500' : 'border-gray-300'
//               }`}
//             />
//             {errors.panCardNumber && (
//               <p className="text-red-500 text-sm mt-1">{errors.panCardNumber}</p>
//             )}
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               PAN कार्ड फोटो <span className="text-red-500">*</span>
//             </label>
//             <div className="flex items-center gap-4">
//               <label className="flex-1 cursor-pointer">
//                 <div className={`border-2 border-dashed rounded-lg p-4 text-center hover:border-indigo-500 transition ${
//                   errors.panCardImage ? 'border-red-500' : 'border-gray-300'
//                 }`}>
//                   <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                   <p className="text-sm text-gray-600">
//                     {documents.panCardImage ? documents.panCardImage.name : 'फाइल चुनें'}
//                   </p>
//                 </div>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={(e) => handleFileChange('panCardImage', e.target.files[0])}
//                   className="hidden"
//                 />
//               </label>
//               {previews.pan && (
//                 <img src={previews.pan} alt="PAN" className="w-20 h-20 object-cover rounded" />
//               )}
//             </div>
//             {errors.panCardImage && (
//               <p className="text-red-500 text-sm mt-1">{errors.panCardImage}</p>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* GST Number (Optional) */}
//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           GST नंबर (वैकल्पिक)
//         </label>
//         <input
//           type="text"
//           value={documents.gstNumber}
//           onChange={(e) => setDocuments({ ...documents, gstNumber: e.target.value.toUpperCase() })}
//           placeholder="GST नंबर दर्ज करें"
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
//         />
//       </div>

//       <div className="flex gap-4 pt-4">
//         <button
//           onClick={onBack}
//           disabled={loading}
//           className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
//         >
//           <ArrowLeft className="w-5 h-5" />
//           पीछे जाएं
//         </button>
//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 disabled:bg-gray-400 flex items-center justify-center gap-2 shadow-lg"
//         >
//           {loading ? (
//             <>
//               <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
//               सबमिट हो रहा है...
//             </>
//           ) : (
//             <>
//               पूरा करें
//               <ArrowRight className="w-5 h-5" />
//             </>
//           )}
//         </button>
//       </div>
//     </div>
//   );
// }

