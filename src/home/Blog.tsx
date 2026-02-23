import { NewspaperIcon } from "lucide-react";
import styles from "./Blog.module.css";
import FancyButton from "../components/FancyButton";
import Link from "next/link";

export default function Blog() {
  return (
    <section className={`section-y ${styles.sectionWidth}`} aria-label="Latest blog posts">
      <div className={styles.blogTitleButton}>
        <h1>Blog</h1>

        <FancyButton
          hoverIcon={<NewspaperIcon className="h-3 w-3" />}
          className="[font-family:var(--font-quicksand)] inline-flex h-[32px] w-full items-center justify-center rounded-[200px] !p-0 !px-[16px] !pr-0 !my-[0px] text-base font-regular focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
        >
          <Link href="/blog" aria-label="See all blog posts">
            see all
          </Link>
        </FancyButton>
      </div>

      <div className={styles.blogCards}>
        {/* Card 1 */}
        <Link
          href="/blog"
          className={styles.blogCard}
          style={{ backgroundImage: "url(/images/blog/Jan-12-2026.jpg)" }}
          aria-label="Read: Diet for Diabetics: tips, tricks and rules to follow"
        >
          {/* Screen-reader alt equivalent for background images */}
          <span className="sr-only">
            Background image: Healthy foods on a table, representing nutrition for diabetes
          </span>
          <p>Jan 27 2026</p>
          <h1>Diet for Diabetics: tips, tricks and rules to follow</h1>
        </Link>

        {/* Card 2 */}
        <Link
          href="/blog"
          className={styles.blogCard}
          style={{ backgroundImage: "url(/images/blog/Jan-20-2026.jpg)" }}
          aria-label="Read: Why exercise matters for kids (plus a few ideas)"
        >
          <span className="sr-only">
            Background image: Children running outdoors, representing exercise for kids
          </span>
          <p>Jan 20 2026</p>
          <h1>Why exercise matters for kids (plus a few ideas)</h1>
        </Link>

        {/* Card 3 */}
        <Link
          href="/blog"
          className={styles.blogCard}
          style={{ backgroundImage: "url(/images/blog/Jan-27-2026.jpg)" }}
          aria-label="Read: 5 Healthy Shots — start your day with a vitamin shot"
        >
          <span className="sr-only">
            Background image: Bottles of fruit and vitamin shots, representing a healthy morning routine
          </span>
          <p>Jan 12 2026</p>
          <h1>5 Healthy Shots — start your day with a vitamin shot</h1>
        </Link>
      </div>
    </section>
  );
}
