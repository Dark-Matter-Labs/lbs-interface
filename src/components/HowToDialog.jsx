import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  XMarkIcon,
  ArrowLeftCircleIcon,
  ArrowRightCircleIcon,
} from "@heroicons/react/24/outline";
import classNames from "../lib/classNames";
import LangSwitcher from "./LangSwitcher";

/** Each `body` or `list` entry is a key under `howto.*` in the locales. */
const STEPS = [
  {
    title: "title",
    subtitle: "subtitle",
    list: ["instruction_1", "instruction_2"],
  },
  { title: "search", subtitle: "search_detail" },
  { title: "map", body: "map_detail" },
  { title: "location", body: "location_detail" },
  {
    title: "summary",
    list: [
      "summary_detail_1",
      "summary_detail_2",
      "summary_detail_3",
      "summary_detail_4",
    ],
  },
  { title: "single_risk", body: "single_risk_detail" },
  { title: "filter", body: "filter_detail" },
  { title: "method", body: "method_detail" },
];

export default function HowToDialog() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(true);
  const [step, setStep] = useState(0);
  const { title, subtitle, body, list } = STEPS[step];

  const move = (offset) =>
    setStep((prev) => (prev + offset + STEPS.length) % STEPS.length);

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-[#4A4A4A] bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-lg bg-indigo-600 px-4 pb-4 pt-5 text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
          >
            <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                <span className="sr-only">Close</span>
                <XMarkIcon aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>
            <div className="sm:flex sm:items-start">
              <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                {step === 0 && <LangSwitcher />}
                <DialogTitle
                  as="h3"
                  className={classNames(
                    "medium-intro-lg uppercase text-white-200",
                    step === 0 && "pt-4",
                  )}
                >
                  {t(`howto.${title}`)}
                </DialogTitle>
                {subtitle && (
                  <h4 className="medium-intro-lg text-white-200">
                    {t(`howto.${subtitle}`)}
                  </h4>
                )}
                <hr className="my-4" />
                {body && (
                  <p className="book-info-md text-white-200">
                    {t(`howto.${body}`)}
                  </p>
                )}
                {list && (
                  <ul className="book-info-md text-white-200 list-disc">
                    {list.map((key) => (
                      <li key={key}>{t(`howto.${key}`)}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="mt-5 sm:mt-4 sm:flex ">
              <button
                type="button"
                onClick={() => move(-1)}
                className="inline-flex w-full justify-center rounded-md  px-3 py-2  text-white-200 shadow-sm  sm:ml-3 sm:w-auto"
              >
                <span className="sr-only">Previous</span>
                <ArrowLeftCircleIcon className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="mt-3 inline-flex w-full justify-center rounded-md px-3 py-2 text-white-200 shadow-sm  sm:mt-0 sm:w-auto"
              >
                <span className="sr-only">Next</span>
                <ArrowRightCircleIcon className="h-6 w-6" />
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
