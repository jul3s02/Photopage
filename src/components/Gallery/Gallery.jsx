import styles from "./Gallery.module.css"
import { sites } from "../../data/sites"


export default function Gallery() {
    return (
        <section className={styles.container}>
            {sites.map((site)=> (
                <div key={site.id} className={styles.imgContainer}>
                    <img src={site.src + site.id} alt={site.title +" " + site.id} />
                </div>    
            ))}
        </section>
    )
}