import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { HAZARD_PANELS } from "../config/hazards";
import { formatValue } from "../lib/formatValue";
import DataInfoPopover from "./DataInfoPopover";
import DataTable from "./DataTable";
import InfoSlideOver from "./InfoSlideOver";
import RiskRadar from "./RadarChart";
import RiskLegend from "./RiskLegend";

const cell = "py-2 px-2 book-info-sm";

export default function HazardPanel({ hazard, currentGrid }) {
  const { t, i18n } = useTranslation();
  const {
    prefix,
    images,
    legend,
    gradient,
    indicators,
    summary,
    summaryDigits,
    radar,
  } = HAZARD_PANELS[hazard];

  const summaryRows = [
    ...summary.map(({ label, suffix }) => ({
      label,
      field: `${prefix}_${suffix}`,
      digits: summaryDigits,
    })),
    { label: "risk_level", field: `${prefix}_risk_score`, digits: 0 },
  ];

  return (
    <>
      <img
        src={images[i18n.language] ?? images.en}
        alt={t("info_panel.chain")}
        className="w-[80%] pb-4"
      />
      <hr className="-mx-4 border-4 border-green-600" />
      <div className="flex py-4">
        <div>
          <span className="book-info-sm">{t("info_panel.legend")}</span>
          <InfoSlideOver label={legend} />
          <p className="book-info-md pt-1">{t("info_panel.risk_score")}</p>
          <RiskLegend gradient={gradient} />
        </div>
        <div className="mt-2 h-48 overflow-y-scroll">
          <DataTable
            headings={[
              { label: t("info_panel.indicator") },
              { label: t("info_panel.value") },
              { label: t("info_panel.class") },
              { label: t("info_panel.weight"), className: "bg-dark-wood-700" },
            ]}
          >
            {indicators.map(
              ({
                label,
                description = `${label}_describe`,
                category,
                weight,
                ...value
              }) => (
                <tr key={label}>
                  <td className={`${cell} text-gray-900`}>
                    {t(`info_panel.${label}`)}
                    <DataInfoPopover
                      description={t(`info_panel.${description}`)}
                    />
                  </td>
                  <td className="py-2 px-2 medium-intro-sm text-green-600">
                    {formatValue(currentGrid, value)}
                  </td>
                  <td className={`${cell} text-gray-900`}>
                    {category && t(`info_panel.${category}`)}
                  </td>
                  <td className={`${cell} text-dark-wood-700 text-right`}>
                    {weight}
                  </td>
                </tr>
              ),
            )}
          </DataTable>
        </div>
      </div>
      <hr className="-mx-4 border-4 border-green-600" />
      <div className="grid grid-cols-2 overflow-y-scroll h-[27vh]">
        <div className="flow-root">
          <InfoSlideOver label="bottomTable" />
          <div>
            <DataTable
              headings={[
                { label: t("info_panel.region_selected") },
                { label: t("info_panel.value") },
              ]}
            >
              {summaryRows.map(({ label, ...value }) => (
                <tr key={label}>
                  <td className={`${cell} text-gray-900`}>
                    {t(`info_panel.${label}`)}
                  </td>
                  <td className={`${cell} text-green-600 text-right`}>
                    {formatValue(currentGrid, value)}
                  </td>
                </tr>
              ))}
            </DataTable>
          </div>
        </div>
        <RiskRadar
          data={radar.map(({ label, suffix }) => ({
            attribute: t(`info_panel.${label}`),
            val: Number(currentGrid[`${prefix}_${suffix}`] ?? 0),
          }))}
        />
      </div>
    </>
  );
}

HazardPanel.propTypes = {
  hazard: PropTypes.number.isRequired,
  currentGrid: PropTypes.object.isRequired,
};
