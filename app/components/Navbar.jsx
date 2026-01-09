import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>MyApp</h2>

      <div style={styles.links}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "16px",
    background: "#111",
    color: "#fff",
  },
  links: {
    display: "flex",
    gap: "16px",
  },
};
