import { useEffect, useState } from "react";
import { CircleHelp, MessageCircleQuestion } from 'lucide-react';

import faqsData from "../../consts/faqs";
import FAQSkeleton from "./FAQSkeleton";

function FAQSection({ faqs = faqsData }) {
  // تحديد السؤال المفتوح حالياً
  const [activeId, setActiveId] = useState(null);

  // حالة التحميل
  const [isLoading, setIsLoading] = useState(true);

  // محاكاة التحميل
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // فتح وإغلاق الأسئلة
  const toggleQuestion = (id) => {
    setActiveId((currentId) => (currentId === id ? null : id));
  };

  function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 448 512"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.6 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157m-157 341.6c-32.6 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6m101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.7 3.7-6.5 4.2-12 1.4-32.6-16.3-54-54-75.5-66-9.8-5.7-9.1-5.7 16.3-30.3 2.8-2.8.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.6-10.8-9.3-9.5-12.5-9.5h-10.6c-3.7 0-9.7 1.4-14.8 6.9s-19.4 19-19.4 46.3 19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 13.9 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}
  // عرض Skeleton أثناء التحميل
  if (isLoading) {
    return <FAQSkeleton count={4} />;
  }

  return (
    <section className="w-full   sm:py-24">
      {/* الكونتينر الرئيسي */}
      <div
        className="
        mx-auto w-full max-w-7xl
        px-5 sm:px-8 lg:px-12
      "
      >
        {/* تقسيم القسم إلى عمودين */}
        <div
          className="
          grid grid-cols-1 items-start
          gap-10
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-16
          xl:gap-24
        "
        >
          {/* ================================= */}
          {/* العمود الأول: عنوان القسم */}
          {/* ================================= */}

          <div className="flex flex-col items-start lg:sticky lg:top-28  ">
            <h2
              className="
              mt-4 max-w-md
              font-heading text-4xl
              leading-[1.15] text-neutral-900
              font-medium
              sm:text-5xl
          
            "
            >
              Frequently Asked
              <span className="block ">Questions.</span>
            </h2>

            <p
              className="
              mt-5 max-w-sm
              text-sm leading-7
              text-neutral-500 sm:text-base
              font-medium
            "
            >
              Everything you need to know about shopping with us. Can't find
              what you're looking for? We're here to help.
            </p>

          </div>

          {/* ================================= */}
          {/* العمود الثاني: الأسئلة */}
          {/* ================================= */}

          <div className="flex w-full flex-col gap-3 lg:row-span-2">
            {faqs.map((faq, index) => {
              const isOpen = activeId === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`
                    w-full overflow-hidden
                    rounded-2xl border
                    transition-all duration-300
                    ${
                      isOpen
                        ? "border-neutral-400 bg-white shadow-sm"
                        : "border-[#a1a1a1] bg-white hover:border-[#878686]"
                    }
                  `}
                >
                  {/* زر السؤال */}
                  <button
                    type="button"
                    onClick={() => toggleQuestion(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="
                      flex w-full items-center
                      justify-between gap-5
                      p-5 text-left sm:p-6
                    "
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      

                      {/* محتوى السؤال */}
                      <div className="min-w-0">
                        <span
                          className="
                          mb-1 block
                          text-[10px] font-semibold
                          tracking-[0.16em]
                         text-neutral-400
                        "
                        >
                          {faq.category}
                        </span>

                        <span
                          className="
                          block text-sm font-semibold
                          leading-6 text-neutral-800
                          sm:text-base
                        "
                        >
                          {faq.question}
                        </span>
                      </div>
                    </div>

                    {/* أيقونة الفتح والإغلاق */}
                    <span
                      className={`
                      flex h-9 w-9 shrink-0
                      items-center justify-center
                      rounded-full
                      transition-all duration-300
                      ${
                        isOpen
                          ? "rotate-180 bg-neutral-400 text-[#F7F3F0]"
                          : "bg-[#F7F3F0] text-neutral-500"
                      }
                    `}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  {/* ================================= */}
                  {/* الإجابة */}
                  {/* ================================= */}

                  <div
                    id={`faq-answer-${faq.id}`}
                    className={`
                      grid transition-all
                      duration-500 ease-in-out
                      ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }
                    `}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-6 sm:pl-16 sm:pr-6">
                        <div className="h-px bg-[#bab8b8]" />

                        <p
                          className="
                          pt-4 text-sm
                          leading-7 text-neutral-600
                        "
                        >
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* بطاقة المساعدة */}
          <div
            className="
             hidden w-full max-w-xs
              rounded-3xl border border-[#a1a1a1]
              bg-white p-6 hover:border-[#878686]
              sm:block lg:col-start-1
            "
          >
            {/* <div
              className="
                flex h-12 w-12 items-center
                justify-center rounded-full
                bg-[#F7F3F0] text-xl text-neutral-800 font-english-heading font-blod
              "
            >
              ?
            </div> */}
      {/* <CircleHelp size={24} style={{ transform: 'scaleX(-1)' }} /> */}
      <div className="relative"><MessageCircleQuestion size={24} className="absolute right-0" /></div>
      

            <h3 className="mt-5 text-lg   font-semibold
                        
                          leading-6 
                         text-neutral-800">
              Still have questions?
            </h3>

            <p className="mt-2 text-sm leading-6 text-neutral-500 mb-1">
              Our team is happy to help you with your beauty shopping
              experience.

               
            </p>
            <div><a
                href="#whatsapp"
                // aria-label="WhatsApp"
                className="
                  flex h-[2rem] w-[15rem] items-center justify-center
                   border border-white/25  content-between
                  text-black transition-all duration-300
                  hover:scale-105 hover:border-white/50
                  focus-visible:outline ml-4
                 
                 
                "
              >
                {/* <WhatsAppIcon size={20} /> */}
              <span className="font-medium text-sm text-brand" >chat on whatsApp</span>  
              </a></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
