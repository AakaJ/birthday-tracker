import { CheckCircle, Users, Sparkles, Home } from 'lucide-react';

const InviteAccept = () => {
  return (
    <div className="bg-gray-950 min-h-screen text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-green-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
      
      <div className="flex items-center justify-center min-h-screen p-8 relative z-10">
        <div className="max-w-2xl w-full text-center">
          {/* Success Icon */}
          <div className="mb-8 relative">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/30 animate-bounce" style={{ animationDuration: '2s' }}>
              <CheckCircle className="w-12 h-12 text-white" strokeWidth={3} />
            </div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-green-500/20 rounded-full blur-2xl animate-pulse" />
          </div>

          {/* Main Success Card */}
          <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-10 rounded-3xl shadow-2xl mb-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
              <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent pb-1">
                Welcome to the Family!
              </h1>
              <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
            
            <p className="text-2xl text-gray-300 mb-6">
              You have successfully been added to the family.
            </p>
            
            <div className="bg-green-500/10 border border-green-500/30 p-6 rounded-2xl mb-6">
              <div className="flex items-center justify-center gap-3 mb-2">
                <Users className="w-6 h-6 text-green-400" />
                <p className="text-lg font-semibold text-green-400">You're all set!</p>
              </div>
              <p className="text-gray-400">
                Your profile has been created and you can now get notifications from the family.
              </p>
            </div>

            <div className="pt-6 border-t border-gray-800">
              <p className="text-gray-500 mb-4">
                You can safely close this tab.
              </p>
            </div>
          </div>

          {/* Celebration Text */}
          <p className="text-6xl opacity-20 animate-pulse">🎉</p>
        </div>
      </div>
    </div>
  )
}

export default InviteAccept