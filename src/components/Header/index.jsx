import logo from "../../assets/logoh.svg";
import "./style.css"
export const Header = () => {
 return(
        <header className="Header">
        
        
        <div className="logo-pizzaria">
          <img src={logo} alt="logo da pizzaria momô"/>
          <h1>Pizzaria do <span className="spanHeader">Momô</span></h1>
         </div>  

         
           <div className="menu-header">
             <button>Destaques</button>
             <button>Cardápio</button>
             <button>História</button>
             <button>Fale Conosco</button>
          </div>

          <button className="button-header"> 
            peça já
          </button>
         
        </header>
)
};