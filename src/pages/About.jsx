// src/pages/About.jsx
import Header from "../components/Header.jsx";
import UserProfileCard from "../components/UserProfileCard.jsx";

function About() {
  return (
    <div>
      <Header
        title="About"
        subtitle="Reusable components: Header, UserProfileCard"
      />
      <UserProfileCard
        name="Shubham Shetyanavar"
        email="shubham@example.com"
        role="Full-Stack JavaScript Developer"
      />
      <UserProfileCard
        name="Student User"
        email="student@example.com"
        role="MERN Stack Learner"
      />
    </div>
  );
}

export default About;
