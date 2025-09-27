'use client'
import { sliderLists } from "@/const";
import { useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";


const Menu = () =>{

    const contentRef = useRef<HTMLDivElement>(null)
    const [currentIndex, setcurrentIndex] = useState(1);

    useGSAP(() =>{
    gsap.from('#cocktail',{
        opacity: 0,
        x: -200,
        ease: 'power2.inOut',
        duration: 1
    })
    gsap.from('#title, #description',{
        opacity: 0,
        y: 50,
        ease: 'power1.in',
        duration: 0.5,
        delay: 0.3

    })
    }, [currentIndex])
    const totalCocktails = sliderLists.length;
    const goToSlide = (index: number) =>{
        const newIndex = (index + totalCocktails) % totalCocktails

        setcurrentIndex(newIndex)
    }
    const getCocktailAt = (indexOffset: number) =>{
        return sliderLists[(currentIndex + indexOffset + totalCocktails) % totalCocktails]
    }
    return(
        <section id="menu" aria-labelledby="menu-heading">
            <Image src='/images/slider-left-leaf.png' alt='left-leaf' id="m-left-leaf" width={200} height={200}/>
            <Image src='/images/slider-right-leaf.png' alt='right-leaf' id="m-right-leaf" width={200} height={200}/>
            <h2 id="menu-heading" className="sr-only">
                Cocktail Menu
            </h2>
            <nav className="cocktail-tabs" aria-label="Cocktail Navigation">
                {sliderLists.map((item, index) => {

                    const isActive = (index === currentIndex);
                    return(
                        <button 
                        key={item.id} 
                        className={`${isActive ? 'text-white border-white' : 'text-white/50 border-white/50'}`}
                        onClick={() => goToSlide(index)}>
                        {item.name}
                        </button>
                    )
                })}
            </nav>

            <div className="content">
                <div className="arrows">
                    <button className="text-left" onClick={() => goToSlide(currentIndex - 1)}>
                        <span>{getCocktailAt(-1).name}</span>
                        <Image src="/images/right-arrow.png" alt="Previous" width={24} height={24} />
                    </button>
                    <button className="text-right" onClick={() => goToSlide(currentIndex + 1)}>
                        <span>{getCocktailAt(1).name}</span>
                        <Image src="/images/left-arrow.png" alt="Next" width={24} height={24} />
                    </button>
                </div>
                <div id='cocktail' className="cocktail">
                    <Image 
                        src={sliderLists[currentIndex].image} 
                        alt={sliderLists[currentIndex].name}
                        width={400}
                        height={600}
                    />
                </div>
                <div className="recipe">
                    <div ref={contentRef} className="info">
                        <h2 id="title">{sliderLists[currentIndex].name}</h2>
                    </div>
                    <div id='description' className="details">
                        <h2>{sliderLists[currentIndex].title}</h2>
                        <p>{sliderLists[currentIndex].description}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Menu;