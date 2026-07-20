/* eslint-disable @next/next/no-img-element */
import { figmaAssets } from "@/shared/assets/figma-assets";
import { CareerIcon, HomeOrbitIcon, ScaleIcon, SectionOrbitIcon } from "@/shared/ui/icons";
import { TextArrow } from "@/shared/ui/text-arrow";

export function CareerBanner() {
  return (
    <section id="career" className="career-section" aria-labelledby="career-title">
      <div className="career-artwork" aria-hidden="true">
        <img className="career-background" src={figmaAssets.careerBackground} alt="" />
        <div className="career-maroon" />
      </div>
      <div className="career-copy">
        <span className="career-icon" aria-hidden="true"><CareerIcon /></span>
        <div>
          <h2 id="career-title">Support for your career growth</h2>
          <p>A guidance on career and work related issues</p>
          <TextArrow href="https://lawsocietycareers.com.sg/">Find career</TextArrow>
        </div>
      </div>
      <div className="career-device" aria-hidden="true">
        <img className="career-person" src={figmaAssets.careerPerson} alt="" />
        <img className="career-phone" src={figmaAssets.careerPhone} alt="" />
        <span className="career-orbit orbit-one"><HomeOrbitIcon /></span>
        <span className="career-orbit orbit-two"><ScaleIcon /></span>
        <span className="career-orbit orbit-three"><SectionOrbitIcon /></span>
      </div>
    </section>
  );
}
