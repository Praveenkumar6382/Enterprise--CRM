import { useState } from "react";
import { createOrder, verifyPayment } from "../../../backend/services/billingService";

function Billing() {

  const [loading, setLoading] = useState(false);


  const handlePayment = async () => {

    try {

      setLoading(true);


      const { data } = await createOrder();


      const options = {

        key: import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount: data.amount,

        currency: data.currency,

        order_id: data.id,

        name: "CRM SaaS",

        description: "Pro Plan Subscription",


        handler: async function(response) {

          await verifyPayment(response);

          alert("🎉 Subscription Activated");

        },


        theme: {
          color: "#4f46e5",
        },

      };



      const razor = new window.Razorpay(options);

      razor.open();



    } catch(err) {

      alert("Payment failed ❌");

      console.error(err);


    } finally {

      setLoading(false);

    }

  };




  return (

    <div
      className="
        min-h-screen
        flex
        justify-center
        items-center
        bg-gradient-to-br
        from-indigo-100
        to-slate-50
        p-5
      "
    >


      <div
        className="
          w-full
          max-w-lg
          text-center
        "
      >



        {/* Header */}

        <h1
          className="
            text-3xl
            font-bold
            text-gray-900
            mb-2
          "
        >
          Billing & Subscription
        </h1>



        <p
          className="
            text-sm
            text-gray-500
            mb-6
          "
        >
          Upgrade your plan to unlock premium CRM features
        </p>






        {/* Pricing Card */}

        <div
          className="
            bg-white
            rounded-2xl
            p-7
            shadow-xl
            border
            border-gray-200
          "
        >



          <h2
            className="
              text-xl
              font-semibold
              mb-3
              text-gray-800
            "
          >
            Pro Plan
          </h2>




          <div
            className="
              text-4xl
              font-bold
              text-indigo-600
              mb-5
            "
          >
            ₹999

            <span
              className="
                text-sm
                text-gray-500
                font-normal
              "
            >
              {" "}
              / month
            </span>

          </div>






          <ul
            className="
              text-left
              mb-6
              space-y-3
              text-gray-700
            "
          >

            <li>
              ✔ Unlimited Leads
            </li>

            <li>
              ✔ Advanced Analytics
            </li>

            <li>
              ✔ Team Management
            </li>

            <li>
              ✔ Priority Support
            </li>

            <li>
              ✔ Export Reports
            </li>


          </ul>







          <button

            onClick={handlePayment}

            disabled={loading}

            className={`
              w-full
              py-3
              rounded-xl
              text-white
              font-semibold
              text-base
              transition
              ${
                loading
                ? "bg-indigo-300 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
              }
            `}

          >

            {loading
              ? "Processing..."
              : "Upgrade Now"
            }


          </button>






          <p
            className="
              mt-3
              text-xs
              text-gray-500
            "
          >
            🔒 Secure payment powered by Razorpay
          </p>



        </div>







        {/* Footer */}

        <p
          className="
            mt-4
            text-xs
            text-gray-400
          "
        >
          Cancel anytime • No hidden charges
        </p>



      </div>


    </div>

  );

}


export default Billing;