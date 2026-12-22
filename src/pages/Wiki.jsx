import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import diagram from "../assets/LBS-wiki.png";
import diagramEn from "../assets/method.png";

export default function Wiki() {
  const { t, i18n } = useTranslation();
  return (
    <div className="bg-gray-200">
      <NavBar current="wiki" />
      <div className="global-margin pb-40">
        <h1 className="uppercase py-8 bg-green-500 text-white-200 px-10 text-center">
          LBS Wiki
        </h1>
        <div className="grid grid-cols-3 mt-10 border border-green-500 rounded-full px-40 py-10 bg-white">
          <div className="book-intro-md max-w-sm">
            {t(`wiki.intro`)}
            <br />
            <a
              href="https://provocations.darkmatterlabs.org/treesai-is-implementing-location-based-scoring-in-stuttgart-c54c752bdaaf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bold-intro-sm rounded-full bg-dark-wood-800 my-4 py-2 px-12 text-white-200 shadow-sm hover:bg-dark-wood-700"
            >
              {t(`wiki.cta`)}
            </a>
          </div>
          <div className="col-span-2 max-w-3xl border border-green-600 p-4">
            <img
              className="w-2/3 mx-auto"
              src={i18n.language === "de" ? diagram : diagramEn}
              alt="LBS"
            />
          </div>
        </div>
        {[1, 2, 3].map((n) => (
          <Fragment key={n}>
            <hr className="mx-80 border-8 border-green-600" />
            <div className="grid grid-cols-3 border border-green-500 rounded-full px-40 py-10 bg-white">
              <h3 className="max-w-[200px]">{t(`wiki.q${n}`)}</h3>
              <p className="col-span-2 book-intro-sm max-w-2xl">
                {t(`wiki.a${n}`)}
              </p>
            </div>
          </Fragment>
        ))}
      </div>
      <Footer />
    </div>
  );
}
