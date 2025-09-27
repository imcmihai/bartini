import { cocktailLists, mockTailLists } from "@/const";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
const Cocktails = () =>{

useGSAP(() => {
    const parallaxTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: '#cocktails',
            start: 'top 40%',
            end: 'bottom 80%'
        }
    })

    parallaxTimeline
    .from('#c-left-leaf', {
        x: -100, y: 100, ease: 'Power1.easeIn'
    })
    .from('#c-right-leaf',{
        x: 100, y: 100,  ease: 'Power1.easeIn', delay: 0
    })
})

    return(
        <section id="cocktails" className="noisy">
            <Image
            src="/images/cocktail-left-leaf.png"
            alt='leaf'
            id="c-left-leaf"
            width={200}
            height={200}
            />
            <Image
            src="/images/cocktail-right-leaf.png"
            alt='leaf'
            id="c-right-leaf"
            width={200}
            height={200}
            />

            <div className="list">
                <div className="popular">
                    <h2>
                        Most popular cocktails:
                    </h2>
                <ul>
                    {cocktailLists.map((drink) => (
                        <li key={drink.name}>
                            <div className="md:me-28">
                                <h3>{drink.name}</h3>
                                <p>{drink.country} | {drink.detail}</p>
                            </div>
                            <span>{drink.price}</span>
                        </li>
                    ))}
                </ul>
                </div>
                <div className="loved">
                    <h2>
                        Most popular cocktails:
                    </h2>
                <ul>
                    {mockTailLists.map((drink) => (
                        <li key={drink.name}>
                            <div className="md:me-28">
                                <h3>{drink.name}</h3>
                                <p>{drink.country} | {drink.detail}</p>
                            </div>
                            <span>{drink.price}</span>
                        </li>
                    ))}
                </ul>
                </div>
            </div>
            

        </section>
    )
}

export default Cocktails;