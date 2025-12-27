import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import Link from 'next/link';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
    {
        id: 1,
        image: '/images/home-banner/african-1.png',
        subtitle: 'New African Collection',
        title: 'Vibrant Style \nUrban Elegance',
        description: 'Discover the fusion of traditional African patterns with modern street fashion.',
        link: '/shop',
        buttonText: 'Shop the Look'
    },
    {
        id: 2,
        image: '/images/home-banner/african-2.png',
        subtitle: 'Luxury Lifestyle',
        title: 'Premium Quality \nTimeless Joy',
        description: 'Experience the best of African-inspired luxury and lifestyle products.',
        link: '/shop',
        buttonText: 'Explore Collection'
    },
    {
        id: 3,
        image: '/images/home-banner/african-3.png',
        subtitle: 'Artisan Crafted',
        title: 'Authentic \nHome Decor',
        description: 'Bring the warmth of African earth tones into your home with our curated decor.',
        link: '/shop',
        buttonText: 'View Products'
    }
];

const HeroTailwind = () => {
    return (
        <section className="relative w-full h-[600px] md:h-[700px] bg-gray-900 text-white overflow-hidden font-sans">
            <Swiper
                modules={[Autoplay, EffectFade, Navigation, Pagination]}
                effect={'fade'}
                fadeEffect={{ crossFade: true }} // Critical for preventing stacking/transparency issues
                speed={1000}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                    // modifierClass: 'hero-pagination-' // Removing custom class to use standard swiper styling easier
                }}
                loop={true}
                className="h-full w-full hero-swiper"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id} className="relative h-full w-full">
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            <div className="absolute inset-0 bg-black/40"></div> {/* Dark overlay for text readability */}
                        </div>

                        {/* Content */}
                        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-start">
                            {/* Added max-w-4xl ensuring text doesn't span too wide on large screens */}
                            <div className="max-w-4xl pl-4 md:pl-12 border-l-4 border-primary/80">
                                <span className="inline-block py-1 px-3 mb-4 text-sm font-bold tracking-widest text-white bg-primary uppercase rounded-md shadow-sm animate-fade-in-up">
                                    {slide.subtitle}
                                </span>
                                <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 whitespace-pre-line animate-fade-in-up delay-100 drop-shadow-lg font-poppins">
                                    {slide.title}
                                </h1>
                                <p className="text-lg md:text-2xl text-gray-100 mb-10 max-w-xl animate-fade-in-up delay-200 font-light leading-relaxed drop-shadow-md">
                                    {slide.description}
                                </p>
                                <Link
                                    href={slide.link}
                                    className="inline-flex items-center justify-center px-10 py-4 text-base font-bold text-white transition-all duration-300 bg-primary hover:bg-white hover:text-primary rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 animate-fade-in-up delay-300 ring-2 ring-primary ring-offset-2 ring-offset-transparent"
                                >
                                    {slide.buttonText}
                                </Link>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <style jsx global>{`
                /* Improve pagination visibility */
                .hero-swiper .swiper-pagination-bullet {
                    width: 12px;
                    height: 12px;
                    background: rgba(255, 255, 255, 0.5);
                    opacity: 1;
                    margin: 0 8px !important;
                    transition: all 0.3s ease;
                }
                .hero-swiper .swiper-pagination-bullet-active {
                    background: #fff; /* White active dot */
                    width: 30px;
                    border-radius: 6px;
                }

                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    opacity: 0;
                }
                .delay-100 { animation-delay: 0.15s; }
                .delay-200 { animation-delay: 0.3s; }
                .delay-300 { animation-delay: 0.45s; }
            `}</style>
        </section>
    );
};

export default HeroTailwind;
