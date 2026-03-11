import Image from "next/image";
import styles from "./banner.module.css";

export default function Banner() {
  return (
    <div className={styles.banner}>
      <Image
        src="/abyss.jpeg"
        alt="Banner"
        fill
        style={{ objectFit: "cover" }}
        priority
      />
      <div className={styles.overlay}>
        <h1>where every event finds its venue</h1>
        <p>Finding the perfect venue has never been easier. Whether it&apos;s a wedding, corporate event, or private party, we connecting people to the perfect place.</p>
      </div>
    </div>
  );
}
