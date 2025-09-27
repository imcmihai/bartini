import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";

gsap.registerPlugin(SplitText, ScrollTrigger);
export default function Home() {

  return (
    <div className="abs-center">
      <h1 className="text-3xl text-indigo-300">
        Hello
      </h1>
    </div>
  );
}
