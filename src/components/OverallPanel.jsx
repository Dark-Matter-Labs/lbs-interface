import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import {
  OVERALL_RADAR,
  OVERALL_SCORES,
  OVERALL_STATS,
} from "../config/hazards";
import { formatValue } from "../lib/formatValue";
import DataInfoPopover from "./DataInfoPopover";
import DataTable from "./DataTable";
import InfoSlideOver from "./InfoSlideOver";
import RiskRadar from "./RadarChart";
import RiskLegend from "./RiskLegend";

const cell = "py-2 px-2 book-info-sm text-gray-900";

export default function OverallPanel({ currentGrid }) {
  const { t } = useTranslation();

  return (
    <>
      <div className="grid grid-cols-2 border-t border-t-green-600">
        <div className="pt-2 border-r border-r-green-600">
          <span className="book-info-sm uppercase">
            {t("info_panel.legend")}
          </span>
          <InfoSlideOver label="topLegendOverall" />
          <RiskLegend gradient="from-indigo-400 to-green-600" narrow />
        </div>
        <div>
          {OVERALL_STATS.map(({ label, description, ...value }) => (
            <div
              key={label}
              className="flex justify-between py-4 border-b border-b-green-600 mx-5 last:border-b-0"
            >
              <span className="px-8 medium-intro-sm">
                {formatValue(currentGrid, value)}
              </span>
              <span className="book-info-sm text-right uppercase">
                {t(`info_panel.${label}`)}
                <DataInfoPopover description={t(`info_panel.${description}`)} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <hr className="-mx-4 border-4 border-green-600" />
      <InfoSlideOver label="bottomTableOverall" />
      <div className="grid grid-cols-2 mt-1 overflow-y-scroll h-[27vh]">
        <div className="flow-root">
          <DataTable
            headings={["risk", "exposure", "score"].map((key) => ({
              label: t(`info_panel.${key}`),
            }))}
          >
            {OVERALL_SCORES.map(({ label, affects, field }) => (
              <tr key={field}>
                <td className={cell}>{t(`info_panel.${label}`)}</td>
                <td className={cell}>{t(`info_panel.${affects}`)}</td>
                <td className={`${cell} text-right`}>
                  {formatValue(currentGrid, { field, digits: 0 })}
                </td>
              </tr>
            ))}
          </DataTable>
        </div>
        <RiskRadar
          data={OVERALL_RADAR.map(({ label, field }) => ({
            attribute: t(`info_panel.${label}`),
            val: Number(currentGrid[field] ?? 0),
          }))}
        />
      </div>
    </>
  );
}

OverallPanel.propTypes = {
  currentGrid: PropTypes.object.isRequired,
};
