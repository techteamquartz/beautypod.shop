import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import 'swiper/css/scrollbar';

import { Swiper, SwiperProps } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

interface SwiperSliderProps extends SwiperProps {
  children: React.ReactNode;
}

const SwiperSlider = ({ children, ...props }: SwiperSliderProps) => {
  return (
    <Swiper modules={[Autoplay, Navigation]} {...props}>
      {children}
    </Swiper>
  );
};
export default SwiperSlider;
