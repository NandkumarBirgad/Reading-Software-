const Loader = ({ size = 'medium', fullScreen = false, text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'w-8 h-8 border-3',
    medium: 'w-12 h-12 border-4',
    large: 'w-20 h-20 border-5'
  };

  const loader = (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        {/* Outer rotating ring */}
        <div className={`${sizeClasses[size]} border-blue-200 border-t-blue-600 border-r-purple-600 rounded-full animate-spin`}></div>
        {/* Inner rotating ring */}
        <div className={`absolute inset-0 ${sizeClasses[size]} border-purple-200 border-t-purple-600 border-r-blue-600 rounded-full animate-spin`} style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
      {text && (
        <div className="text-center">
          <p className="text-gray-700 font-semibold">{text}</p>
          <p className="text-sm text-gray-500 mt-1">Please wait...</p>
        </div>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-white/80 to-gray-100/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
          {loader}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center p-8">
      {loader}
    </div>
  );
};

export default Loader;