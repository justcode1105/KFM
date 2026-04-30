import reactLogo from "../assets/dopamine.png";
import logo from "../assets/dopamine2.png";
import design from "../assets/design.png";
import project from "../assets/project.png";
import council from "../assets/council.png";

import name from "../assets/name.png";
import "../App.css";

export default function Home() {
  return (
    <div>
      <div className="Hero">
        <img src={logo} alt="Dopamine Designs Logo" className="logo2" />
        <img src={name} alt="Dopamine Designs" className="name" />
        <p>Your partner in social research and mental health wellness</p>
        <div>
          <a href="#services">
            {" "}
            <button>Our Services</button>
          </a>
          <a href="#About">
            <button>About Us</button>
          </a>
        </div>
      </div>
      <div className="Services" id="services">
        <h1>Our Services</h1>
        <div className="ServiceList">
          <div className="ServiceItem" id="first">
            <h2 className="ServiceHeading">Social Research</h2>
            <p className="para">
              Explore the intricacies of societal dynamics through meticulous
              social research. Uncover valuable insights that pave the way for
              informed decisions and meaningful change.
            </p>
          </div>
          <div className="ServiceItem" id="second">
            <h2 className="ServiceHeading">Project Management</h2>
            <p className="para">
              Navigate the complexities of community initiatives with expert
              project management. From conceptualization to implementation,
              ensure that every project is executed seamlessly for maximum
              impact.
            </p>
          </div>
          <div className="ServiceItem" id="third">
            <h2 className="ServiceHeading">Counselling</h2>
            <p className="para">
              Embark on a transformative journey through a diverse array of
              impactful counselling projects. Witness tangible outcomes and the
              positive influence on individuals and communities, showcasing the
              dedicated efforts and compassionate intervention at KFM
              counselling practice.
            </p>
          </div>
        </div>
      </div>
      <div className="About" id="About">
        <h1>______</h1>
        <h1>About Us</h1>
        <p>
          At <b>KFM Consulting</b>, we are driven by a profound commitment to
          fostering positive change in the lives of individuals and the
          <br />
          communities we serve. Founded on principles of compassion, empathy,
          and social responsibility, our mission is to address societal
          <br />
          challenges through innovative solutions and unwavering dedication.
        </p>
        <h2>Who we are</h2>
        <p>
          As a leading force in social work and community development, we bring
          together a team of passionate professionals dedicated to making a
          <br />
          lasting impact. With a focus on inclusivity and equality, we strive to
          create a world where everyone has the opportunity to thrive.
        </p>
        <h2>Our Approach</h2>
        <p>
          At the heart of our approach is a deep understanding that real change
          begins with empathy and understanding. Through rigorous social
          <br />
          research, strategic project management, and hands-on experience, we
          tailor our initiatives to address the unique needs of each <br />
          we engage with.
        </p>
        <h2>Our Values</h2>
        <ul>
          <li>
            Compassion: <br />
            We approach every individual and community with empathy, recognizing
            the inherent dignity in every person.
          </li>
          <li>
            Innovation: <br />
            We embrace creative and sustainable solutions to address social
            challenges and drive positive transformation.
          </li>
          <li>
            Collaboration: <br />
            We believe in the power of partnerships, working closely with
            communities, stakeholders, and like-minded organizations to amplify
            our impact.
          </li>
        </ul>
        <h2>Making a difference together</h2>
        <p>
          Join us in our journey to create a world where every person,
          regardless of their background, has the opportunity to lead a<br />
          fulfilling and dignified life. Together, let's build stronger, more
          resilient communities.
        </p>
      </div>
    </div>
  );
}
