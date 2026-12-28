
import { useEffect, useState } from "react";
import "../styles/home.css";
import CategoryList from "../features/category/components/CategoryList";
import PromotionProducts from "../features/promotion-product/components/PromotionProducts";
import RecentProducts from "../features/product/components/RecentProducts";
import AssistantWidget from "../features/assistant/components/AssistantWidget";

const SLIDE_DURATION = 6000;

type Slide = {
    eyebrow: string;
    title: [string, string];
    description: string;
    cta: string;
    note: string;
    image: string;
    imageAlt: string;
};

const slides: Slide[] = [
    {
        eyebrow: "Para quem vive outros universos",
        title: ["Seu universo.", "Suas regras."],
        description:
            "Do universo dos animes ao mundo dos games. Encontre produtos que representam sua paixão.",
        cta: "Explorar produtos",
        note: "Objetos reais. Conexões extraordinárias.",
        image: "/fundo1.png",
        imageAlt: "Action figure de mecha, headset, controle e capacete sobre pedras escuras",
    },
    {
        eyebrow: "Anime",
        title: ["Do mangá", "para a estante."],
        description:
            "Action figures, model kits e edições limitadas das séries que marcaram você.",
        cta: "Ver coleção de anime",
        note: "Edições limitadas. Estoque limitado.",
        image: "/fundo3.png",
        imageAlt: "Coleção de action figures de anime",
    },
    {
        eyebrow: "Games",
        title: ["Jogue do", "seu jeito."],
        description:
            "Controles, headsets e acessórios para montar o setup que combina com você.",
        cta: "Ver games",
        note: "Do console ao PC.",
        image: "/fundo2.png",
        imageAlt: "Setup gamer com controle e headset",
    },
];

function ArrowRight() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

function ArrowLeft() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
        </svg>
    );
}

function ArrowRightSmall() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
        </svg>
    );
}

function HomePage() {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);

    const total = slides.length;

    const goTo = (index: number) => {
        setCurrent((index + total) % total);
    };

    useEffect(() => {
        if (paused) return;

        const timeout = setTimeout(() => {
            setCurrent((prev) => (prev + 1) % total);
        }, SLIDE_DURATION);

        return () => clearTimeout(timeout);
    }, [current, paused, total]);

    return (
        <section
            className={`hero${paused ? " hero--paused" : ""}`}
            aria-roledescription="carrossel"
            aria-label="Destaques da loja"
        >
            <div
                className="hero__track"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {slides.map((slide, i) => (
                    <article
                        key={slide.title.join(" ")}
                        className="hero__slide"
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${i + 1} de ${total}`}
                        aria-hidden={i !== current}
                    >
                        <div className="hero__content">
                            <p className="hero__eyebrow">{slide.eyebrow}</p>

                            <h1 className="hero__title">
                                {slide.title[0]}
                                <br />
                                {slide.title[1]}
                            </h1>

                            <p className="hero__description">
                                {slide.description}
                            </p>

                            <button
                                type="button"
                                className="hero__cta"
                                tabIndex={i === current ? 0 : -1}
                            >
                                {slide.cta}
                                <ArrowRight />
                            </button>

                            <p className="hero__note">{slide.note}</p>
                        </div>

                        <div className="hero__media">
                            <img src={slide.image} alt={slide.imageAlt} />
                        </div>
                    </article>
                ))}
            </div>

            <div
                className="hero__controls"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                <div className="hero__dots">
                    {slides.map((slide, i) => (
                        <button
                            key={slide.title.join(" ")}
                            type="button"
                            className={`hero__dot${i === current ? " hero__dot--active" : ""}`}
                            aria-label={`Ir para o slide ${i + 1}`}
                            aria-current={i === current}
                            onClick={() => goTo(i)}
                        >
                            {i === current && (
                                <span
                                    key={current}
                                    className="hero__dot-fill"
                                    style={{
                                        animationDuration: `${SLIDE_DURATION}ms`,
                                    }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                <div className="hero__arrows">
                    <button
                        type="button"
                        className="hero__arrow"
                        aria-label="Slide anterior"
                        onClick={() => goTo(current - 1)}
                    >
                        <ArrowLeft />
                    </button>

                    <button
                        type="button"
                        className="hero__arrow"
                        aria-label="Próximo slide"
                        onClick={() => goTo(current + 1)}
                    >
                        <ArrowRightSmall />
                    </button>
                </div>
            </div>
            
    
         <CategoryList/>
         <PromotionProducts />
         <RecentProducts />
         <AssistantWidget />
    
        </section>

    
    );
}

export default HomePage;
