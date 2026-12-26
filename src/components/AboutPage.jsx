import AboutSection from "./AboutSection";
import ApproachSection from "./ApproachSection";
import PageLayout from "./PageLayout";

export default function AboutPage(props) {
  return (
    <PageLayout
      {...props}
      page="About me"
      eyebrow="Portfolio / About"
      title="About me"
      description="A closer look at Kenn Balaga and the thinking behind the work."
    >
      <AboutSection showHeading={false} onContact={() => props.onNavigate("contact")} onReadStory={() => props.onNavigate("projects")} readStoryLabel="View projects" />
      <ApproachSection />
    </PageLayout>
  );
}
