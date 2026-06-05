import { Nav, Footer } from '@/components/Shell';
import { Hero, Benefits, Product } from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero layout="centered" cardStyle="glass" />
      <Benefits />
      <Product />
      <Footer />
    </>
  );
}
