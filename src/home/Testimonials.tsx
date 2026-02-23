import styles from "./testimonials.module.css"

export default function Testimonials(){
    return         <section className={`section-y ${styles.sectionWidth}`}>
        <h1 className={styles.blogSectionTitle}>What our customers say</h1>
      <div className={styles.testimonials}>
            <div className={styles.testimonial}>
                <div className={styles.testimonialText}>
                <p>Fast delivery and the product arrived really well packaged. I noticed a real difference in my energy and overall wellbeing after about two weeks. I’ll definitely be ordering again.</p>
                </div>
                <div className={styles.photoNameCity}>
                    <div className={styles.photo} style={{ backgroundImage: "url(/images/reviews/ines-carvalho.jpg" }}>
                        <img></img>
                    </div>
                    <div className={styles.nameCity}>
                      <h1>Inês Carvalho</h1>
                      <p>Lisboa</p>
                    </div>
                </div>
            </div>
                        <div className={styles.testimonial}>
                            <div className={styles.testimonialText}>
                <p>The delivery was quick and everything came neatly packed. After a couple of weeks I felt more balanced and consistent throughout the day. Great experience overall — I’m going to reorder.</p>
                </div>
                <div className={styles.photoNameCity}>
                    <div className={styles.photo} style={{ backgroundImage: "url(/images/reviews/tiago-ferreira.jpg)" }}>
                        <img></img>
                    </div>
                    <div className={styles.nameCity}>
                      <h1>Tiago Ferreira</h1>
                      <p>Porto</p>
                    </div>
                </div>
            </div>
                        <div className={styles.testimonial}>
                            <div className={styles.testimonialText}>
                <p>Super fast shipping and excellent packaging. I started feeling subtle but clear improvements in my daily routine after two weeks. Very happy with the quality and I’ll be buying again.</p>
                </div>
                <div className={styles.photoNameCity}>
                    <div className={styles.photo} style={{ backgroundImage: "url(/images/reviews/beatriz-almeida.jpg)" }}>
                        <img></img>
                    </div>
                    <div className={styles.nameCity}>
                      <h1>Beatriz Almeida</h1>
                      <p>Coimbra</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
}