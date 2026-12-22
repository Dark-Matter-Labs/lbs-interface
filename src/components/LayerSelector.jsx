import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import classNames from "../lib/classNames";
import Toggle from "./Toggle";

function Section({ title, className, children }) {
  return (
    <div
      className={classNames(
        "bg-dark-wood-800 px-2 py-2 rounded-[10px]",
        className,
      )}
    >
      <span className="text-center book-info-sm uppercase text-dark-wood-300">
        {title}
      </span>
      <hr className="border-1 border-white" />
      {children}
    </div>
  );
}

Section.propTypes = {
  title: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node,
};

function LayerButton({ label, active, onClick, narrow = false }) {
  return (
    <div className="flex justify-between items-center my-2">
      <span
        className={classNames(
          "text-green-600 book-info-sm",
          narrow && "max-w-[20px]",
        )}
      >
        {label}
      </span>
      <button
        type="button"
        aria-label={label}
        aria-pressed={active}
        onClick={onClick}
        className={classNames(
          active ? "bg-green-600" : "bg-dark-wood-700",
          "bold-intro-sm inline-flex justify-center rounded-full border border-transparent  py-4 px-4 border-white ml-2",
        )}
      />
    </div>
  );
}

LayerButton.propTypes = {
  label: PropTypes.string,
  active: PropTypes.bool,
  onClick: PropTypes.func,
  narrow: PropTypes.bool,
};

export default function LayerSelector({ layers, toggleLayer }) {
  const { t } = useTranslation();
  const button = (key) => ({
    active: layers[key],
    onClick: () => toggleLayer(key),
  });

  return (
    <div className="mt-[8.5rem] justify-self-end z-10 mr-2">
      <div className="mx-10">
        <Section title={t("filter.background")} className="my-4">
          <LayerButton label="Raster" {...button("raster")} />
          <div className="flex justify-between my-2">
            <span className="text-white book-info-sm">
              {t("filter.simple")} / <br />
              <span className="text-green-600">{t("filter.satellite")}</span>
            </span>
            <Toggle
              checked={layers.topo}
              onChange={() => toggleLayer("topo")}
              label={t("filter.satellite")}
            />
          </div>
        </Section>

        <Section title={t("filter.tree_layer")} className="my-4">
          <LayerButton
            label={t("filter.state_trees")}
            {...button("cityTrees")}
            narrow
          />
          <LayerButton
            label={t("filter.city_trees")}
            {...button("muniTrees")}
            narrow
          />
          <LayerButton
            label={t("filter.greenspace")}
            {...button("greenspace")}
          />
        </Section>

        <Section title={t("filter.additional")}>
          <LayerButton label={t("filter.city")} {...button("neighbors")} />
          <LayerButton
            label={t("filter.population_density")}
            {...button("popDen")}
          />
        </Section>

        {layers.popDen && (
          <div className="bg-white border-2 border-dark-wood-300 px-2 py-4 rounded-[10px] mt-2">
            <p className="medium-info-sm text-dark-wood-800">
              {t("filter.key")}
            </p>
            <div className="ml-4 mt-4 rounded-[10px] w-28 h-4 py-2 px-10 bg-gradient-to-r from-[#EDF8FB] via-[#95A2CD] to-[#810f7b]"></div>
          </div>
        )}
      </div>
    </div>
  );
}

LayerSelector.propTypes = {
  layers: PropTypes.objectOf(PropTypes.bool).isRequired,
  toggleLayer: PropTypes.func.isRequired,
};
