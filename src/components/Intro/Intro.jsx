import styles from "./Intro.module.css"

export default function Intro() {

    return (
        
        <section className={styles.textContainer}>
            <h1 className={styles.welcome}>Välkommen till min sida!</h1>
            <p className={styles.text}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae consequuntur incidunt reiciendis corrupti commodi voluptatem ullam maiores nemo. Maiores ipsum necessitatibus iste expedita, neque libero quaerat consequuntur reprehenderit omnis facilis.</p>
        </section>
    )
}