import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import classNames from "../lib/classNames";

export default function RiskLegend({ gradient, narrow = false }) {
  const { t } = useTranslation();
  return (
    <div className="flex">
      <div
        className={classNames(
          "ml-4 mt-4 rounded-[10px] w-12 h-36 py-10 px-4 bg-gradient-to-b",
          gradient,
        )}
      ></div>
      <div className="flex flex-col mt-4 ml-2 mr-4 justify-between">
        <div className={classNames("book-info-sm", narrow && "max-w-[90px]")}>
          {t("info_panel.overall_legend_top")}
        </div>
        <div className="book-info-sm">
          {t("info_panel.overall_legend_bottom")}
        </div>
      </div>
    </div>
  );
}

RiskLegend.propTypes = {
  gradient: PropTypes.string.isRequired,
  narrow: PropTypes.bool,
};
