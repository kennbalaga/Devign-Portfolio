import ApproachSection from "./ApproachSection";
import PageLayout from "./PageLayout";
import ServicesSection from "./ServicesSection";
import TechStackSection from "./TechStackSection";

export default function ServicesPage(props) {
  return (
    <PageLayout
      {...props}
      page="Services"
      eyebrow="Portfolio / Services"
      title="What I do"
      description="Design and development services for clear, useful digital experiences."
    >
      <ServicesSection showHeading={false} />
      <ApproachSection />
      <TechStackSection />
    </PageLayout>
  );
}
