
// import React, { useEffect, useState } from "react";
// import SingleCard from "./SingleCard";
// import SkeletonCard from "./SkeletonCard";

// const Blog = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => {
//         setProducts(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div className="Arrivals">
//       <div className="container">
//         <div className="ArrivalHeading mt-[72px] mb-[55px] text-center text-[48px] font-bold">
//           <h1>Headphones</h1>
//         </div>

//         <div className="Product grid grid-cols-4 gap-6">
//           {loading
//             ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
//             : products.map((item) => (
//                 <SingleCard
//                   key={item.id}
//                   title={item.title}
//                   price={item.price}
//                   rating={item.rating.rate}
//                   img={item.image}
//                 />
//               ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Blog;


import React, { useEffect, useState } from "react";
import axios from "axios";
import SingleCard from "./SingleCard";
import SkeletonCard from "./SkeletonCard";

const Blog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((response) => {
        setProducts(response.data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="Arrivals">
      <div className="container">
        <div className="ArrivalHeading mt-[72px] mb-[55px] text-center text-[48px] font-bold">
          <h1>Beauty Product</h1>
        </div>

        <div className="Product grid grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : products.map((product) => (
             <SingleCard
            key={product.id}
            title={product.title}
            price={product.price}
            rating={product.rating}
            img={product.images} 
             />

              ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
