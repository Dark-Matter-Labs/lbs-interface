import { Suspense, lazy, useCallback, useState } from "react";
import { ArrowRightCircleIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "react-i18next";

import { OVERALL } from "../config/hazards";
import { FilterProvider } from "../context/FilterProvider";
import NavBar from "../components/NavBar";
import InfoPanel from "../components/InfoPanel";
import LayerSelector from "../components/LayerSelector";
import HowToDialog from "../components/HowToDialog";

// Mapbox is most of the bundle, so the page is shown before it has loaded.
const LBSMap = lazy(() => import("../components/Map"));

const INITIAL_LAYERS = {
  raster: true,
  topo: false,
  cityTrees: false,
  muniTrees: false,
  greenspace: false,
  neighbors: false,
  popDen: false,
};

const NO_GRID = {};

export default function Home() {
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  const [layers, setLayers] = useState(INITIAL_LAYERS);
  const [activeHazard, setActiveHazard] = useState(OVERALL);
  const [onlyCritical, setOnlyCritical] = useState(false);
  const [currentGrid, setCurrentGrid] = useState(NO_GRID);
  const { t } = useTranslation();

  const toggleLayer = useCallback(
    (key) => setLayers((prev) => ({ ...prev, [key]: !prev[key] })),
    [],
  );

  return (
    <FilterProvider>
      <HowToDialog />
      <div className="h-[100vh] overflow-y-clip">
        <NavBar current="home" />
        <div className="relative">
          <div className="absolute grid grid-cols-2 justify-items-start w-full">
            {showInfoPanel ? (
              <InfoPanel
                activeHazard={activeHazard}
                setActiveHazard={setActiveHazard}
                onClose={() => setShowInfoPanel(false)}
                currentGrid={currentGrid}
                onlyCritical={onlyCritical}
                setOnlyCritical={setOnlyCritical}
              />
            ) : (
              <button
                type="button"
                className="z-10 px-4 py-10 bg-green-600 rounded-r-full flex items-center mt-10 h-20 w-52 text-left"
                onClick={() => setShowInfoPanel(true)}
              >
                <span className="text-white medium-intro-sm">
                  {t("home.box_label")}
                </span>
                <ArrowRightCircleIcon className="text-white-200 w-7 h-7 ml-2" />
              </button>
            )}
            <LayerSelector layers={layers} toggleLayer={toggleLayer} />
          </div>
          <Suspense fallback={<div style={{ height: "93vh" }} />}>
            <LBSMap
              activeHazard={activeHazard}
              setCurrentGrid={setCurrentGrid}
              layers={layers}
              onlyCritical={onlyCritical}
            />
          </Suspense>
        </div>
      </div>
    </FilterProvider>
  );
}
