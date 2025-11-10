import Image from "next/image";
import FaqAccordion from "./components/FaqAccordion";

const faqData = [
  {
    question: "What is Winfast99?",
    answer:
      "In brief, Winfast99 is a leading online betting site with numerous sports and games options for bettors. Top odds, user friendly interface and safe environment make up the best features that define Winfast99’s experience in betting.",
  },
  {
    question: "How do I sign up for Winfast99?",
    answer:
      "To sign up, visit the homepage here and click on ‘Register’. Supply all needed information; verify email address once done then start playing within no time at all.",
  },
  {
    question: "Is Winfast99 safe and secure?",
    answer:
      "Yes, personal data transmission over SSL-encrypted lines belonging to third parties are secured when playing or placing orders on websites such as Winfast99 which comply with industry standards for privacy protection regulations etc.",
  },
  {
    question: "What sports can be betted on with Winfast99?",
    answer:
      "Winfast99 offers a variety of sports such as cricket, soccer, baseball, tennis among others. You can choose local and international games to gamble on.",
  },
  {
    question: "Are there any bonuses for new users?",
    answer:
      "Yes, we have welcome bonus for new users. For our current promotions you will find them in the “Bonuses”. In addition to these expect seasonal bonuses and special event bonuses too.",
  },
  {
    question: "How do I deposit money into my Winfast99 account?",
    answer:
      "Depositing funds is so simple; just log in to your account then go to “Deposit” section and select payment methods available. Follow the instructions provided to complete the transaction.",
  },
  {
    question: "Which payment options are available on Winfast99?",
    answer:
      "Winfast99 has various methods through which payments can be made including credit/debit cards, net banking and UPI e-wallets amongst others. We ensure that all transactions are secure and prompt.",
  },
  {
    question: "How do I withdraw money from Winfast99?",
    answer:
      "To extract your winnings out of the website you need to login into your account then click on “Withdraw” option which is found at the top right corner of your screen select the option that suits you best together with an amount that you would like withdrawing then follow instructions provided thereafter.",
  },
  {
    question: "Can I use my mobile phone device to place bets?",
    answer:
      "Certainly yes! Our mobile platform is fully functional allowing for placing bets plus depositing money or withdrawing it with a smartphone or tablet computer.",
  },
];

export default function Home() {
  function getBenefitDescription(title: string) {
    switch (title) {
      case "Trusted and reliable platform":
        return "Winfast99 has built a solid reputation over the years as a trusted and reliable platform for online betting, with thousands of satisfied customers.";
      case "Wide range of betting options":
        return "The platform offers a wide selection of betting options for every cricket fan’s preferences, allowing users to bet on international matches, domestic leagues, or even specific events within a game.";
      case "24-hour withdrawal service":
        return "Winfast99 is known for its 24-hour withdrawal service, ensuring that users can easily withdraw their winnings at any time.";
      case "User-friendly interface":
        return "The platform is designed to be user-friendly, making it easy for users to navigate and access various betting options.";
      case "Mobile-friendly design":
        return "The website is designed to be mobile-friendly, ensuring that users can access it easily from their smartphones or tablets.";
      case "24/7 customer support":
        return "Winfast99 offers excellent customer support, available round the clock to address any inquiries or concerns.";
      default:
        return "";
    }
  }

  return (
    <>
      {" "}
      <div className="min-h-screen w-full xl:w-[60%] flex flex-col gap-4 mb-10 px-4">
        <h1 className="text-3xl md:text-5xl text-center font-bold">
          Winfast99 Live Cricket Betting
        </h1>

        {/* Sports Categories */}
        <section className="w-full grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 overflow-x-auto md:overflow-visible text-white font-medium py-2">
          <a
            href={`https://wa.me/447447800467`}
            className="h-20 bg-[url('/criket.webp')] bg-cover rounded-xl shadow-xl text-center py-1"
          >
            Cricket
          </a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-20 bg-[url('/Football.webp')] bg-cover rounded-xl shadow-xl text-center py-1"
          >
            Football
          </a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-20 bg-[url('/Tennis.webp')] bg-cover rounded-xl bg-linear-to-tr from-red-800 shadow-xl text-center py-1"
          >
            Tennis
          </a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-20 bg-[url('/horserace.webp')] bg-cover rounded-xl bg-linear-to-tr from-orange-800 shadow-xl text-center py-1"
          >
            Horse Racing
          </a>
          <a
            href={`https://wa.me/447447800467`}
            className="hidden md:block h-20 rounded-xl bg-[url('/greyHound.webp')] bg-cover shadow-xl text-center py-1"
          >
            Greyhound Racing
          </a>
        </section>

        {/* Quick Access Grid */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-[url('/e-cricket-quick-bg.webp')] bg-contain rounded-xl text-white font-bold px-8 py-7"
          >
            E-Cricket
          </a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-[url('/evolution-quick-bg.webp')] bg-contain rounded-xl text-white font-bold px-8 py-7"
          >
            Evolution
          </a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-[url('/aviator.webp')] bg-contain rounded-xl text-white font-bold px-8 py-7"
          >
            Aviator
          </a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-[url('/sportsbook-quick-bg.webp')] bg-contain rounded-xl text-white font-bold px-8 py-7"
          >
            SportsBook
          </a>
        </section>

        <section className="w-full">
          {/* Cricket Header */}
          <p className="w-full sm:w-60 h-12 px-4 text-xl md:text-2xl font-bold text-white bg-red-700 flex justify-center sm:justify-start items-center gap-3">
            <Image
              src="/cricketicon.webp"
              alt="ball img"
              height={32}
              width={32}
            />
            Cricket
          </p>

          {/* Cricket Matches */}
          <div className="w-full text-black bg-white p-4 grid gap-6 shadow-lg rounded-md">
            {[
              {
                teams: "R C Bengaluru v Kolkata Knight Riders",
                league: "Indian Premier League",
                time: "11/08/2025 1:06 pm",
              },
              {
                teams: "Pakistan v England",
                league: "(TEST MATCHES)",
                time: "11/08/2025 1:06 pm",
              },
            ].map(({ teams, league, time }, idx) => (
              <div
                key={idx}
                className="w-full flex flex-wrap md:flex-nowrap items-center justify-between gap-4"
              >
                <p className="w-48 font-bold tracking-tight text-sm leading-tight flex flex-col">
                  {teams}
                  <span className="text-sm font-normal">{league}</span>
                </p>
                <div className="h-10 min-w-32 flex items-center animate-pulse justify-center text-green-600 font-bold">
                  LIVE
                </div>
                <p className="h-10 min-w-10 flex items-center justify-center text-black font-bold">
                  {time}
                </p>
                <div className="h-10 min-w-4 flex items-center justify-center text-black font-bold">
                  TV
                </div>
                <div className="h-10 min-w-4 flex items-center justify-center text-black font-bold">
                  <p className="rounded-full bg-red-600 text-white px-2 py-1">
                    BM
                  </p>
                </div>
                <a
                  href={`https://wa.me/447447800467`}
                  className="px-6 md:px-10 py-2 bg-red-600 font-medium rounded-3xl text-white text-sm md:text-lg whitespace-nowrap"
                >
                  make bet
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="w-full space-y-4 mt-8">
          {/* Football Header */}
          <p className="w-full sm:w-60 h-12 px-4 text-xl md:text-2xl font-bold text-white bg-red-700 flex justify-center sm:justify-start items-center gap-3">
            <Image
              src="/footballicon.webp"
              alt="ball img"
              height={32}
              width={32}
            />
            Football
          </p>

          {/* Football Matches */}
          <div className="w-full text-black bg-white p-4 grid gap-6 shadow-lg rounded-md">
            {[
              {
                teams: "FC Barcelona SRL vs. BSC Young Boys Srl",
                league: "(UEFA Champions League SRL)",
                time: "11/08/2025 1:06 pm",
              },
              {
                teams: "Bahir Dar FC v Hadiah Hosanna FC",
                league: "(Ethiopian Premier League)",
                time: "11/08/2025 1:06 pm",
              },
            ].map(({ teams, league, time }, idx) => (
              <div
                key={idx}
                className="w-full flex flex-wrap md:flex-nowrap items-center justify-between gap-4"
              >
                <p className="w-48 font-bold tracking-tight text-sm leading-tight flex flex-col">
                  {teams}
                  <span className="text-sm font-normal">{league}</span>
                </p>
                <div className="h-10 min-w-32 flex items-center justify-center text-green-600 font-bold">
                  LIVE
                </div>
                <p className="h-10 min-w-10 flex items-center justify-center text-black font-bold">
                  {time}
                </p>
                <div className="h-10 min-w-4 flex items-center justify-center text-black font-bold">
                  TV
                </div>
                <div className="h-10 min-w-4 flex items-center justify-center text-black font-bold">
                  <p className="rounded-full bg-red-600 text-white px-2 py-1">
                    BM
                  </p>
                </div>
                <a
                  href={`https://wa.me/447447800467`}
                  className="px-6 md:px-10 py-2 bg-red-600 font-medium rounded-3xl text-white text-sm md:text-lg whitespace-nowrap"
                >
                  make bet
                </a>
              </div>
            ))}
          </div>
        </section>
        <section className="w-full space-y-4 mt-8">
          {/* Football Header */}
          <p className="w-full sm:w-60 h-12 px-4 text-xl md:text-2xl font-bold text-white bg-red-700 flex justify-center sm:justify-start items-center gap-3">
            <Image
              src="/tenniscon.webp"
              alt="ball img"
              height={32}
              width={32}
            />
            Tennis
          </p>

          {/* Football Matches */}
          <div className="w-full text-black bg-white p-4 grid gap-6 shadow-lg rounded-md">
            {[
              {
                teams: "G Diallo v Trungelliti",
                league: "((ATP Shanghai 2024)",
                time: "11/08/2025 1:06 pm",
              },
              {
                teams: "ATP Beijing 2024",
                league: "(ATP Beijing 2024)",
                time: "11/08/2025 1:06 pm",
              },
            ].map(({ teams, league, time }, idx) => (
              <div
                key={idx}
                className="w-full flex flex-wrap md:flex-nowrap items-center justify-between gap-4"
              >
                <p className="w-48 font-bold tracking-tight text-sm leading-tight flex flex-col">
                  {teams}
                  <span className="text-sm font-normal">{league}</span>
                </p>
                <div className="h-10 min-w-32 flex items-center justify-center text-green-600 font-bold">
                  LIVE
                </div>
                <p className="h-10 min-w-10 flex items-center justify-center text-black font-bold">
                  {time}
                </p>
                <div className="h-10 min-w-4 flex items-center justify-center text-black font-bold">
                  TV
                </div>
                <div className="h-10 min-w-4 flex items-center justify-center text-black font-bold">
                  <p className="rounded-full bg-red-600 text-white px-2 py-1">
                    BM
                  </p>
                </div>
                <a
                  href={`https://wa.me/447447800467`}
                  className="px-6 md:px-10 py-2 bg-red-600 font-medium rounded-3xl text-white text-sm md:text-lg whitespace-nowrap"
                >
                  make bet
                </a>
              </div>
            ))}
          </div>
        </section>
        <div className="h-10 w-full bg-white shadow-lg text-xl font-bold text-center py-1">
          Casino
        </div>
        <section className="grid grid-cols-2  sm:grid-cols-3 md:grid-cols-4 gap-4">
          <a
            href={`https://wa.me/447447800467`}
            className="h-48 w-40 bg-[url('/KM-7_Up_7_Down.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-48 w-40 bg-[url('/KM-Dragon_Tiger_2.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-48 w-40 bg-[url('/KM-European_Roulette.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-48 w-40 bg-[url('/KM-Minesweeper.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-48 w-40 bg-[url('/jili-72.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-48 w-40 bg-[url('/jili-74.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-48 w-40 bg-[url('/jili-94.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-48 w-40 bg-[url('/KM-Coin_Toss.webp')] rounded-xl mx-auto"
          ></a>
        </section>
        <div className="h-10 w-full bg-white shadow-lg text-xl font-bold text-center py-1">
          Indian Card Games
        </div>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/2cards_teenpatti.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/32casino.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/2020poker.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/aaa.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/andarbahar1.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/casinowar.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/hi-low.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/liveteenpatti.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/Muflis_teenpatti.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/roullete.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/teenpatti_test.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-36 w-full bg-no-repeat bg-cover bg-[url('/teenpattit20.webp')] rounded-xl mx-auto"
          ></a>
        </section>
        <div className="h-10 w-full bg-white shadow-lg text-xl font-bold text-center py-1">
          Casino
        </div>
        <section className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/betgamesb.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/bingob.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/casinob.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/ezugib.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/fishingb.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/jilib.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/liveb.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/superspadeb.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/tablegamesb.webp')] rounded-xl mx-auto"
          ></a>
          <a
            href={`https://wa.me/447447800467`}
            className="h-28 w-full bg-no-repeat bg-cover bg-[url('/virtualb.webp')] rounded-xl mx-auto"
          ></a>
        </section>
      </div>
      {/* Hero Section */}
      <section className="min-h-96 w-full bg-linear-to-t from-red-900 to-black">
        <div className="h-full max-w-6xl mx-auto px-4 text-white flex flex-col md:flex-row items-center justify-between gap-10 py-10">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold">
              Join Winfast99
            </h2>
            <p className="text-2xl md:text-3xl font-bold mt-4 mb-8">
              Best Online Betting Platform in India
            </p>
            <a
              href={`https://wa.me/447447800467`}
              className="py-3 px-10 md:px-20 bg-yellow-500 text-black font-bold rounded-full"
            >
              Sign Up
            </a>
          </div>
          <div className="h-60 md:h-72 w-full md:w-[540px] bg-red-500 rounded-xl"></div>
        </div>
      </section>
      {/* About Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-6xl mx-auto px-4 text-white grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">About Winfast99</h2>
            <p className="text-base md:text-lg tracking-wide">
              Since 2010, Winfast99 has been the best online betting ID website
              for live cricket betting. It is secure and easy to use for new
              betting players. This website’s owner is Reddy Anna. We provide
              Reddy Anna ID only on WhatsApp.
            </p>
            <p className="text-base md:text-lg tracking-wide">
              Get a new Reddy Anna Online ID in one minute on WhatsApp. 24-hour
              Refill and Withdrawal service for all our customers. We have more
              than 10 Lakh happy customers and over 200 offline branches.
            </p>
          </div>
          <div className="h-60 md:h-72 w-full md:w-96 bg-red-500 rounded-xl"></div>
        </div>
      </section>
      {/* Promo Section */}
      <section className="min-h-[20rem] w-full bg-black py-10">
        <div className="max-w-6xl mx-auto px-4 text-white">
          <div className="h-60 md:h-80 w-full bg-red-500 rounded-xl"></div>
        </div>
      </section>
      {/* Benefits Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-6xl mx-auto px-4 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center">
            What are the benefits of using the Winfast99 for cricket betting?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {[
              { title: "Trusted and reliable platform", img: "/trust.webp" },
              { title: "Wide range of betting options", img: "/pantone.webp" },
              { title: "24-hour withdrawal service", img: "/atm.webp" },
              { title: "User-friendly interface", img: "/login.webp" },
              { title: "Mobile-friendly design", img: "/mobile.webp" },
              { title: "24/7 customer support", img: "/24-hour-service.webp" },
            ].map((value, idx) => (
              <div
                key={idx}
                className="group h-72 w-full bg-white rounded-xl hover:bg-yellow-500 transition-all p-6 flex flex-col items-center gap-2"
              >
                <Image
                  src={`${value.img}`}
                  alt="icons"
                  height={80}
                  width={80}
                  className="size-20"
                />
                <h3 className="text-center font-bold  text-black lg:text-white group-hover:block">
                  {value.title}
                </h3>
                <p className="text-center text-black font-medium text-sm">
                  {getBenefitDescription(value.title)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Registration Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-6xl mx-auto px-4 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Winfast99 Registration Process
          </h2>

          <p className="text-base md:text-lg font-bold">
            There are several ways to create an account. Here are the steps to
            create an account on Winfast99:
          </p>

          <ul className="text-base md:text-lg font-bold list-disc pl-6 space-y-2 mt-4 mb-8">
            <li>Visit the Winfast99 website reddysports.com</li>
            <li>Click on the “Sign Up” button.</li>
            <li>
              You will be directed to our Reddy Anna Register / Sign Up Page.
            </li>
            <li>
              Fill required details, such as your phone number and Password.
            </li>
            <li>You will receive OTP on your phone number.</li>
            <li>Click on Register button.</li>
            <li>Your Reddy Anna account is Created.</li>
            <li>
              You might be contacted through customer support to verify account.
            </li>
            <li>
              Once your account is verified, you can log in and start placing
              bets on cricket games.
            </li>
          </ul>

          <a
            href={`https://wa.me/447447800467`}
            className="px-8 py-3 font-bold rounded-full bg-yellow-500 text-black"
          >
            Get Your Reddy Anna ID
          </a>
        </div>
      </section>
      {/* Login Section */}
      <section className="w-full bg-black py-10 mx-auto">
        <div className="max-w-6xl mx-auto px-4 text-white grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Reddy Anna Login</h2>
            <p className="text-base md:text-lg font-medium">Login process:</p>
            <ul className="text-base md:text-lg list-disc pl-6 space-y-2">
              <li>Click on the “Reddy Anna Login” button.</li>
              <li>Enter your Contact and Password.</li>
              <li>Click on Login button.</li>
              <li>If you forget password then you can reset on this page.</li>
              <li>
                Reddy Anna also provides Demo ID to explore the platform without
                creating an account.
              </li>
            </ul>
          </div>
          <div className="h-60 md:h-72 w-full md:w-[480px] bg-red-500 rounded-xl"></div>
        </div>
      </section>
      {/* Games Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-6xl mx-auto px-4 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Which games are available on Reddy Anna?
          </h2>
          <p className="text-base md:text-lg">
            Winfast99 offers 100+ live sports including Cricket, Football,
            Tennis, Horse Racing, and Greyhound Racing. It covers national and
            international tournaments. Play casino games like Poker, Roulette,
            Slots, Teen Patti, and many more with real users.
          </p>
        </div>
      </section>
      {/* Deposit Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-5xl mx-auto px-4 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            How to Add Funds to Your Reddy Anna Account?
          </h2>
          <p className="text-base md:text-lg font-medium mb-4">
            To place a bet, users need to deposit funds into their registered
            ID.
          </p>
          <ul className="text-base md:text-lg list-decimal pl-6 space-y-2">
            <li>Access your ID and select “Deposit.”</li>
            <li>
              Choose a payment method: PhonePe, GPay, UPI, Net Banking, or
              Paytm.
            </li>
            <li>Complete the required deposit details.</li>
            <li>Click “Deposit” to confirm.</li>
          </ul>
        </div>
      </section>
      {/* How It Works Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-3xl mx-auto px-4 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            How Does Winfast99 ID Work?
          </h2>
          <ul className="text-base md:text-lg list-decimal pl-6 space-y-2">
            <li>
              Get Started: Register for a free account on the Anna Book website
              or app.
            </li>
            <li>
              Add Funds: Deposit money using secure methods like UPI or credit
              card.
            </li>
            <li>
              Pick a Match: Explore upcoming matches and choose one that
              interests you.
            </li>
            <li>
              Make Your Bet: Select your prediction and wager amount. Higher
              risks may lead to higher rewards!
            </li>
            <li>
              Watch and Win: Enjoy the match! If correct, your account will be
              credited with winnings.
            </li>
          </ul>
        </div>
      </section>
      {/* Withdrawal Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-4xl mx-auto px-4 text-white space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            How to Withdraw Cash From Reddy Anna?
          </h2>
          <p className="text-base md:text-lg">
            Withdrawing your winnings is easy. Just send a withdrawal request to
            the registered numbers, and the money will be deposited into your
            bank account. A small fee may apply.
          </p>
          <p className="text-base md:text-lg">
            Winfast99 is a trusted betting platform. Register for your cricket
            ID online, follow the instructions, and play responsibly. 24-hour
            deposit and withdrawal options are available.
          </p>
          <p className="text-base md:text-lg">
            Before finalizing the withdrawal, we’ll double-check your details to
            ensure accuracy. Your money will be sent to the provided bank
            account.
          </p>
        </div>
      </section>
      {/* Payment Methods Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-4xl mx-auto px-4 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            What Are the Payment Methods Accepted by Winfast99?
          </h2>
          <p className="text-base md:text-lg">
            The platform supports Net Banking, Bank Transfer, Paytm, Google Pay,
            IMPS, and PhonePe. These methods are available for both withdrawal
            and deposit. We use secure, authorized Indian gateways with no extra
            charges.
          </p>
          <div className="text-3xl font-medium w-full mt-8 rounded-md text-center tracking-wide">
            Bank Deposit | UPI | Paytm | Gpay | PhonePe
          </div>
          <div className="flex justify-center mt-10">
            <a
              href={`https://wa.me/447447800467`}
              className="px-8 py-3 font-bold rounded-full bg-yellow-500 text-black"
            >
              Get Your Reddy Anna ID
            </a>
          </div>
        </div>
      </section>
      {/* ID Types Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-5xl mx-auto px-4 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Get All Reddy IDs Here
          </h2>
          <p className="text-base md:text-lg mb-6">
            Reddy Anna, Reddy Book, Reddybook.club, and Reddybook.win are unique
            IDs provided by Reddysports.com. These IDs unlock features like
            sports betting, live casino games, and promotions. They are your
            personal gateway to the betting world.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Reddy Book ID",
                desc: "Your primary account ID for placing bets on cricket, football, and other sports.",
              },
              {
                title: "Reddy Book Club ID",
                desc: "Exclusive access to club-only promotions and events for members.",
              },
              {
                title: "Reddy Book Win ID",
                desc: "Unlocks win bonuses, higher betting limits, and priority support.",
              },
            ].map(({ title, desc }) => (
              <div key={title} className="my-6">
                <h3 className="text-2xl font-bold mb-2">{title}</h3>
                <p className="text-base">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Customer Care Section */}
      <section className="min-h-[15rem] w-full bg-gradient-to-t from-red-950 to-black py-6">
        <div className="max-w-4xl mx-auto px-4 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">
              Reddy Anna Customer Care
            </h2>
            <p className="text-lg md:text-xl mt-4">
              Feel free to contact our Reddy Anna 24×7 Customer{" "}
              <br className="hidden md:block" /> Service executives.
            </p>
          </div>
          <a
            href={`https://wa.me/447447800467`}
            className="py-3 px-10 md:px-20 bg-yellow-500 text-black font-bold rounded-full mt-4 md:mt-0"
          >
            Contact Now
          </a>
        </div>
      </section>
      {/* Recent Blogs Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-6xl mx-auto px-4 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Recent Blogs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title:
                  "How to Verify Your Reddy Anna ID for Secure Transactions",
                date: "November 8, 2025",
                imgUrl: "/Pic6.png",
              },
              {
                title: "Reddy Anna ID KYC Process Explained: Why It Matters",
                date: "November 8, 2025",
                imgUrl: "/Pic7.png",
              },
              {
                title:
                  "India vs Australia 4th T20I 2025 Analysis and Final Match Prediction – Reddy Anna Insights",
                date: "November 8, 2025",
                imgUrl: "/Pic8.png",
              },
              {
                title:
                  "India Women Crowned World Champions 2025: Reddy Anna Analysis",
                date: "November 8, 2025",
                imgUrl: "/Pic8.png",
              },
              {
                title:
                  "India W vs South Africa W, Final – Match Prediction on Reddy Anna",
                date: "November 8, 2025",
                imgUrl: "/Pic8.png",
              },
              {
                title: "Reddy Anna Tennis Betting Guide: Master Tennis Bets",
                date: "November 8, 2025",
                imgUrl: "/Pic8.png",
              },
            ].map((news, idx) => (
              <div
                key={idx}
                className="rounded-xl overflow-hidden bg-black text-yellow-400 shadow-lg"
              >
                <img
                  src={news.imgUrl}
                  alt="card img"
                  className="w-full h-48 object-cover"
                />
                <div className="px-4 py-4">
                  <p className="font-medium text-lg mb-1">{news.title}</p>
                  <span className="text-gray-500 text-sm block font-normal mb-2">
                    {news.date} · No Comments
                  </span>
                  <a
                    href="https://wa.me/447447800467"
                    className="font-medium hover:scale-105 transition-transform inline-block"
                  >
                    Read More »
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="w-full bg-black py-10">
        <div className="max-w-4xl mx-auto px-4 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center md:text-left">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqData={faqData} />
        </div>
      </section>
    </>
  );
}
