import "./style.css";
import logo from "../../assets/LOGO1.svg"
import fotopizza from "../../assets/Ellipse.svg"
export const Main = () =>{
return(
 <main>
   <div className="text-main">
      <p className="começo-main">2026 · O COMEÇO DE UMA GRANDE HISTÓRIA</p>
      <h1 className="h1-main">A pizzaria  do lobo <span> mais querido </span> da Zona Sul</h1>
      <p className="p-main">Lorem ipsum dolor sit amet consectetur. Vitae vestibulum dictum id tellus quisque praesent nulla. Lorem ipsum dolor sit amet consectetur. Vitae vestibulum dictum id tellus quisque praesent nulla. </p>
   </div>
   <div className="img-mmain">
      <img className="pizzailustation" src={logo} alt="foto de uma pizza ilustrativa" />
      <img className="logo" src={fotopizza} alt="foto da logo da pizzaria" />
   </div>
 </main>
)
}

