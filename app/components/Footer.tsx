const Footer = () => {
  return (
    <footer className="w-full bg-black text-white">
      {/* Keyword Strip */}
      <div className="w-full py-4 text-sm md:text-lg">
        <div className="max-w-6xl mx-auto px-4 text-center">
          Winfast99 | Winfast99 | Winfast99 Club | Winfast99| Winfast99.club |
          Winfast99.win | Winfast99.live | Winfast99 | Winfast999 | Winfast888 |
          Winfastclub Games | Winfast99 Online Betting ID | Winfast99 Online
          Cricket ID | Winfast99 Cricket Satta ID
        </div>
      </div>

      {/* Footer Main Section */}
      <section className="w-full bg-indigo-950 py-16 px-4">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 justify-between text-white">
          {/* Logo & Disclaimer */}
          <div className="flex-1 min-w-[250px]">
            <p className="text-sm md:text-base font-bold">
              About Winfast99
              <span className="block mt-4 font-normal tracking-widest">
                Since 2010, Winfast99 has provided online betting service in
                India. Join our trusted 200+ branches network and Get authorised
                ID. Create Winfast99 Online Book id in 2 minutes. No KYC, no
                documentation, instant approval.
              </span>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 min-w-[250px]">
            <h3 className="text-lg font-bold">About</h3>
            <div className=" mt-2 grid text-sm md:text-base space-y-2">
              {[
                "Winfast99",
                "Winfast99 Online Book",
                "Winfast99",
                "Winfast99ing",
                "Winfast99 Login",
                "Winfast99 Club",
              ].map((item, idx) => (
                <a
                  href={`https://wa.me/447447800467`}
                  key={idx}
                  className="hover:text-yellow-500 transition-transform cursor-pointer font-semibold"
                >
                  {item}
                </a>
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
                  <a
                    href={`https://wa.me/447447800467`}
                    key={idx}
                    className="hover:text-yellow-500 transition-transform cursor-pointer font-semibold mb-2"
                  >
                    {item}
                  </a>
                  <hr />
                </div>
              ))}
            </div>
          </div>

          {/* Social & App */}
          <div className="flex-1 min-w-[250px]">
            <div className="mt-2 grid text-sm md:text-lg space-y-2">
              {[
                "Winfast99 ID",
                "Winfast99",
                "Winfast99 Exchange",
                "Winfast99",
                "Winfast99 Club",
                "Winfast99 Win",
                "Winfast99 Login",
              ].map((item, idx) => (
                <a
                  href={`https://wa.me/447447800467`}
                  key={idx}
                  className="hover:text-yellow-500 transition-transform cursor-pointer font-medium mb-2"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <p className="w-full text-xs text-center bg-blue-950 py-4">
        Disclaimer:- This Website is only for 18+ users. If you are from
        Telangana, Orissa, Assam, Sikkim, and Nagaland Please leave the website
        immediately. Be aware of fraudsters, we only deal via WhatsApp <br />{" "}
        Copyright © 2024 Winfast99
      </p>
    </footer>
  );
};
export default Footer;
