import Image from "next/image";
import styles from "./card.module.css";

export default function Card() {
  return (
    <div className={styles.card}>
      <Image
        src="/titan.jpg"
        alt="The Bloom Pavilion"
        width={200}
        height={120}
        style={{ objectFit: "cover" }}
      />
      <div className={styles.info}>
        <h3>The Bloom Pavilion</h3>
        <p>A stunning bouquet hall where love blossoms and unforgettable memories are made.</p>
      </div>
    </div>
  );
}
