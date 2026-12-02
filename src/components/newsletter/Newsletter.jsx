import { useState } from "react";
import { Check, AlertCircle } from "lucide-react";

function Newsletter() {
  // تخزين البريد الإلكتروني
  const [email, setEmail] = useState("");

  // حالات النموذج: idle / error / success
  const [status, setStatus] = useState("idle");

  // معالجة إرسال النموذج
  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    // التحقق من أن الحقل غير فارغ
    if (!trimmedEmail) {
      setStatus("error");
      return;
    }

    // التحقق من صيغة البريد الإلكتروني
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setStatus("error");
      return;
    }

    // حالة نجاح تجريبية
    // لاحقاً يمكن ربطها بـ API أو خدمة Newsletter
    setStatus("success");
  };

  // عند تعديل البريد نرجع للحالة العادية
  const handleEmailChange = (event) => {
    setEmail(event.target.value);

    if (status !== "idle") {
      setStatus("idle");
    }
  };

  return (
    <section
      className="w-full bg-[#fff5b3] text-[#171717]  "
      aria-labelledby="newsletter-title"
    >
      <div className="section-container ">
        <div
          className="
      grid grid-cols-1 items-center
      gap-8 py-12
      md:grid-cols-2 md:gap-12
      lg:py-16
    "
        >
          {/* ================================= */}
          {/* الجانب الأول: النص */}
          {/* ================================= */}

          <div className="max-w-xl">
            <span
              className="
          mb-4 block text-xs font-semibold
          uppercase tracking-[0.2em]
        "
            >
              STAY IN THE LOOP
            </span>

            <h2
              id="newsletter-title"
              className="
            font-heading text-4xl
            font-medium leading-[1.05]
            sm:text-5xl lg:text-6xl
          "
            >
              Stay obsessed.
            </h2>

            <p
              className="
          mt-4 max-w-md
          text-sm leading-7
          text-black/75 sm:text-base
        "
            >
              Join the Snapaholic list for first access to new drops, restocks
              and members-only offers.
            </p>
          </div>

          {/* ================================= */}
          {/* الجانب الثاني: نموذج الاشتراك */}
          {/* ================================= */}

          <div className="w-full">
            {status === "success" ? (
              /* حالة النجاح */
              <div
                className="
              flex min-h-[76px] items-center gap-4
              rounded-2xl bg-black/10 p-5
            "
                role="status"
                aria-live="polite"
              >
                <div
                  className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-full bg-[#171717]
              text-[#FEDB00]
            "
                >
                  <Check size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">You're in!</h3>

                  <p className="mt-1 text-sm text-black/70">
                    Thanks for subscribing. Stay tuned for something beautiful.
                  </p>
                </div>
              </div>
            ) : (
              /* الحالة العادية وحالة الخطأ */
              <form onSubmit={handleSubmit} noValidate className="w-full">
                <div
                  className="
              flex flex-col gap-3
              sm:flex-row
            "
                >
                  {/* حقل البريد الإلكتروني */}
                  <input
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="Your email address"
                    aria-label="Your email address"
                    aria-invalid={status === "error"}
                    aria-describedby="newsletter-message"
                    className="
                  h-[52px] min-w-0 flex-1
                  rounded-full border-2
                  border-transparent bg-white
                  px-5 text-base text-[#171717]
                  outline-none
                  placeholder:text-neutral-400
                  transition-all duration-200
                  focus:border-black
                "
                  />

                  {/* زر الاشتراك */}
                  <button
                    type="submit"
                    className="
                  h-[52px] shrink-0
                  rounded-full bg-[#171717]
                  px-8 text-sm font-semibold
                  text-white
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-neutral-800
                  hover:shadow-lg
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-black
                "
                  >
                    Subscribe
                  </button>
                </div>

                {/* رسالة الخطأ */}
                {status === "error" ? (
                  <p
                    id="newsletter-message"
                    role="alert"
                    className="
                  mt-3 flex items-center gap-2
                  text-sm font-semibold text-[#681B00]
                "
                  >
                    <AlertCircle size={16} />
                    Please enter a valid email address.
                  </p>
                ) : (
                  /* رسالة الطمأنة */
                  <p
                    id="newsletter-message"
                    className="mt-3 text-xs text-black/70 ml-[1rem]"
                  >
                    No spam. Unsubscribe anytime.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
