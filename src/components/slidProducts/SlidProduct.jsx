import React from 'react';
import Product from './products';
import './slidproduct.css';
import { Swiper, SwiperSlide } from 'swiper/react';

// Swiper CSS
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

function SlidProduct({data, tittle }) {
  
  return (
    <div className="slidce_products slide py-5">
      <div className="container">
        <div className="top_slide mb-4">
          <h2 className="fw-bold">{tittle}</h2>
          <p className="text-muted">Explore our trending products just for you</p>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          loop={true}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          spaceBetween={20}
          breakpoints={{
            320: { slidesPerView: 1 },
            576: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            992: { slidesPerView: 4 },
            1200: { slidesPerView: 5 },
          }}
          className="mySwiper"
        >
        {data?.map((item, i) => (
          <SwiperSlide key={i}>
            <Product item={item} />
          </SwiperSlide>
  ))}
        </Swiper>
      </div>
    </div>
  );
}

export default SlidProduct;
