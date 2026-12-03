import styles from "./Gallery.module.css"
import { photos } from "../../data/photos"
import Photo from "../Photo/Photo"



export default function Gallery({ max = 20 }) {
    return (
        <section className={styles.container}>
            {photos.slice(0, max).map((photo, i)=> (
                <Photo key={photo.id} photoData={photo} count={i}/>
            ))}
        </section>
    )
}