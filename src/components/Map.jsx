import { useContext, useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import PropTypes from "prop-types";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";
import "./Map.css";

import {
  GRID_DATA,
  GRID_SOURCE,
  MAP_STYLES,
  OVERLAYS,
  RASTER_LAYER,
  RISK_LAYER,
  fillColor,
  rasterLayer,
  riskLayer,
} from "../config/mapLayers";
import { RISK_LAYERS } from "../config/riskLayers";
import { FilterContext } from "../context/FilterContext";
import { buildRiskFilter } from "../lib/riskFilter";

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

const visibility = (visible) => (visible ? "visible" : "none");

/** Shows or hides an overlay, downloading its data the first time. */
function setOverlay(map, { data, ...layer }, visible) {
  if (map.getLayer(layer.id)) {
    map.setLayoutProperty(layer.id, "visibility", visibility(visible));
  } else if (visible) {
    map.addSource(layer.id, { type: "geojson", data });
    map.addLayer({ ...layer, source: layer.id });
  }
}

/** Highlights hovered and clicked grid cells and reports the clicked cell. */
function addGridInteractions(map, setCurrentGrid) {
  const active = { hover: null, click: null };

  const activate = (state, id) => {
    if (active[state] === id) return;
    if (active[state] !== null) {
      map.setFeatureState(
        { source: GRID_SOURCE, id: active[state] },
        { [state]: false },
      );
    }
    if (id !== null) {
      map.setFeatureState({ source: GRID_SOURCE, id }, { [state]: true });
    }
    active[state] = id;
  };

  map.on("mousemove", RISK_LAYER, (e) => activate("hover", e.features[0].id));
  map.on("mouseleave", RISK_LAYER, () => activate("hover", null));
  map.on("click", RISK_LAYER, (e) => {
    activate("click", e.features[0].id);
    setCurrentGrid(e.features[0].properties);
  });

  // Feature state is lost with the old style, so restore the selection.
  return () => {
    const selected = active.click;
    active.hover = null;
    active.click = null;
    activate("click", selected);
  };
}

export default function LBSMap({
  activeHazard,
  setCurrentGrid,
  layers,
  onlyCritical,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const styleUrl = layers.topo ? MAP_STYLES.satellite : MAP_STYLES.simple;
  const styleUrlRef = useRef(styleUrl);
  // Sources and layers can only be changed once the current style has loaded.
  const [styleReady, setStyleReady] = useState(false);
  const { filters } = useContext(FilterContext);
  const risk = RISK_LAYERS[activeHazard];

  useEffect(() => {
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: styleUrlRef.current,
      center: [9.07, 48.78],
      zoom: 11,
      accessToken: MAPBOX_TOKEN,
    });
    mapRef.current = map;

    map.addControl(new mapboxgl.NavigationControl());
    map.addControl(
      new MapboxGeocoder({
        accessToken: MAPBOX_TOKEN,
        mapboxgl,
        language: "de-DE",
        countries: "DE",
        collapsed: true,
      }),
      "top-right",
    );

    const restoreSelection = addGridInteractions(map, setCurrentGrid);

    // Fires for the first style and again after every setStyle call.
    map.on("style.load", () => {
      map.addSource(GRID_SOURCE, { type: "geojson", data: GRID_DATA });
      map.addLayer(riskLayer(RISK_LAYERS[0]));
      map.addLayer(rasterLayer);
      restoreSelection();
      setStyleReady(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [setCurrentGrid]);

  useEffect(() => {
    if (!styleReady) return;
    mapRef.current.setPaintProperty(RISK_LAYER, "fill-color", fillColor(risk));
  }, [styleReady, risk]);

  useEffect(() => {
    if (!styleReady) return;
    mapRef.current.setFilter(
      RISK_LAYER,
      buildRiskFilter({ risk, onlyCritical, filters }),
    );
  }, [styleReady, risk, onlyCritical, filters]);

  useEffect(() => {
    if (!styleReady) return;
    const map = mapRef.current;
    map.setLayoutProperty(
      RASTER_LAYER,
      "visibility",
      visibility(layers.raster),
    );
    for (const [key, overlay] of Object.entries(OVERLAYS)) {
      for (const layer of overlay) setOverlay(map, layer, layers[key]);
    }
  }, [styleReady, layers]);

  // Runs last, because the effects above need the current style.
  useEffect(() => {
    if (styleUrlRef.current === styleUrl) return;
    styleUrlRef.current = styleUrl;
    setStyleReady(false);
    // Without a diff, "style.load" always fires.
    mapRef.current.setStyle(styleUrl, { diff: false });
  }, [styleUrl]);

  return (
    <div className="overflow-hidden">
      <div style={{ height: "93vh" }} ref={containerRef}></div>
    </div>
  );
}

LBSMap.propTypes = {
  activeHazard: PropTypes.number.isRequired,
  setCurrentGrid: PropTypes.func.isRequired,
  layers: PropTypes.objectOf(PropTypes.bool).isRequired,
  onlyCritical: PropTypes.bool,
};
