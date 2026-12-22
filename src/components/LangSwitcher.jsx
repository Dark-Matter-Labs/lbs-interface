import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../i18n";

export default function LangSwitcher() {
  const { i18n } = useTranslation();

  return (
    <select
      name="lang"
      aria-label="Language"
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      className="bold-intro-sm rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 uppercase"
      value={i18n.language}
    >
      {LANGUAGES.map((lang) => (
        <option key={lang} value={lang}>
          {lang}
        </option>
      ))}
    </select>
  );
}
