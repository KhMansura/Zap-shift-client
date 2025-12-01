// import React, { use } from "react";
// import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import ReviewCard from "./ReviewCard";

// const Reviews = ({ reviewsPromise }) => {
//   const reviews = use(reviewsPromise);
//   console.log(reviews);

//   return (
//     <div className="my-24">
//       <div className="text-center mb-24">
//         <h3 className="text-3xl text-center font-bold my-8">Review</h3>
//         <p>
//           Lorem, ipsum dolor sit amet consectetur adipisicing elit. Id
//           repudiandae accusamus expedita voluptatum fugiat laboriosam, sed quod,
//           perferendis deserunt sint, et error eligendi aliquam ipsum aut quia.
//           Corporis, voluptatem! Dicta!
//         </p>
//       </div>

//       <Swiper
//         // loop={false}
//         // loop={reviews.length > 5}
//         {...(reviews.length > 5 ? { loop: true } : {})}

//         effect={"coverflow"}
//         grabCursor={true}
//         centeredSlides={true}
//         slidesPerView={1}
//         coverflowEffect={{
//           rotate: 30,
//           stretch: "50%",
//           depth: 200,
//           modifier: 1,
//           scale: 0.75,
//           slideShadows: true,
//         }}
//         autoplay={{
//           delay: 1000,
//           disableOnInteraction: false,
//         }}
//         pagination={true}
//         modules={[EffectCoverflow, Pagination, Autoplay]}
//         className="mySwiper"
//       >
//         {reviews.map((review) => (
//           <SwiperSlide key={review.id}>
//             <ReviewCard review={review}></ReviewCard>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default Reviews;
// import React, { use } from "react";
// import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";
// import ReviewCard from "./ReviewCard";

// const Reviews = ({ reviewsPromise }) => {
//   const reviews = use(reviewsPromise);
//   console.log(reviews);

//   // Decide loop and slidesPerView based on number of reviews
//   const enableLoop = reviews.length > 5;
//   const slidesToShow = reviews.length < 3 ? 1 : 3;

//   return (
//     <div className="my-24">
//       <div className="text-center mb-24">
//         <h3 className="text-3xl text-center font-bold my-8">Review</h3>
//         <p>
//           Lorem, ipsum dolor sit amet consectetur adipisicing elit. Id
//           repudiandae accusamus expedita voluptatum fugiat laboriosam, sed quod,
//           perferendis deserunt sint, et error eligendi aliquam ipsum aut quia.
//           Corporis, voluptatem! Dicta!
//         </p>
//       </div>

//       <Swiper
//         {...(enableLoop ? { loop: true } : {})}   // only pass loop when enough slides
//         effect="coverflow"
//         grabCursor={true}
//         centeredSlides={true}
//         slidesPerView={slidesToShow}
//         coverflowEffect={{
//           rotate: 30,
//           stretch: "50%",
//           depth: 200,
//           modifier: 1,
//           scale: 0.75,
//           slideShadows: true,
//         }}
//         autoplay={{
//           delay: 1000,
//           disableOnInteraction: false,
//         }}
//         pagination={true}
//         modules={[EffectCoverflow, Pagination, Autoplay]}
//         className="mySwiper"
//       >
//         {reviews.map((review) => (
//           <SwiperSlide key={review.id}>
//             <ReviewCard review={review} />
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default Reviews;

import React, { use } from "react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ReviewCard from "./ReviewCard";

const Reviews = ({ reviewsPromise }) => {
  const reviews = use(reviewsPromise);
  console.log(reviews);

  // Decide loop and slidesPerView dynamically
  const enableLoop = reviews.length > 5; // only loop if enough slides
  const slidesToShow = reviews.length < 3 ? 1 : 3; // show 1 if few reviews, else 3

  // Handle empty reviews gracefully
  if (reviews.length === 0) {
    return (
      <div className="my-24 text-center">
        <h3 className="text-3xl font-bold my-8">Review</h3>
        <p>No reviews yet. Be the first to share your experience!</p>
      </div>
    );
  }

  return (
    <div className="my-24">
      <div className="text-center mb-24">
        <h3 className="text-3xl text-center font-bold my-8">Review</h3>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Id
          repudiandae accusamus expedita voluptatum fugiat laboriosam, sed quod,
          perferendis deserunt sint, et error eligendi aliquam ipsum aut quia.
          Corporis, voluptatem! Dicta!
        </p>
      </div>

      {/* <Swiper
        {...(enableLoop ? { loop: true } : {})} // only pass loop when needed
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={slidesToShow}
        coverflowEffect={{
          rotate: 30,
          stretch: "50%",
          depth: 200,
          modifier: 1,
          scale: 0.75,
          slideShadows: true,
        }}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper"
      >
        {reviews.map((review) => (
          <SwiperSlide key={review.id}>
            <ReviewCard review={review} />
          </SwiperSlide>
        ))}
      </Swiper> */}
      <Swiper
  // {...(reviews.length > 5 ? { loop: true } : {})}   // only adds loop when needed
  effect="coverflow"
  grabCursor={true}
  centeredSlides={true}
  slidesPerView={1} 
  slidesPerGroup={1}
       // adjust slidesPerView dynamically
  coverflowEffect={{
    rotate: 30,
    stretch: "50%",
    depth: 200,
    modifier: 1,
    scale: 0.75,
    slideShadows: true,
  }}
  autoplay={{
    delay: 1000,
    disableOnInteraction: false,
  }}
  pagination={true}
  modules={[EffectCoverflow, Pagination, Autoplay]}
  className="mySwiper"
>
  {reviews.map((review) => (
    <SwiperSlide key={review.id}>
      <ReviewCard review={review} />
    </SwiperSlide>
  ))}
</Swiper>
    </div>
  );
};

export default Reviews;
