import React from 'react'
import Title from '../components/Title'
import NewsletterBox from '../components/NewsletterBox'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="Thread & Style clothing collection" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>At Thread & Style, we believe that clothing is more than just fabric—it's an expression of identity, confidence, and personal story. Founded in 2018, we've grown from a small boutique into a premier online destination for those who value quality craftsmanship, timeless design, and sustainable fashion.</p>
          <p>Our journey began with a simple observation: too many fashion retailers prioritize fast trends over lasting quality. We set out to create a different kind of clothing brand—one that celebrates thoughtful design, ethical production, and pieces that become wardrobe staples season after season.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>To empower individuals to express their authentic selves through consciously crafted clothing that balances style, comfort, and sustainability. We're committed to creating fashion that doesn't just look good but feels good to wear and aligns with values of environmental responsibility and ethical manufacturing.</p>
        </div>
      </div>
      <div className="text-xl py-4">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Quality Craftsmanship</b>
        <p>Every Thread & Style garment is crafted from premium materials selected for durability, comfort, and feel. We work with skilled artisans and ethical factories to ensure exceptional construction, attention to detail, and finishes that stand the test of time and countless wears.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Curated Style</b>
        <p>Our collections are thoughtfully curated to offer versatile pieces that work together seamlessly. From everyday essentials to statement items, we focus on timeless silhouettes, flattering fits, and subtle details that elevate your wardrobe without chasing fleeting trends.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
        <b>Sustainable Approach</b>
        <p>We're committed to responsible fashion through our use of eco-friendly fabrics, reduced water consumption processes, and ethical supply chain partnerships. Our packaging is recyclable, and we're continuously working to minimize our environmental footprint while maximizing positive impact.</p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  )
}

export default About