// 'use client';
// import { useState } from 'react';
// import { Phone, ArrowRight } from 'lucide-react';
// import apiService from '@/services/apiService';
// import { authUtils } from '@/utils/auth';

// export default function Step1MobileVerification({ formData, onComplete }) {
//   const [mobileNumber, setMobileNumber] = useState(formData.mobileNumber || '');
//   const [otp, setOtp] = useState('');
//   const [otpSent, setOtpSent] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSendOtp = async () => {
//     if (mobileNumber.length !== 10) {
//       setError('कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें');
//       return;
//     }
    
//     setLoading(true);
//     setError('');
    
//     try {
//       const result = await apiService.sendOtp(mobileNumber);
//       if (result.success) {
//         setOtpSent(true);
//         authUtils.setMobileNumber(mobileNumber);
//       } else {
//         setError(result.message || 'OTP भेजने में विफल');
//       }
//     } catch (err) {
//       setError('नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerifyOtp = async () => {
//     if (otp.length !== 6) {
//       setError('कृपया 6 अंकों का वैध OTP दर्ज करें');
//       return;
//     }
    
//     setLoading(true);
//     setError('');
    
//     try {
//       const result = await apiService.verifyOtp(mobileNumber, otp);
//       if (result.success) {
//         onComplete({ 
//           mobileNumber,
//           mobileId: result.data?.mobileId || 1 // Use mobileId from response
//         });
//       } else {
//         setError(result.message || 'अमान्य OTP');
//       }
//     } catch (err) {
//       setError('नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-6">
//       <div className="text-center mb-8">
//         <div className="inline-block p-4 bg-indigo-100 rounded-full mb-4">
//           <Phone className="w-12 h-12 text-indigo-600" />
//         </div>
//         <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
//           मोबाइल नंबर सत्यापन
//         </h2>
//         <p className="text-gray-600 mt-2">Step 1 of 3</p>
//       </div>

//       {error && (
//         <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded">
//           <p className="text-sm">{error}</p>
//         </div>
//       )}

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">
//           मोबाइल नंबर <span className="text-red-500">*</span>
//         </label>
//         <input
//           type="tel"
//           value={mobileNumber}
//           onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
//           placeholder="10 अंकों का मोबाइल नंबर दर्ज करें"
//           disabled={otpSent}
//           className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100 text-lg"
//         />
//       </div>

//       {otpSent && (
//         <div className="animate-fadeIn">
//           <label className="block text-sm font-medium text-gray-700 mb-2">
//             OTP दर्ज करें <span className="text-red-500">*</span>
//           </label>
//           <input
//             type="text"
//             value={otp}
//             onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
//             placeholder="6 अंकों का OTP दर्ज करें"
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg tracking-widest"
//             autoFocus
//           />
//           <p className="text-sm text-gray-500 mt-2">
//             OTP आपके मोबाइल नंबर {mobileNumber} पर भेजा गया है
//           </p>
//         </div>
//       )}

//       <button
//         onClick={otpSent ? handleVerifyOtp : handleSendOtp}
//         disabled={loading}
//         className="w-full bg-indigo-600 text-white py-3 md:py-4 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
//       >
//         {loading ? (
//           <>
//             <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
//             कृपया प्रतीक्षा करें...
//           </>
//         ) : (
//           <>
//             {otpSent ? 'OTP सत्यापित करें' : 'OTP भेजें'}
//             <ArrowRight className="w-5 h-5" />
//           </>
//         )}
//       </button>

//       {otpSent && (
//         <button
//           onClick={() => {
//             setOtpSent(false);
//             setOtp('');
//             setError('');
//           }}
//           className="w-full text-indigo-600 py-2 text-sm hover:underline font-medium"
//         >
//           नंबर बदलें
//         </button>
//       )}
//     </div>
//   );
// }








'use client';
import { useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import apiService from '@/services/apiService';
import { authUtils } from '@/utils/auth';

export default function Step1MobileVerification({ formData, onComplete }) {
  const [mobileNumber, setMobileNumber] = useState(formData.mobileNumber || '');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    if (mobileNumber.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const result = await apiService.sendOtp(mobileNumber);
      if (result.success) {
        setOtpSent(true);
        authUtils.setMobileNumber(mobileNumber);
      } else {
        setError(result.message || 'Failed to send OTP');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const result = await apiService.verifyOtp(mobileNumber, otp);
      if (result.success) {
        onComplete({ 
          mobileNumber,
         
          mobileId: result.data?.mobileId || 1 // Use mobileId from response
        });
      } else {
        setError(result.message || 'Invalid OTP');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-indigo-100 rounded-full mb-4">
          <Phone className="w-12 h-12 text-indigo-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Mobile Number Verification
        </h2>
        <p className="text-gray-600 mt-2">Step 1 of 3</p>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded">
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mobile Number <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
          placeholder="Enter 10-digit mobile number"
          disabled={otpSent}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100 text-lg"
        />
      </div>

      {otpSent && (
        <div className="animate-fadeIn">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Enter OTP <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Enter 6-digit OTP"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg tracking-widest"
            autoFocus
          />
          <p className="text-sm text-gray-500 mt-2">
            OTP has been sent to your mobile number {mobileNumber}
          </p>
        </div>
      )}

      <button
        onClick={otpSent ? handleVerifyOtp : handleSendOtp}
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3 md:py-4 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
            Please wait...
          </>
        ) : (
          <>
            {otpSent ? 'Verify OTP' : 'Send OTP'}
            <ArrowRight className="w-5 h-5" />
          </>
        )}
      </button>

      {otpSent && (
        <button
          onClick={() => {
            setOtpSent(false);
            setOtp('');
            setError('');
          }}
          className="w-full text-indigo-600 py-2 text-sm hover:underline font-medium"
        >
          Change Number
        </button>
      )}
    </div>
  );
}
