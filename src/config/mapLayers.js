// For more information on data-driven styles, see https://www.mapbox.com/help/gl-dds-ref/

export const MAP_STYLES = {
  simple: "mapbox://styles/sofiadarkmatterlabs/clzl33vl8002w01pj3ex8b0ng",
  satellite: "mapbox://styles/mapbox/satellite-v9",
};

export const GRID_SOURCE = "lbs-source";
export const GRID_DATA = "/data/250LBS_Stuttgart.geojson";
export const RISK_LAYER = "risk-layer";
export const RASTER_LAYER = "raster-layer";

const whenState = (state, active, inactive) => [
  "case",
  ["boolean", ["feature-state", state], false],
  active,
  inactive,
];

export const fillColor = ({ property, stops }) => ({ property, stops });

export const riskLayer = (risk) => ({
  id: RISK_LAYER,
  type: "fill",
  source: GRID_SOURCE,
  paint: {
    "fill-color": fillColor(risk),
    "fill-opacity": whenState("click", 0.8, 0.6),
    "fill-outline-color": whenState("hover", "#FFFFFF", "transparent"),
  },
});

export const rasterLayer = {
  id: RASTER_LAYER,
  type: "line",
  source: GRID_SOURCE,
  paint: {
    "line-width": whenState("hover", 2, 0.2),
    "line-color": whenState("hover", "#FFFFFF", "#00f900"),
  },
};

const treePaint = {
  "circle-radius": 5,
  "circle-color": "#3FAD76",
  "circle-opacity": 0.4,
};

/**
 * Optional overlays, keyed by their toggle. Each one is downloaded the first
 * time it is switched on, because the files are large.
 */
export const OVERLAYS = {
  cityTrees: [
    {
      id: "state-tree-layer",
      type: "circle",
      data: "/data/state_trees.geojson",
      paint: treePaint,
    },
  ],
  muniTrees: [
    {
      id: "m-tree-layer-n",
      type: "circle",
      data: "/data/Municipal_Trees_North.geojson",
      paint: treePaint,
    },
    {
      id: "m-tree-layer-s",
      type: "circle",
      data: "/data/Municipal_Trees_South.geojson",
      paint: treePaint,
    },
  ],
  greenspace: [
    {
      id: "greenspace-layer",
      type: "fill",
      data: "/data/parks_greenspace.geojson",
      paint: { "fill-color": "#b2df8a" },
    },
  ],
  popDen: [
    {
      id: "pop-den-layer",
      type: "fill",
      data: "/data/population_density.geojson",
      paint: {
        "fill-color": [
          "interpolate",
          ["linear"],
          ["number", ["get", "_Populatio"]],
          14,
          "#edf8fb",
          127,
          "#d4e5f1",
          3485,
          "#bad2e6",
          5084,
          "#a6bbda",
          6692,
          "#95a2cd",
          8030,
          "#8b88bf",
          9920,
          "#896bb2",
          12886,
          "#874ea2",
          17147,
          "#842e8f",
          34605,
          "#810f7b",
        ],
        "fill-opacity": 0.4,
      },
    },
  ],
  neighbors: [
    {
      id: "neighbor-boundary",
      type: "line",
      data: "/data/Stadbezirk-neighbourhood.geojson",
      paint: { "line-color": "#000000", "line-width": 1 },
    },
  ],
};
