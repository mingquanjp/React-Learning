import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src="./hao.jpg" />;
}
function Intro() {
  return (
    <div>
      <h1>Jonas Schmedtmann</h1>
      <p>
        Full-stack web developer and teacher at Udemy. When not coding or
        preparing a course,I like to play board games,to cook (and eat),or to
        just enjoy the Portuguese sun at the beach.
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      <Skill name="HTML+CSS<(-_-)>" color="blue" />
      <Skill name="Javascript<(-_-)>" color="yellow" />
      <span></span>
      <Skill name="Web Design<>" color="green" />
      <Skill name="Git and Github<(-_-)>" color="red" />
      <Skill name="React<(-_-)>" color="pink" />
      <Skill name="Svelte<(-_-)>" color="brown" />
    </div>
  );
}

function Skill(props) {
  const style = { backgroundColor: props.color };
  return (
    <p className="skill" style={style}>
      {props.name}
    </p>
  );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
