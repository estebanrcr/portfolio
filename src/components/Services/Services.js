import React from "react";
import "./Services.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const images = [
  "/images/Things/all.webp",
  "/images/Things/apollo1.webp",
  "/images/Things/flute.webp",
  "/images/Things/head.webp",
  "/images/Things/macbook.webp",
  "/images/Things/piano.webp",
  "/images/Things/reflection.webp",
  "/images/Things/up.webp",
  "/images/Things/cello.webp",
  "/images/Things/sanpedro.webp",
  "/images/Things/piano2.webp",
];

export default function Services({ language, currentMessages }) {
  return (
    <section id="services" className="services section">
      {/* 🔹 Carousel Section */}
      <div className="services-carousel">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={5}
          slidesPerView={4}
          loop={true}
          speed={1200} // transition takes 1.2 seconds
          autoplay={{
            delay: 1500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1 }, // 1 image on mobile
            768: { slidesPerView: 2 }, // 2 images on tablets
            1024: { slidesPerView: 3 }, // 3 images on desktop
          }}
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <img
                src={process.env.PUBLIC_URL + src}
                alt={`Service ${index + 1}`}
                loading="lazy"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <h2 className="section-title">{currentMessages.services.sectionTitle}</h2>

      <div className="services-layout">
        <div className="services-column">
          <h3>{currentMessages.services.servicesHeader}</h3>
          <ul>
            {currentMessages.services.servicesItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="clients-column">
          <h3>{currentMessages.services.selectedClientsHeader}</h3>
          <ul className="clients-list">
            {currentMessages.clients.map((client) => (
              <li key={client} className="client-chip">
                {client}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <hr className="section-separator" />

      <div className="collaborators">
        <h3>{currentMessages.services.collaboratorsHeader}</h3>
        <p>{currentMessages.services.collaboratorsPara}</p>
      </div>
    </section>
  );
}