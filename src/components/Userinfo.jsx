import style from "./userinfo.module.css";

function Userinfo({ username, city, age }) {
  return (
    <div className={style.form}>
      <p>{username}</p>
      <p>{city}</p>
      <p>{age}</p>
    </div>
  );
}

export default Userinfo;
