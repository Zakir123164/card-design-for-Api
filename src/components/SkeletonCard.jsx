

// const SkeletonCard = () => {
//   return (
//     <div role="status" className="p-4 bg-white rounded-xl shadow animate-pulse">
//       <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
//       <div className="h-4 bg-gray-200 rounded-full w-48 mb-3"></div>
//       <div className="h-3 bg-gray-200 rounded-full w-32 mb-2"></div>
//       <div className="h-3 bg-gray-200 rounded-full w-28 mb-2"></div>
//       <div className="h-4 bg-gray-200 rounded-full w-36"></div>
//       <span className="sr-only">Loading...</span>
//     </div>
//   );
// };

// export default SkeletonCard;
const SkeletonCard = () => {
  return (
    <div role="status" className="p-4 bg-white rounded-xl shadow animate-pulse">
      <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-200 rounded-full w-48 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full w-32 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded-full w-28 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded-full w-36"></div>
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default SkeletonCard;


