


// "use client";
// import React, { useState } from "react";
// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/navigation";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, Navigation } from "swiper/modules";
// import Box from "@mui/material/Box";
// import { homeSlideData } from "@/utils/mockData";
// import HomeBannerSlideView, { HomeBannerImageSlideView } from "./Slider";
// import { Typography, useMediaQuery, useTheme } from "@mui/material";
// import { APP_COLORS } from "@/theme/colors/colors";

// const HomeBannerSwipeSliderView = () => {
//   const theme = useTheme();
//   const isXsDevice = useMediaQuery(theme.breakpoints.only("xs"));
//   const [activeIndex, setActiveIndex] = useState(0);

//   const overlayColor = homeSlideData[activeIndex]?.overlayTextColor || "#fff";

//   return (
//     <Box component="div" className="home-banner-swiper" position="relative">
//       {/* Promo overlay shown on top of banner */}
//       <Box
//         sx={{
//           position: "absolute",
//           top: { xs: "0.5%", md: "1%" },
//           left: 0,
//           right: 0,
//           textAlign: "center",
//           zIndex: 10,
//           pointerEvents: "none",
//         }}
//       >
//         <Typography
//           variant="h4"
//           sx={{
//             fontFamily: '"Playfair Display", serif',
//             fontWeight: 500,
//             color: activeIndex < 2 ? "#FDC878" : "#000",
//             overlayColor,
//             textAlign: "center",
//           }}
//         >
//            Special Offer
//         </Typography>

//         <Typography
//           variant={isXsDevice ? "body1" : "h6"}
//           sx={{
//             fontFamily: '"Playfair Display", serif',
//             color: activeIndex < 2 ? "#fff" : "#000",
//             fontWeight: 600,
//             paddingTop: 1,
//           }}
//         >
//           Flat 15% Off On All Skincare Products
//         </Typography>
//       </Box>

//       <Swiper
//         slidesPerView={1}
//         spaceBetween={0}
//         loop={true}
//         pagination={{ clickable: true }}
//         autoplay={{ delay: 20000, disableOnInteraction: false }}
//         navigation={true}
//         modules={[Autoplay, Pagination, Navigation]}
//         onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
//       >
//         {homeSlideData.map((item, index) => (
//           <>
//             <SwiperSlide key={index}>
//               <HomeBannerSlideView data={item} />
//             </SwiperSlide>
//             {/* <SwiperSlide key={index}>
//               <HomeBannerImageSlideView
//                 imageUrl={
//                   isXsDevice
//                     ? "/banners/fathersday.webp"
//                     : "/banners/fathersday.webp"
//                 }
//               />
//             </SwiperSlide> */}
//           </>
//         ))}
//       </Swiper>
//     </Box>
//   );
// };

// export default HomeBannerSwipeSliderView;














"use client";
import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useMediaQuery, useTheme } from "@mui/material";
import { homeSlideData } from "@/utils/mockData";
import HomeBannerSlideView from "./Slider";

const HomeBannerSwipeSliderView = () => {
  const theme = useTheme();
  const isXsDevice = useMediaQuery(theme.breakpoints.only("xs"));
  const data = homeSlideData[0]; // show only the first item

  return (
    <Box component="div" className="home-banner-static" position="relative">
      {/* Static promo overlay */}
      <Box
        sx={{
          position: "absolute",
          top: { xs: "0.5%", md: "1%" },
          left: 0,
          right: 0,
          textAlign: "center",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 500,
            color: "#FDC878",
            textAlign: "center",
          }}
        >
          Special Offer
        </Typography>

        <Typography
          variant={isXsDevice ? "body1" : "h6"}
          sx={{
            fontFamily: '"Playfair Display", serif',
            color: "#fff",
            fontWeight: 600,
            paddingTop: 1,
          }}
        >
          Flat 15% Off On All Skincare Products
        </Typography>
        <Typography
          variant={isXsDevice ? "h5" : "h2"}
          sx={{
            fontFamily: '"Playfair Display", serif',
            color: "#e1b12c",
            fontWeight: 700,
            textAlign: "center",
            paddingTop: 1,
            letterSpacing: 1,
          }}
        >
          Surprise Gift On Prepaid Orders!
        </Typography>
      </Box>

      {/* Single static banner */}
      <HomeBannerSlideView data={data} />
    </Box>
  );
};

export default HomeBannerSwipeSliderView;
