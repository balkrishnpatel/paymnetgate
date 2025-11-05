'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Step1MobileVerification from '@/components/signup/Step1MobileVerification';
import Step2BasicDetails from '@/components/signup/Step2BasicDetails';
import Step3DocumentDetails from '@/components/signup/Step3DocumentDetails';
import { authUtils } from '@/utils/auth';

export default function SignupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    mobileNumber: '',
    mobileId: null,
    fullName: '',
    emailAddress: '',
    businessName: '',
    aadhaarCardNumber: '',
    aadhaarCardImage: null,
    panCardNumber: '',
    panCardImage: null,
    gstNumber: ''
  });

  const handleStepComplete = (data) => {
    setFormData({ ...formData, ...data });
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSignupComplete = (clientData) => {
    // Save authentication data
    authUtils.setToken('authenticated'); // Replace with actual token from API
    authUtils.setUser({
      clientId: clientData.clientId,
      fullName: clientData.fullName,
      email: clientData.emailAddress,
      businessName: clientData.businessName
    });
    authUtils.setClientId(clientData.clientId);
    
    // Redirect to dashboard
    router.push('/dashboard');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1MobileVerification
            formData={formData}
            onComplete={handleStepComplete}
          />
        );
      case 2:
        return (
          <Step2BasicDetails
            formData={formData}
            onComplete={handleStepComplete}
            onBack={() => setCurrentStep(1)}
          />
        );
      case 3:
        return (
          <Step3DocumentDetails
            formData={formData}
            onComplete={handleSignupComplete}
            onBack={() => setCurrentStep(2)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`flex-1 h-2 rounded-full mx-1 transition-all duration-300 ${
                  step <= currentStep ? 'bg-indigo-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            <span className={currentStep >= 1 ? 'font-semibold text-indigo-600' : ''}>
              Mobile Verify
            </span>
            <span className={currentStep >= 2 ? 'font-semibold text-indigo-600' : ''}>
              Basic Details
            </span>
            <span className={currentStep >= 3 ? 'font-semibold text-indigo-600' : ''}>
              Documents
            </span>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-10">
          {renderStep()}
        </div>
      </div>
    </div>
  );
}













// 'use client';
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { Shield, Check } from 'lucide-react';
// import Step1MobileVerification from '@/components/signup/Step1MobileVerification';
// import Step2BasicDetails from '@/components/signup/Step2BasicDetails';
// import Step3DocumentDetails from '@/components/signup/Step3DocumentDetails';
// import { authUtils } from '@/utils/auth';

// export default function SignupPage() {
//   const router = useRouter();
//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState({
//     mobileNumber: '',
//     mobileId: null,
//     fullName: '',
//     emailAddress: '',
//     businessName: '',
//     aadhaarCardNumber: '',
//     aadhaarCardImage: null,
//     panCardNumber: '',
//     panCardImage: null,
//     gstNumber: ''
//   });

//   const handleStepComplete = (data) => {
//     setFormData({ ...formData, ...data });
//     if (currentStep < 3) {
//       setCurrentStep(currentStep + 1);
//     }
//   };

//   const handleSignupComplete = (clientData) => {
//     authUtils.setToken('authenticated');
//     authUtils.setUser({
//       clientId: clientData.clientId,
//       fullName: clientData.fullName,
//       email: clientData.emailAddress,
//       businessName: clientData.businessName
//     });
//     authUtils.setClientId(clientData.clientId);
//     router.push('/dashboard');
//   };

//   const renderStep = () => {
//     switch (currentStep) {
//       case 1:
//         return (
//           <Step1MobileVerification
//             formData={formData}
//             onComplete={handleStepComplete}
//           />
//         );
//       case 2:
//         return (
//           <Step2BasicDetails
//             formData={formData}
//             onComplete={handleStepComplete}
//             onBack={() => setCurrentStep(1)}
//           />
//         );
//       case 3:
//         return (
//           <Step3DocumentDetails
//             formData={formData}
//             onComplete={handleSignupComplete}
//             onBack={() => setCurrentStep(2)}
//           />
//         );
//       default:
//         return null;
//     }
//   };

//   const steps = [
//     { number: 1, label: 'Mobile Verify', icon: '📱' },
//     { number: 2, label: 'Basic Details', icon: '👤' },
//     { number: 3, label: 'Documents', icon: '📄' }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 py-8 px-4 relative overflow-hidden">
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
//       </div>

//       <div className="max-w-4xl mx-auto relative z-10">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl mb-4 shadow-xl">
//             <Shield className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
//             Create Account
//           </h1>
//           <p className="text-white/90 text-lg">
//             Join Mini Payment Gateway in just 3 simple steps
//           </p>
//         </div>

//         {/* Progress Stepper */}
//         <div className="mb-10">
//           <div className="flex items-center justify-between max-w-2xl mx-auto">
//             {steps.map((step, index) => (
//               <div key={step.number} className="flex items-center flex-1">
//                 {/* Step Circle */}
//                 <div className="flex flex-col items-center relative">
//                   <div
//                     className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-500 shadow-lg ${
//                       currentStep > step.number
//                         ? 'bg-green-500 text-white scale-110'
//                         : currentStep === step.number
//                         ? 'bg-white text-indigo-600 scale-110 ring-4 ring-white/30'
//                         : 'bg-white/20 text-white/60'
//                     }`}
//                   >
//                     {currentStep > step.number ? (
//                       <Check className="w-6 h-6" />
//                     ) : (
//                       <span>{step.icon}</span>
//                     )}
//                   </div>
//                   <span
//                     className={`absolute -bottom-8 text-sm font-medium whitespace-nowrap transition-all duration-300 ${
//                       currentStep >= step.number
//                         ? 'text-white font-semibold'
//                         : 'text-white/60'
//                     }`}
//                   >
//                     {step.label}
//                   </span>
//                 </div>

//                 {/* Connector Line */}
//                 {index < steps.length - 1 && (
//                   <div className="flex-1 h-1 mx-2 relative">
//                     <div className="absolute inset-0 bg-white/20 rounded-full"></div>
//                     <div
//                       className={`absolute inset-0 bg-white rounded-full transition-all duration-500 ${
//                         currentStep > step.number ? 'w-full' : 'w-0'
//                       }`}
//                     ></div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Main Card */}
//         <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 backdrop-blur-xl border border-white/20 transform transition-all duration-300 hover:shadow-3xl">
//           {/* Step Indicator */}
//           <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
//             <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 font-bold">
//               {currentStep}
//             </div>
//             <div>
//               <h2 className="text-2xl font-bold text-gray-800">
//                 {steps[currentStep - 1].label}
//               </h2>
//               <p className="text-sm text-gray-500">Step {currentStep} of 3</p>
//             </div>
//           </div>

//           {/* Step Content */}
//           <div className="animate-fadeIn">
//             {renderStep()}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="text-center mt-8">
//           <p className="text-white/80 text-sm">
//             Already have an account?{' '}
//             <a
//               href="/signin"
//               className="font-semibold text-white hover:underline transition-all"
//             >
//               Sign In
//             </a>
//           </p>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.4s ease-out;
//         }
//         .delay-1000 {
//           animation-delay: 1s;
//         }
//       `}</style>
//     </div>
//   );
// }