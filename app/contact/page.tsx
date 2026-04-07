import { ChevronDown, Globe, Mail, MapPin, Phone, Share2 } from 'lucide-react'
import React from 'react'

const Contact = () => {
  return (
    <div>
       <section className="bg-[#EEF2F6] py-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        <div>
          <p className="text-sm text-[#3F6686] tracking-widest mb-6">
            CONNECTIONS
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight text-[#2F3941]">
            Get in <span className="text-[#3F6686]">Touch</span> with <br />
            the Ethereal.
          </h2>

          <p className="mt-6 text-[#6B7280] text-lg leading-8 max-w-[500px]">
            Whether you're starting a new project or just want to say hello,
            our team is ready to help translate your vision into reality.
          </p>
        </div>

        <div className="relative">
          
          <div className="rounded-[28px] overflow-hidden rotate-[2deg] shadow-lg">
            <img
              src="/images/img21.png"
              alt="office"
              width={600}
              height={500}
              className="w-full h-[420px] object-cover"
            />
          </div>

          <div className="absolute -bottom-8 left-6 bg-white rounded-xl px-6 py-4 shadow-md max-w-[260px]">
            <p className="text-[#4B5563] text-sm leading-6">
              "Design is not just what it looks like, but how it feels. Let's
              create something meaningful."
            </p>
          </div>

        </div>

      </div>
    </section>
    <section className="bg-[#EEF2F6] py-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10 items-start">
          <div className="bg-white rounded-[24px] p-8 md:p-10">
            <h2 className="text-[28px] md:text-[42px] font-semibold text-[#2F3941] mb-8">
              Send a Message
            </h2>

            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#2F3941] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full h-12 rounded-xl bg-[#DDE5EC] px-4 outline-none text-[#2F3941] placeholder:text-[#7A838C]"
                  />
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#2F3941] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="hello@example.com"
                    className="w-full h-12 rounded-xl bg-[#DDE5EC] px-4 outline-none text-[#2F3941] placeholder:text-[#7A838C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#2F3941] mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Project Inquiry"
                  className="w-full h-12 rounded-xl bg-[#DDE5EC] px-4 outline-none text-[#2F3941] placeholder:text-[#7A838C]"
                />
              </div>

              <div>
                <label className="block text-[14px] font-medium text-[#2F3941] mb-2">
                  Message
                </label>
                <textarea
                  placeholder="Tell us about your project..."
                  className="w-full h-40 rounded-xl bg-[#DDE5EC] px-4 py-4 outline-none resize-none text-[#2F3941] placeholder:text-[#7A838C]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 bg-[#3F6686] text-white px-8 h-12 rounded-full font-medium shadow-md hover:opacity-95 transition"
              >
                Send Inquiry
              </button>
            </form>
          </div>

          <div className="pt-2">
            <h3 className="text-[28px] md:text-[42px] font-semibold text-[#2F3941] mb-8">
              Contact Details
            </h3>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#AED4F6] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#3F6686]" />
                </div>
                <div>
                  <h4 className="text-[18px] font-semibold text-[#2F3941]">
                    Our Studio
                  </h4>
                  <p className="text-[#6B7280] leading-7">
                    124 Architectural Way
                    <br />
                    Creative District, NY 10012
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#AED4F6] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#3F6686]" />
                </div>
                <div>
                  <h4 className="text-[18px] font-semibold text-[#2F3941]">
                    Call Us
                  </h4>
                  <p className="text-[#6B7280] leading-7">
                    +1 (555) 012–3456
                    <br />
                    Mon - Fri, 9am - 6pm EST
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#AED4F6] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#3F6686]" />
                </div>
                <div>
                  <h4 className="text-[18px] font-semibold text-[#2F3941]">
                    Email Us
                  </h4>
                  <p className="text-[#6B7280] leading-7">
                    studio@ethereal.design
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button className="w-11 h-11 rounded-full border border-[#D6DCE3] flex items-center justify-center text-[#6B7280] hover:bg-white transition">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="w-11 h-11 rounded-full border border-[#D6DCE3] flex items-center justify-center text-[#6B7280] hover:bg-white transition">
                  <Globe className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <img src="/images/img22.png" width="90%" className='mx-auto' height="auto" alt="" />
        <section className="bg-[#EEF2F6] py-20">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <p className="text-[12px] font-semibold tracking-[0.25em] text-[#3F6686] uppercase">
            Knowledge Base
          </p>
          <h2 className="mt-4 text-[32px] md:text-[52px] leading-tight font-semibold text-[#2F3941]">
            Commonly Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          <div className="rounded-[20px] bg-[#F7F9FB] px-6 md:px-8 py-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[18px] md:text-[26px] leading-snug font-semibold text-[#2F3941]">
                How long does a typical design project take?
              </h3>
              <ChevronDown className="w-5 h-5 text-[#7A838C] shrink-0 mt-1" />
            </div>
            <p className="mt-5 max-w-[930px] text-[15px] md:text-[20px] leading-8 text-[#6B7280]">
              Project timelines vary based on scope, but most comprehensive
              design phases last between 4 to 12 weeks. We prioritize quality
              and architectural precision in every deliverable.
            </p>
          </div>

          <div className="rounded-[20px] bg-[#F7F9FB] px-6 md:px-8 py-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[18px] md:text-[26px] leading-snug font-semibold text-[#2F3941]">
                Do you work with international clients?
              </h3>
              <ChevronDown className="w-5 h-5 text-[#7A838C] shrink-0 mt-1" />
            </div>
            <p className="mt-5 max-w-[930px] text-[15px] md:text-[20px] leading-8 text-[#6B7280]">
              Absolutely. We leverage high-end digital collaboration tools to
              work seamlessly with clients across all time zones. Our process is
              optimized for remote architectural excellence.
            </p>
          </div>

          <div className="rounded-[20px] bg-[#F7F9FB] px-6 md:px-8 py-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[18px] md:text-[26px] leading-snug font-semibold text-[#2F3941]">
                What are your project budget minimums?
              </h3>
              <ChevronDown className="w-5 h-5 text-[#7A838C] shrink-0 mt-1" />
            </div>
            <p className="mt-5 max-w-[930px] text-[15px] md:text-[20px] leading-8 text-[#6B7280]">
              We take on a limited number of projects each year to ensure high
              attention to detail. Please reach out for our pricing guide
              tailored to specific industry needs.
            </p>
          </div>

          <div className="rounded-[20px] bg-[#F7F9FB] px-6 md:px-8 py-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[18px] md:text-[26px] leading-snug font-semibold text-[#2F3941]">
                What industries do you specialize in?
              </h3>
              <ChevronDown className="w-5 h-5 text-[#7A838C] shrink-0 mt-1" />
            </div>
            <p className="mt-5 max-w-[930px] text-[15px] md:text-[20px] leading-8 text-[#6B7280]">
              While our aesthetic is versatile, we specialize in high-end
              lifestyle brands, boutique real estate, and professional service
              environments that value minimalism and clarity.
            </p>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Contact
