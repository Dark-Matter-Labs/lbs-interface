import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { ArrowLeftCircleIcon } from "@heroicons/react/24/outline";

import {
  FLOOD_BUILT,
  FLOOD_TRANSPORT,
  HAZARD_TABS,
  OVERALL,
} from "../config/hazards";
import classNames from "../lib/classNames";
import FilterGroup from "./FilterGroup";
import HazardPanel from "./HazardPanel";
import InfoSlideOver from "./InfoSlideOver";
import OverallPanel from "./OverallPanel";
import Toggle from "./Toggle";

function FloodSwitch({ activeHazard, setActiveHazard }) {
  const { t } = useTranslation();
  const option = (hazard) => ({
    type: "button",
    onClick: () => setActiveHazard(hazard),
    className: classNames(
      activeHazard === hazard
        ? "text-green-600"
        : "text-dark-wood-500 hover:text-green-600",
      "book-intro-sm",
    ),
  });

  return (
    <div className="flex gap-x-2 pb-4">
      <button {...option(FLOOD_BUILT)}>{t("info_panel.built")} |</button>
      <button {...option(FLOOD_TRANSPORT)}>
        {t("info_panel.transport_network")}
      </button>
    </div>
  );
}

FloodSwitch.propTypes = {
  activeHazard: PropTypes.number.isRequired,
  setActiveHazard: PropTypes.func.isRequired,
};

export default function InfoPanel({
  activeHazard,
  setActiveHazard,
  onClose,
  currentGrid,
  onlyCritical,
  setOnlyCritical,
}) {
  const { t } = useTranslation();
  const activeTab = HAZARD_TABS.find(({ hazards }) =>
    hazards.includes(activeHazard),
  );
  const isOverall = activeHazard === OVERALL;

  return (
    <div className="bg-white-200 rounded-r-[30px] z-10 w-[42rem] border-b border-r border-l border-green-500">
      <div className="pb-10 max-w-3xl mt-2">
        <div className="pr-4 py-4 bg-green-600 flex flex-row items-center my-auto justify-between rounded-tr-[30px]">
          <span className="medium-intro-sm text-white-200 pl-6">
            {t("info_panel.title")}
          </span>
          <button type="button" onClick={onClose}>
            <span className="sr-only">Close panel</span>
            <ArrowLeftCircleIcon className="text-white-200 w-7 h-7" />
          </button>
        </div>
        <div>
          <div className="sm:hidden">
            <label htmlFor="tabs" className="sr-only">
              Select a tab
            </label>
            <select
              id="tabs"
              name="tabs"
              className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:book-info-sm"
              value={activeTab.hazards[0]}
              onChange={(e) => setActiveHazard(Number(e.target.value))}
            >
              {HAZARD_TABS.map(({ label, hazards }) => (
                <option key={label} value={hazards[0]}>
                  {t(`info_panel.${label}`)}
                </option>
              ))}
            </select>
          </div>
          <div className="hidden sm:block px-4">
            <div className="border-b border-gray-200">
              <span className="book-intro-sm">
                {t("info_panel.neighbor_label")}: {currentGrid.stadtbezirk}
              </span>
              <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                {HAZARD_TABS.map((tab) => (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => setActiveHazard(tab.hazards[0])}
                    className={classNames(
                      tab === activeTab
                        ? "border-green-600 text-green-600"
                        : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700",
                      "whitespace-nowrap border-b-2 py-4 px-1 bold-intro-sm",
                    )}
                  >
                    {t(`info_panel.${tab.label}`)}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
        <div className="px-4 pt-4">
          <div className="flex justify-between items-center pb-2">
            <span className="book-info-md">
              {t(isOverall ? "info_panel.overall_title" : "info_panel.chain")}
            </span>
            <div className="flex items-baseline">
              <span className="pr-2 book-info-sm">
                {t("info_panel.critical_filter_0")}
              </span>
              <Toggle
                checked={onlyCritical}
                onChange={setOnlyCritical}
                label="Critical or all"
              />
              <span className="px-2 book-info-sm">
                {t("info_panel.critical_filter_1")}
              </span>
              <InfoSlideOver label="filter" />
              <FilterGroup />
            </div>
          </div>
          {activeTab.hazards.length > 1 && (
            <FloodSwitch
              activeHazard={activeHazard}
              setActiveHazard={setActiveHazard}
            />
          )}
          {isOverall ? (
            <OverallPanel currentGrid={currentGrid} />
          ) : (
            <HazardPanel hazard={activeHazard} currentGrid={currentGrid} />
          )}
        </div>
      </div>
    </div>
  );
}

InfoPanel.propTypes = {
  activeHazard: PropTypes.number.isRequired,
  setActiveHazard: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  currentGrid: PropTypes.object.isRequired,
  onlyCritical: PropTypes.bool.isRequired,
  setOnlyCritical: PropTypes.func.isRequired,
};
