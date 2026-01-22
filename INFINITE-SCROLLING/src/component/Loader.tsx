const Loader = () => {
    return (
      <div className="w-full py-6 flex items-center justify-center">
        <div className="h-7 w-7 animate-spin rounded-full border-4 border-gray-400 border-t-transparent"></div>
        <span className="ml-3 text-gray-600 font-medium">Loading more...</span>
      </div>
    );
  };
  
  export default Loader;
  