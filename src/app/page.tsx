import Image from "next/image";
import styles from "./page.module.css";
import SplineComponent from "../../component/splineComponent";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <SplineComponent />
      </main>
      <footer className={styles.footer}>
        
      </footer>
    </div>
  );
}
