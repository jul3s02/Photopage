
import Intro from "../../components/Intro/Intro"
import Gallery from "../../components/Gallery/Gallery"
import styles from "./Home.module.css"

function Home() {
  return (
    <>
      <Intro />
      <Gallery max="4"/>
    </>
  )
}

export default Home