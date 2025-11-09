const Footer = () => {
  return (
    <footer className="w-full bg-black text-white">
      {/* Keyword Strip */}
      <div className="w-full py-4 text-sm md:text-lg">
        <div className="max-w-6xl mx-auto px-4 text-center">
          Reddy Anna | Reddy Anna Book | Reddy Anna Club | Reddybook|
          Reddybook.club | Reddybook.win | Reddybook.live | Reddy Book |
          Reddy999 | Reddy888 | Reddyclub Games | Reddy Anna Online Betting ID |
          Reddy Anna Online Cricket ID | Reddy Anna Cricket Satta ID
        </div>
      </div>

      {/* Footer Main Section */}
      <section className="w-full bg-indigo-950 py-16 px-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 justify-between text-white">
          {/* Logo & Disclaimer */}
          <div className="flex-1 min-w-[250px]">
            <p className="text-sm md:text-base font-bold">
              About Reddy Anna Book
              <span className="block mt-4 font-normal tracking-widest">
                Since 2010, Reddy Anna Book has provided online betting service
                in India. Join our trusted 200+ branches network and Get
                authorised ID. Create Reddy Anna Online Book id in 2 minutes. No
                KYC, no documentation, instant approval.
              </span>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 min-w-[250px]">
            <h3 className="text-lg font-bold">About</h3>
            <div className=" mt-2 grid text-sm md:text-base space-y-2">
              {[
                "Reddy Anna",
                "Reddy Anna Online Book",
                "Reddy Book",
                "Reddy Anna Booking",
                "Reddy Anna Book Login",
                "Reddy Anna Club",
              ].map((item, idx) => (
                <p
                  key={idx}
                  className="hover:text-yellow-500 transition-transform cursor-pointer font-semibold"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="flex-1 min-w-[250px]">
            <h3 className="text-sm mb-4 font-bold border-l-4 border-blue-500 px-4">
              Quick Links
            </h3>
            <hr />
            <div className="mt-2 grid text-sm md:text-base space-y-2">
              {[
                "Home",
                "About Us",
                "Contact US",
                "Privacy Policy​",
                "Terms and Conditions",
              ].map((item, idx) => (
                <div key={item}>
                  <p
                    key={idx}
                    className="hover:text-yellow-500 transition-transform cursor-pointer font-semibold mb-2"
                  >
                    {item}
                  </p>
                  <hr />
                </div>
              ))}
            </div>
          </div>

          {/* Social & App */}
          <div className="flex-1 min-w-[250px]">
            <div className="mt-2 grid text-sm md:text-lg space-y-2">
              {[
                "Reddy Anna ID",
                "Reddy Anna Book",
                "Reddy Anna Book Exchange",
                "Reddybook",
                "Reddy Book Club",
                "Reddy Book Win",
                "Reddy Anna Login",
              ].map((item, idx) => (
                <p
                  key={idx}
                  className="hover:text-yellow-500 transition-transform cursor-pointer font-medium mb-2"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <p className="w-full text-xs text-center bg-blue-950 py-4">
        Disclaimer:- This Website is only for 18+ users. If you are from
        Telangana, Orissa, Assam, Sikkim, and Nagaland Please leave the website
        immediately. Be aware of fraudsters, we only deal via WhatsApp <br />{" "}
        Copyright © 2024 Reddy Anna Book
      </p>
    </footer>
  );
};
export default Footer;
