import PropTypes from "prop-types";
import { ResponsiveRadar } from "@nivo/radar";

const LabelComponent = ({ id, x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <text y={10} x={-10} style={{ fontSize: 7, fill: "#607D8B" }}>
      {id.substring(0, 10)}
    </text>
  </g>
);

LabelComponent.propTypes = {
  id: PropTypes.string,
  x: PropTypes.number,
  y: PropTypes.number,
};

export default function RiskRadar({ data }) {
  return (
    <div>
      <ResponsiveRadar
        data={data}
        gridLabel={LabelComponent}
        keys={["val"]}
        gridShape="linear"
        indexBy="attribute"
        margin={{ top: 20, right: 40, bottom: 20, left: 40 }}
        colors={["#1EB792", "#2F3130", "#4F46E5"]}
        borderColor={{ from: "color" }}
        dotSize={5}
        blendMode="multiply"
        animate={false}
        maxValue={100}
      />
    </div>
  );
}

RiskRadar.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      attribute: PropTypes.string.isRequired,
      val: PropTypes.number.isRequired,
    }),
  ).isRequired,
};
