import Expertise from "@/components/Expertise";
import Jumbotron from "@/components/Jumbotron";
import Navbar from "@/components/Navbar";
import Aboutme from "@/components/Aboutme";
import Portofolio from "@/components/Portofolio";
import WorkExperience from "@/components/Workexperience";
import Testimonial from "@/components/Testimonial";
import Contact from "@/components/Contact";

function Home() {
  return (
    <div>
      <Navbar />
      
      {/* HOME SEC */}
      <section id="home">
        <Jumbotron />
      </section>

      {/* OTHER SEC */}
      <Aboutme />
      <Expertise />
      <Portofolio />
      <WorkExperience />
      <Testimonial />
      <Contact />
    </div>
  );
}

export default Home;
