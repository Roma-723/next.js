import { Droplets, Gauge, PenLine, Sparkles, Star } from "lucide-react";
import Image from "next/image";

const Home = () => {
  return (
    <section className="bg-[#F5F7FA]">
      <div className="max-w-[1280px] mx-auto px-6 min-h-[calc(100vh-88px)] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 w-full">
          <div className="max-w-[560px]">
            <p className="inline-flex bg-[#AFD9FE] text-[#0C4A6E] px-5 py-2 rounded-full text-sm font-medium mb-6">
              THE FUTURE OF DESIGN
            </p>

            <h1 className="text-[48px] md:text-[64px] font-bold text-[#1E293B] leading-[1.05] tracking-[-0.02em]">
              Space to <span className="text-[#3B82F6]">Breathe</span>,
              <br />
              Room to Grow.
            </h1>

            <p className="text-slate-500 mt-6 text-[17px] leading-8 max-w-[500px]">
              We craft digital interfaces that prioritize clarity over clutter.
              Experience calm, refined design made to elevate your brand.
            </p>

            <div className="flex items-center gap-6 mt-9">
              <button className="bg-[#386382] hover:bg-[#2f556f] transition text-white px-7 py-4 rounded-2xl shadow-md font-medium">
                Start Your Journey
              </button>

              <button className="text-[#3B82F6] font-medium hover:translate-x-1 transition">
                View Showcase →
              </button>
            </div>
          </div>

          <div className="relative h-[520px] hidden lg:block">
            <div className="absolute right-10 top-8 w-[340px] rounded-[32px] overflow-hidden shadow-[0_20px_60px_rgba(15,23,42,0.12)] bg-white">
              <Image
                src="/images/img1.png"
                alt="img1"
                width={340}
                height={430}
                className="w-full h-[430px] object-cover"
              />
            </div>

            <div className="absolute left-6 bottom-6 w-[260px] rounded-[28px] overflow-hidden rotate-[-8deg] shadow-[0_20px_60px_rgba(15,23,42,0.10)] bg-white border border-white/70">
              <Image
                src="/images/img2.png"
                alt="img2"
                width={260}
                height={320}
                className="w-full h-[320px] object-cover"
              />
            </div>

            <div className="absolute -left-2 top-20 w-24 h-24 rounded-full bg-[#DBECFF]" />
            <div className="absolute right-0 bottom-0 w-32 h-32 rounded-full bg-[#E8F3FF]" />
          </div>
        </div>
      </div>
      <div className="text-center">
        <p className="text-[24px] font-bold text-[#1E293B]">Our Process</p>
        <p className="text-[#2C3437] text-4xl font-bold mt-2">The Editorial Approach</p>
      </div>
      <section className="bg-[#EEF2F7] py-20">
        <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-3 gap-16">

          <div className="relative">
            <span className="absolute -top-10 text-[80px] font-bold text-slate-200">
              01
            </span>
            <h3 className="text-xl mt-15 font-semibold text-slate-800 mb-3">
              Distillation
            </h3>
            <p className="text-slate-500 leading-7">
              We strip away the noise to find the core message of your product,
              ensuring every pixel serves a purpose.
            </p>
          </div>

          <div className="relative">
            <span className="absolute -top-10 text-[80px] font-bold text-slate-200">
              02
            </span>
            <h3 className="text-xl mt-15 font-semibold text-slate-800 mb-3">
              Architecture
            </h3>
            <p className="text-slate-500 leading-7">
              Building intuitive paths through intentional whitespace and
              structural typography hierarchies.
            </p>
          </div>

          <div className="relative">
            <span className="absolute -top-10 text-[80px] font-bold text-slate-200">
              03
            </span>
            <h3 className="text-xl mt-15 font-semibold text-slate-800 mb-3">
              Resonance
            </h3>
            <p className="text-slate-500 leading-7">
              Finalizing with subtle gradients and glass textures that give your
              interface a premium, ethereal soul.
            </p>
          </div>
        </div>
      </section>
      <section>
        <div className="flex justify-between indeterminately items-center max-w-[1200px] mx-auto px-6 py-20">
          <div className="">
            <p className="text-[#386382] font-mono">Capabilities</p>
            <h1 className="text-5xl text-[#2C3437]  font-bold">Precision in Every Component</h1>
          </div>
          <div>
            <p className="text-[#596064] font-semibold">Crafted with the "Breathable Interface" <br />
              philosophy to ensure long-term usability and <br />
              aesthetic longevity.</p>
          </div>
        </div>
      </section>
      <section className="bg-[#EEF2F6] py-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-[24px] bg-[#F7F8FA] p-8">
              <div className="w-14 h-14 rounded-full bg-[#AED4F6] flex items-center justify-center mb-8">
                <Sparkles className="w-6 h-6 text-[#365C7C]" />
              </div>

              <h2 className="text-[28px] md:text-[42px] leading-tight font-semibold text-[#2F3941]">
                Atmospheric Depth
              </h2>

              <p className="mt-5 max-w-[560px] text-[18px] leading-9 text-[#66717C]">
                Moving beyond flat design. We use tonal layers and light to
                create a sense of physical space and hierarchy without cluttering
                borders.
              </p>

              <div className="mt-10 overflow-hidden rounded-[16px]">
                <Image
                  src="/images/img6.png"
                  alt="Atmospheric Depth"
                  width={900}
                  height={500}
                  className="w-full h-[220px] md:h-[250px] object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-[24px] bg-[#F7F8FA] p-8 min-h-[240px]">
                <PenLine className="w-7 h-7 text-[#3F6686] mb-8" />

                <h3 className="text-[22px] md:text-[30px] leading-tight font-semibold text-[#2F3941]">
                  Editorial Typography
                </h3>

                <p className="mt-5 text-[18px] leading-9 text-[#66717C]">
                  Manrope and Plus Jakarta Sans paired for structural authority.
                </p>
              </div>

              <div className="rounded-[24px] bg-[#F7F8FA] p-8 min-h-[240px]">
                <Droplets className="w-7 h-7 text-[#3F6686] mb-8" />

                <h3 className="text-[22px] md:text-[30px] leading-tight font-semibold text-[#2F3941]">
                  Tonal Palette
                </h3>

                <p className="mt-5 text-[18px] leading-9 text-[#66717C]">
                  Soft blues and mineral grays for a calm, professional
                  environment.
                </p>
              </div>

              <div className="md:col-span-2 rounded-[24px] bg-[#DDE5EC] p-8 min-h-[200px] flex flex-col md:flex-row md:items-center gap-8">
                <div className="relative w-fit">
                  <div className="w-28 h-28 rounded-full bg-white" />
                  <div className="absolute top-0 left-0 w-8 h-8 rounded-full bg-[#3F6686] flex items-center justify-center">
                    <Gauge className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="max-w-[420px]">
                  <h3 className="text-[24px] md:text-[38px] leading-tight font-semibold text-[#2F3941]">
                    Performance Optimized
                  </h3>

                  <p className="mt-4 text-[18px] leading-9 text-[#66717C]">
                    Lightweight code and optimized assets for an ethereal
                    experience that feels fast.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <p className="text-center text-[#2C3437] text-4xl font-bold">Voices of Excellence</p>
          <section className="bg-[#EEF2F6] py-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="bg-white rounded-[22px] p-8 md:p-10">
            <div className="flex items-center gap-1 mb-8">
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
            </div>

            <p className="text-[24px] leading-[1.7] italic text-[#2F3941] max-w-[640px]">
              "The Ethereal transformed our complex dashboard into a workspace
              that feels like a calm morning. Our team's productivity has never
              been higher."
            </p>

            <div className="flex items-center gap-4 mt-10">
              <Image
                src="/images/img7.png"
                alt="Julian Vane"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="text-[18px] font-semibold text-[#2F3941]">
                  Julian Vane
                </h4>
                <p className="text-[15px] text-[#7A838C]">
                  Director, Nexus Architects
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[22px] p-8 md:p-10">
            <div className="flex items-center gap-1 mb-8">
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
              <Star className="w-5 h-5 fill-[#3F6686] text-[#3F6686]" />
            </div>

            <p className="text-[24px] leading-[1.7] italic text-[#2F3941] max-w-[640px]">
              "A rare design partner that understands both the technical
              constraints and the emotional resonance of high-end digital
              products."
            </p>

            <div className="flex items-center gap-4 mt-10">
              <Image
                src="/images/img8.png"
                alt="Elena Thorne"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="text-[18px] font-semibold text-[#2F3941]">
                  Elena Thorne
                </h4>
                <p className="text-[15px] text-[#7A838C]">
                  Founder, Luminous Tech
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
      <section className="px-4 md:px-6 py-16 bg-[#EEF2F6]">
      <div className="max-w-[1200px] mx-auto">
        <div className="relative rounded-[28px] overflow-hidden">

          <div className="absolute inset-0 bg-[url('/images/img9.png')] bg-cover bg-center" />

          <div className="absolute inset-0 bg-[#1E3A5F]/80" />

          <div className="relative z-10 text-center px-6 py-20 md:py-24 text-white">
            
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight max-w-[800px] mx-auto">
              Ready to Evolve Your <br /> Digital Identity?
            </h2>

            <p className="mt-6 text-lg text-white/80 max-w-[600px] mx-auto">
              Join over 100 brands that have embraced the power of breathable,
              professional design.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10">
              
              <button className="bg-white text-[#1E3A5F] px-8 py-4 rounded-full font-medium">
                Get a Free Audit
              </button>

              <button className="border border-white/40 px-8 py-4 rounded-full font-medium">
                Book a Consultation
              </button>

            </div>

          </div>
        </div>
      </div>
    </section>
    </section>
  );
};

export default Home;