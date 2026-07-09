
import HeroSection from '../components/HomePage/HeroSection'
import ProductSection from '../components/HomePage/ProductSection'



function Home() {
  return (
    <>
    <div className='mt-10 grid place-items-center mx-auto '>
      <HeroSection categories={[]}/>
      <ProductSection section="Our Products" title="Explore Our Products" products={[]} />
    </div>
    </>
  )
}

export default Home