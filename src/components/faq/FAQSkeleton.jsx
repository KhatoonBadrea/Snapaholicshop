import Skeleton from "../shared/skeleton/Skeleton";

function FAQSkeleton({ count = 4 }) {
  return (
    <section className="w-full bg-[#FAF8F5] py-20 sm:py-24">

      {/* الكونتينر الرئيسي */}
      <div className="
        mx-auto grid w-full max-w-7xl
        grid-cols-1 items-start
        gap-10 px-5
        sm:px-8
        lg:grid-cols-[0.85fr_1.15fr]
        lg:gap-16 lg:px-12
        xl:gap-24
      ">

        {/* العمود الأول: Skeleton العنوان */}
        <div className="flex flex-col items-start">

          <Skeleton
            width="125px"
            height="14px"
            rounded="rounded-md"
          />

          <div className="mt-5 space-y-3">
            <Skeleton
              width="260px"
              height="45px"
              rounded="rounded-md"
            />

            <Skeleton
              width="180px"
              height="45px"
              rounded="rounded-md"
            />
          </div>

          <div className="mt-6 w-full max-w-sm space-y-3">
            <Skeleton
              width="100%"
              height="14px"
              rounded="rounded-md"
            />

            <Skeleton
              width="90%"
              height="14px"
              rounded="rounded-md"
            />

            <Skeleton
              width="75%"
              height="14px"
              rounded="rounded-md"
            />
          </div>

          {/* Skeleton بطاقة المساعدة */}
          <div className="mt-10 hidden w-full max-w-xs rounded-3xl border border-[#EDE3DD] bg-white p-6 sm:block">

            <Skeleton
              width="48px"
              height="48px"
              rounded="rounded-full"
            />

            <Skeleton
              width="170px"
              height="20px"
              rounded="rounded-md"
              className="mt-5"
            />

            <div className="mt-4 space-y-2">
              <Skeleton width="100%" height="12px" />
              <Skeleton width="85%" height="12px" />
            </div>

          </div>

        </div>

        {/* العمود الثاني: Skeleton الأسئلة */}
        <div className="flex w-full flex-col gap-3">

          {Array.from({ length: count }).map((_, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#EDE7E2] bg-white p-5 sm:p-6"
            >

              <div className="flex items-center justify-between gap-4">

                <div className="flex flex-1 items-center gap-4">

                  {/* رقم السؤال */}
                  <Skeleton
                    width="20px"
                    height="14px"
                    rounded="rounded-md"
                    className="hidden sm:block"
                  />

                  {/* نص السؤال */}
                  <div className="flex-1 space-y-2">
                    <Skeleton
                      width="65px"
                      height="10px"
                    />

                    <Skeleton
                      width={`${65 + (index % 3) * 10}%`}
                      height="18px"
                    />
                  </div>

                </div>

                {/* دائرة الأيقونة */}
                <Skeleton
                  width="36px"
                  height="36px"
                  rounded="rounded-full"
                />

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQSkeleton;