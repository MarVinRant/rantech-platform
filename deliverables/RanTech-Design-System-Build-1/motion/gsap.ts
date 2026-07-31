import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let pluginsRegistered = false;

export function registerGsapPlugins() {
  if (pluginsRegistered) {
    return;
  }

  gsap.registerPlugin(Flip, ScrollTrigger, SplitText);
  pluginsRegistered = true;
}

export { Flip, ScrollTrigger, SplitText, gsap };
