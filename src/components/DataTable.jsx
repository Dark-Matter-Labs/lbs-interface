import PropTypes from "prop-types";
import classNames from "../lib/classNames";

/** Bordered table with a coloured header row; `children` are the body rows. */
export default function DataTable({ headings, children }) {
  return (
    <div className="inline-block align-middle rounded-t-[10px] border-green-600 border-l border-r border-b">
      <table className="divide-y divide-green-600">
        <thead>
          <tr>
            {headings.map(({ label, className = "bg-green-500" }) => (
              <th
                key={label}
                scope="col"
                className={classNames(
                  "py-2 px-2 text-left medium-info-sm uppercase text-white first:rounded-tl-[10px] last:rounded-tr-[10px]",
                  className,
                )}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-green-600 bg-white">{children}</tbody>
      </table>
    </div>
  );
}

DataTable.propTypes = {
  headings: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      className: PropTypes.string,
    }),
  ).isRequired,
  children: PropTypes.node,
};
