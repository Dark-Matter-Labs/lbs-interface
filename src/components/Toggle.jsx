import { Switch } from "@headlessui/react";
import PropTypes from "prop-types";
import classNames from "../lib/classNames";

export default function Toggle({ checked, onChange, label }) {
  return (
    <Switch
      checked={checked}
      onChange={onChange}
      className={classNames(
        checked ? "bg-green-600" : "bg-gray-200",
        "justify-self-end relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2",
      )}
    >
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className={classNames(
          checked ? "translate-x-5" : "translate-x-0",
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
        )}
      />
    </Switch>
  );
}

Toggle.propTypes = {
  checked: PropTypes.bool,
  onChange: PropTypes.func,
  label: PropTypes.string,
};
