import Userinfo from "./components/Userinfo";
import style from "./app.module.css";
function App() {
  return (
    <>
      <div className={style.form}>
        <Userinfo username="Caren" city="Newyork" age="26" />
        <Userinfo username="Sarah" city="California" age="30" />
        <Userinfo username="Elie" city="Boston" age="23" />
      </div>
    </>
  );
}

export default App;
