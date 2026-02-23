import Hero from "../src/home/Hero";
import Categories from "../src/home/Categories";
import FeaturedProducts from "../src/home/FeaturedProducts";
import Blog from "../src/home/Blog";
import Testimonials from "../src/home/Testimonials";



export default function Home() {
  return (
<main>
  <Hero />
<section id="categories">
  <Categories />
</section>
<section id="products">
  <FeaturedProducts />
  </section>
<section id="blog">
  <Blog />
</section>
<section id="reviews">
  <Testimonials/>
  </section>
</main>
  );
}
