import { Routes, Route, Link } from "react-router-dom";

export default function WhatWeDo() {
  return (
    <div>
      <div className="ServicesPage">
        <h1>What We Do</h1>
        <div className="OfferParent">
          <img
            src="https://images.unsplash.com/photo-1582848112469-3af4e8dc95cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZWFybHklMjBjaGlsZGhvb2QlMjBkZXZlbG9wbWVudCUyMHByb2plY3RzfGVufDB8MXwwfHx8MA%3D%3D"
            alt="Social Research"
            className="offerImg"
          />
          <div className="Offer">
            <h2>Early Childhood Development Projects</h2>
            <h3>Discovering Boundless Curiosity: Early Learning Adventures</h3>
            <p>
              In the heart of our social research journey in early child
              development, this captivating moment captures the joyous curiosity
              of adolescents exploring the world of learning. Through engaging
              and interactive sessions, we nurture the seeds of knowledge,
              fostering a love for discovery in our little learners. Every
              smile, every shared discovery is a testament to the transformative
              power of early education
            </p>
            <Link to="/Contact">
              <button>Get Started</button>
            </Link>
          </div>
        </div>
        <div className="OfferParent">
          <div className="Offer">
            <h2>Counselling</h2>
            <h3>Empathetic Counselling for Personal Growth and Well-Being</h3>
            <p>
              Life's journey can present challenges that sometimes feel
              overwhelming. At KFM Counselling, we are here to offer
              compassionate and professional counselling services tailored to
              your unique needs. Our team of experienced counselors is dedicated
              to providing a safe and supportive space where you can explore
              your thoughts, feelings, and concerns.
            </p>
            <Link to="/Contact">
              <button>Get Started</button>
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1573497620166-aef748c8c792?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fGNvdW5zZWxpbmd8ZW58MHwxfDB8fHww"
            alt="Social Research"
            className="offerImg"
          />
        </div>
      </div>
      <div className="ServicesPage2">
        <h2>Additional Services</h2>
        <div className="Offer2Parent">
          <div className="subOffer">
            <h3>Trauma Debriefing</h3>
            <p>
              Experience healing and resilience through our Trauma Debriefing
              services. Our compassionate team is here to guide you through the
              process of understanding and overcoming trauma. In a safe and
              empathetic space, we work collaboratively to address the impact of
              past experiences, offering support and strategies for coping and
              recovery. Take the first step towards healing and rebuilding a
              stronger foundation for your well-being.
            </p>
          </div>
          <div className="subOffer">
            <h3>Marraige Counselling</h3>
            <p>
              Embark on a journey to strengthen your relationship through our
              Marriage Counselling services. Discover a safe and confidential
              space where open communication and understanding thrive. Our
              experienced counselling team is dedicated to helping couples
              navigate challenges, fostering deeper connections, and guiding you
              towards a resilient and harmonious partnership.
            </p>
          </div>
          <div className="subOffer">
            <h3>Family Mediation</h3>
            <p>
              Navigate the intricate dynamics of family life with our Family
              Mediation services. We offer a supportive environment for open
              dialogue and resolution, where conflicts can be addressed
              constructively. Our mediation process aims to build bridges,
              fostering understanding and cooperation within families. Explore a
              path to harmonious relationships and lasting connections through
              our compassionate approach to family mediation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
