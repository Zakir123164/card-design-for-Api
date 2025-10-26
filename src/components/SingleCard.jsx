
// import React from "react";
// import { ImStarFull } from "react-icons/im";

// const SingleCard = ({ title, price, rating, img }) => {
//   return (
//     <div className="singleProduct1 p-4 bg-white rounded-xl shadow">
//       <img
//         className="w-[295px] h-[298px] rounded-[20px] object-cover"
//         src={img}
//         alt={title}
//       />
//       <h2 className="mt-4 mb-2">{title}</h2>

//       <div className="flex gap-[5px] text-[#FFC633] items-center">
//         {[...Array(4)].map((_, i) => (
//           <ImStarFull key={i} />
//         ))}
//         <p className="ml-[13px] text-[#000000] font-normal text-[14px]">
//           {rating}/5
//         </p>
//       </div>

//       <h2 className="font-bold text-[24px] text-[#000000]">${price}</h2>
//     </div>
//   );
// };

// export default SingleCard;
import React from "react";
import { ImStarFull } from "react-icons/im";

const SingleCard = ({ title, price, rating, img }) => {
  return (
    <div className="singleProduct1 p-4 bg-white rounded-xl shadow">
      <img
        className="w-[295px] h-[298px] rounded-[20px] object-cover"
        src={img[0]} // use first image from images array
        alt={title}
      />
      <h2 className="mt-4 mb-2">{title}</h2>

      <div className="flex gap-[5px] text-[#FFC633] items-center">
        {[...Array(4)].map((_, i) => (
          <ImStarFull key={i} />
        ))}
        <p className="ml-[13px] text-[#000000] font-normal text-[14px]">
          {rating}/5
        </p>
      </div>

      <h2 className="font-bold text-[24px] text-[#000000]">${price}</h2>
    </div>
  );
};

export default SingleCard;
