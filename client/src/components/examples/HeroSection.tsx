import HeroSection from "../HeroSection";
import heroImage from "@assets/generated_images/Hero_background_dark_cinematic_3823f26b.png";

export default function HeroSectionExample() {
  return (
    <HeroSection
      title="Stranger Things"
      description="Quando um garoto desaparece, uma pequena cidade descobre um mistério envolvendo experimentos secretos, forças sobrenaturais e uma garota muito especial."
      backgroundImage={heroImage}
      onPlayClick={() => console.log("Play clicked")}
      onInfoClick={() => console.log("Info clicked")}
    />
  );
}
