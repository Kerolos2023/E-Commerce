import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination , Autoplay} from 'swiper/modules';
import bannerHero1 from '../../img/banner_Hero1.jpg';
import bannerHero2 from '../../img/banner_Hero2.jpg';
import bannerHero3 from '../../img/banner_Hero3.jpg';
import { Link } from 'react-router-dom'; 
export default function swiper() {
  return (
    <>
    <div className="hero">

    </div>
    <div className="container">
    <Swiper
    
      autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
     pagination={true} modules={[Pagination,Autoplay]} className="mySwiper">
      
        <SwiperSlide>
            <div className="content">
                <h4>Introducing the new</h4>
                <h3>
                  Microsoft Xbox <br /> 360 Controller{" "}
                </h3>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <Link to="/" className="btn">
                  Shop Now
                </Link>
              </div>
              <img src={bannerHero1} alt="slider hero 1" />
        </SwiperSlide>
        
            <SwiperSlide>
              <div className="content">
                <h4>Introducing the new</h4>
                <h3>
                  Microsoft Xbox <br /> 360 Controller{" "}
                </h3>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <Link to="/" className="btn">
                  Shop Now
                </Link>
              </div>
              <img src={bannerHero2} alt="slider hero 1" />
            </SwiperSlide>

            <SwiperSlide>
              <div className="content">
                <h4>Introducing the new</h4>
                <h3>
                  Microsoft Xbox <br /> 360 Controller{" "}
                </h3>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <Link to="/" className="btn">
                  Shop Now
                </Link>
              </div>
              <img src={bannerHero3} alt="slider hero 1" />
            </SwiperSlide>
    </Swiper>
    </div>
    </>
  );
}
