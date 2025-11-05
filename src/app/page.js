// 'use client';
// import { Shield, ArrowRight } from 'lucide-react';
// import { useRouter } from 'next/navigation';
// import { useEffect } from 'react';
// import { authUtils } from '@/utils/auth';

// export default function HomePage() {
//   const router = useRouter();

//   useEffect(() => {
//     // If already authenticated, redirect to dashboard
//     if (authUtils.isAuthenticated()) {
//       router.push('/dashboard');
//     }
//   }, [router]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full">
//         <div className="text-center mb-8">
//           <div className="inline-block p-3 bg-indigo-100 rounded-full mb-4">
//             <Shield className="w-12 h-12 text-indigo-600" />
//           </div>
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//             Welcome
//           </h1>
//           <p className="text-gray-600 text-sm md:text-base">
//             Mini Payment Gateway111
//           </p>
//         </div>
        
//         <div className="space-y-4">
//           <button
//             onClick={() => router.push('/signup')}
//             className="w-full bg-indigo-600 text-white py-3 md:py-4 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
//           >
//             Sign Up
//             <ArrowRight className="w-5 h-5" />
//           </button>
          
//           <button
//             onClick={() => router.push('/signin')}
//             className="w-full bg-white text-indigo-600 py-3 md:py-4 rounded-lg font-semibold border-2 border-indigo-600 hover:bg-indigo-50 transition duration-200"
//           >
//             Sign In
//           </button>
//         </div>

//         <p className="text-center text-xs text-gray-500 mt-8">
//           Secure payment gateway for your business
//         </p>
//       </div>
//     </div>
//   );
// }


'use client';
import { Shield, ArrowRight, Zap, Lock, TrendingUp, CheckCircle, Wallet, QrCode } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { authUtils } from '@/utils/auth';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    if (authUtils.isAuthenticated()) {
      router.push('/dashboard');
    }
  }, [router]);

  const features = [
    { 
      icon: <Shield className="w-6 h-6 text-indigo-600" />, 
      title: 'Secure Payments',
      description: 'Bank-grade security with end-to-end encryption'
    },
    { 
      icon: <Zap className="w-6 h-6 text-purple-600" />, 
      title: 'Instant Setup',
      description: 'Get your custom UPI ID and QR code instantly'
    },
    { 
      icon: <TrendingUp className="w-6 h-6 text-pink-600" />, 
      title: 'Real-time Tracking',
      description: 'Monitor transactions and analytics in real-time'
    },
    { 
      icon: <CheckCircle className="w-6 h-6 text-green-600" />, 
      title: 'Quick Withdrawals',
      description: 'Fast and hassle-free fund transfers to your bank'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-2xl mb-6 animate-float">
            <Wallet className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            MiniPay Gateway
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Secure and scalable payment solutions powered by Razorpay. Accept payments with custom UPI IDs and QR codes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => router.push('/signup')}
              className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => router.push('/signin')}
              className="px-8 py-4 bg-white text-gray-700 text-lg font-semibold rounded-xl border-2 border-gray-300 hover:border-indigo-600 hover:text-indigo-600 transition-all duration-300 shadow-md"
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 mb-8 max-w-4xl mx-auto">
          {[
            { value: '10K+', label: 'Active Users' },
            { value: '1M+', label: 'Transactions' },
            { value: '99.9%', label: 'Uptime' }
          ].map((stat, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-2xl bg-white shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-base text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center p-12 rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 shadow-2xl max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Accepting Payments?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses using MiniPay Gateway for secure and seamless digital transactions.
          </p>
          <button 
            onClick={() => router.push('/signup')}
            className="px-8 py-4 bg-white text-indigo-600 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
          >
            Create Your Account
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 pb-12 flex flex-wrap justify-center items-center gap-8 text-gray-500">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            <span className="text-sm font-medium">Bank-Grade Security</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="text-sm font-medium">PCI Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5" />
            <span className="text-sm font-medium">UPI Enabled</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}


