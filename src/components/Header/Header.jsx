import { NavLink } from "react-router-dom";
import styles from "./Header.module.css"
export default function Header () {

    return (
        <header>
            <h2 className={styles.logo}>Elliot Larsson</h2>
            <nav className={styles.linkBox}>
                <NavLink className={styles.link} to="/">Hem</NavLink>
                {/* <NavLink className={styles.link} to="/om-mig">Om mig</NavLink> */}
            </nav>
        </header>
    )
}