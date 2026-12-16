import mail from '../../assets/mail.svg';
import "./Footer.css";/* se crea una variable mail que toma de la carpeta assets y se coloca en img {} */
/*https://fontawesome.com/*/

const Footer = () => {
    return (

        <footer className="container" id="contact"> {/* del header de menu de navegacion se coloca el identificador,en este caso contact,buscar en HEADER.jsx */}

            <div className="footer">  {/* 1caja */}
                <h2 className="footer__title">Contáctame</h2>
                <div className="footer__icons">
                    <a href="#" className="fa-brands fa-facebook"></a>
                    <a href="#" className="fa-brands fa-x-twitter"></a>
                    <a href="#" className="fa-brands fa-github"></a>
                    <a href="#" className="fa-brands fa-whatsapp"></a>
                </div>
                <p className="footer__copy">Derechos reservados &copy; Lindsay Silva</p>
            </div>

            <figure className="footer__img"> {/* 2caja */}
                <img src={mail} className="footer__picture" alt="contactme" />
            </figure>
        </footer>

    )
}

export default Footer