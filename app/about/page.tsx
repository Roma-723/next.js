import { BadgeCheck, Leaf, Link, Sparkles, Users } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const About = () => {
  return (
    <div>
      <section className="bg-[#EEF2F6] py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <p className="inline-block bg-[#AFD9FE] text-[#0C4A6E] px-4 py-1 rounded-full text-sm mb-6">
              OUR STORY
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight text-[#2F3941]">
              Crafting digital <br />
              <span className="text-[#3F6686]">tranquility</span> since <br />
              2018.
            </h2>

            <p className="mt-6 text-[#6B7280] text-lg leading-8 max-w-[500px]">
              We started in a small sun-drenched studio with a single mission:
              to prove that professional software doesn't have to be cold. It
              should feel like a breath of fresh air.
            </p>
          </div>

          <div className="relative">

            <div className="rounded-[28px] overflow-hidden">
              <Image
                src="/images/img10.png"
                alt="office"
                width={600}
                height={700}
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

        </div>
      </section>
      <section className="bg-[#EEF2F6] py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#2F3941]">
              Purpose driven, design led.
            </h2>
            <p className="mt-4 text-[#6B7280] text-lg">
              Our principles guide every pixel we place and every line of code we write.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-[22px] p-6 flex flex-col justify-between">
              <div>
                <Sparkles className="w-6 h-6 text-[#3F6686] mb-4" />
                <h3 className="text-xl font-semibold text-[#2F3941]">
                  Intentional Simplicity
                </h3>
                <p className="mt-3 text-[#6B7280]">
                  We strip away the noise to find the essence of a product.
                </p>
              </div>

              <div className="mt-6 rounded-xl overflow-hidden">
                <img
                  src="/images/img13.png"
                  alt="Loading..."
                  className="w-full h-[160px] object-cover"
                />
              </div>
            </div>

            <div className="col-span-2 bg-[#3F6686] rounded-[22px] p-8 flex items-center justify-between text-white">
              <div>
                <h3 className="text-2xl font-semibold">
                  Uncompromising Quality
                </h3>
                <p className="mt-3 text-white/80 max-w-[400px]">
                  Our standard is excellence. We don't ship “good enough”.
                </p>
              </div>

              <div className="bg-white/10 p-10 rounded-xl">
                <BadgeCheck className="w-10 h-10" />
              </div>
            </div>

            <div className="bg-[#E5EAF0] rounded-[22px] p-6">
              <Users className="w-6 h-6 text-[#3F6686] mb-4" />
              <h3 className="text-lg font-semibold text-[#2F3941]">
                Human Centricity
              </h3>
              <p className="mt-2 text-[#6B7280]">
                Design is about empathy. We build for real people.
              </p>
            </div>

            <div className="bg-white rounded-[22px] p-6">
              <Leaf className="w-6 h-6 text-[#3F6686] mb-4" />
              <h3 className="text-lg font-semibold text-[#2F3941]">
                Sustainable Growth
              </h3>
              <p className="mt-2 text-[#6B7280]">
                We build things that last environmentally and technologically.
              </p>
            </div>

          </div>
        </div>
      </section>
         <section className="bg-[#EEF2F6] py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <h2 className="text-[32px] md:text-[48px] font-semibold text-[#2F3941] mb-14">
          The Path to Presence
        </h2>

        <div className="space-y-12">
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 rounded-full bg-[#AED4F6] flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#3F6686]" />
              </div>
              <div className="w-px h-24 bg-[#D8E0E7] mt-2" />
            </div>

            <div className="pt-1">
              <p className="text-[#3F6686] text-[18px] font-semibold">2018</p>
              <h3 className="text-[22px] md:text-[34px] font-semibold text-[#2F3941] mt-1">
                The Morning Mist
              </h3>
              <p className="text-[#6F7780] text-[16px] md:text-[20px] mt-3 max-w-[800px] leading-8">
                Founded in a shared workspace in Seattle. Three designers and a
                mission to humanize the web.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-[#A6AEB6] mt-2" />
              <div className="w-px h-24 bg-[#D8E0E7] mt-2" />
            </div>

            <div>
              <p className="text-[#66707A] text-[18px] font-semibold">2020</p>
              <h3 className="text-[22px] md:text-[34px] font-semibold text-[#2F3941] mt-1">
                Remote Horizon
              </h3>
              <p className="text-[#6F7780] text-[16px] md:text-[20px] mt-3 max-w-[800px] leading-8">
                Transitioned to a fully distributed global team. Expansion into
                three continents and diverse design perspectives.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-[#A6AEB6] mt-2" />
              <div className="w-px h-24 bg-[#D8E0E7] mt-2" />
            </div>

            <div>
              <p className="text-[#66707A] text-[18px] font-semibold">2022</p>
              <h3 className="text-[22px] md:text-[34px] font-semibold text-[#2F3941] mt-1">
                The Digital Greenhouse
              </h3>
              <p className="text-[#6F7780] text-[16px] md:text-[20px] mt-3 max-w-[800px] leading-8">
                Launched our first internal product, The Ethereal CMS, setting a
                new standard for backend elegance.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 rounded-full bg-[#AED4F6] flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#3F6686]" />
              </div>
            </div>

            <div className="pt-1">
              <p className="text-[#3F6686] text-[18px] font-semibold">Today</p>
              <h3 className="text-[22px] md:text-[34px] font-semibold text-[#2F3941] mt-1">
                Clear Skies Ahead
              </h3>
              <p className="text-[#6F7780] text-[16px] md:text-[20px] mt-3 max-w-[800px] leading-8">
                Scaling our impact while maintaining the same “day one”
                obsession with simplicity and light.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
     <section className="bg-[#EEF2F6] py-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold text-[#2F3941]">
              The minds behind the mist.
            </h2>
            <p className="mt-3 text-[#6B7280] text-lg">
              A collective of specialists dedicated to the art of the intentional.
            </p>
          </div>

          <Link
            href="#"
            className="text-[#3F6686] font-medium hover:translate-x-1 transition"
          >
            View Openings →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div>
            <div className="rounded-xl overflow-hidden">
              <img
                src="/images/img16.png"
                alt="Marcus Chen"
                width={300}
                height={350}
                className="w-full h-[320px] object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[#2F3941]">
              Marcus Chen
            </h3>
            <p className="text-[#3F6686] text-sm">
              Founder & Creative Director
            </p>
          </div>

          <div>
            <div className="rounded-xl overflow-hidden">
              <img
                src="/images/img17.png"
                alt="Elena Rodriguez"
                width={300}
                height={350}
                className="w-full h-[320px] object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[#2F3941]">
              Elena Rodriguez
            </h3>
            <p className="text-[#3F6686] text-sm">
              Head of Engineering
            </p>
          </div>

          <div>
            <div className="rounded-xl overflow-hidden">
              <img
                src="/images/img18.png"
                alt="Julian Vance"
                width={300}
                height={350}
                className="w-full h-[320px] object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[#2F3941]">
              Julian Vance
            </h3>
            <p className="text-[#3F6686] text-sm">
              Lead UX Architect
            </p>
          </div>

          <div>
            <div className="rounded-xl overflow-hidden">
              <img
                src="/images/img19.png"
                alt="Sarah Jenkins"
                width={300}
                height={350}
                className="w-full h-[320px] object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[#2F3941]">
              Sarah Jenkins
            </h3>
            <p className="text-[#3F6686] text-sm">
              Client Experience Lead
            </p>
          </div>

        </div>
      </div>
    </section>
    <section>
      <p className='text-center text-3xl font-bold'>Living the aesthetic.</p>
      <p className='text-center text-lg text-[#6B7280] mt-4'>
        We believe in creating experiences that are not only functional but also beautiful.
      </p>
      <img src="/images/img20.png" alt="" className='mx-auto mt-6' />
    </section>
       <section className="bg-[#EEF2F6] py-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        
        <div className="bg-[#DDE5EC] rounded-[30px] py-16 px-6 md:px-12 text-center">
          
          <h2 className="text-3xl md:text-5xl font-semibold text-[#2F3941]">
            Ready to find your clarity?
          </h2>

          <p className="mt-4 text-[#6B7280] text-lg max-w-[600px] mx-auto">
            Whether you're looking for a partner in design or a place to build
            your career, we'd love to talk.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10">
            
            <button className="bg-[#3F6686] text-white px-7 py-3 rounded-full font-medium">
              Start a Project
            </button>

            <button className="bg-white text-[#3F6686] px-7 py-3 rounded-full font-medium">
              Join the Team
            </button>

          </div>

        </div>

      </div>
    </section>
    </div>
  )
}

export default About
