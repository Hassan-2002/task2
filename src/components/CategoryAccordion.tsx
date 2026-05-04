import { useState } from "react";
import { useFormikContext } from "formik";
import type { Category } from "../data/workflowData";
import ModuleRow from "./ModuleRow";
import CheckIcon from "./CheckIcon";

interface Props {
  category: Category;
  categoryIndex: number;
  isEditMode: boolean;
  saved: Category | undefined;
  validationError: string | undefined;
  startExpanded: boolean;
  showHighlights: boolean;
}

const SUMMARY_ROLES = [
  { field: "reviewer" as const, label: "L1" },
  { field: "approver" as const, label: "L2" },
  { field: "executor" as const, label: "L3" },
];

function CategoryAccordion({
  category,
  categoryIndex,
  isEditMode,
  saved,
  validationError,
  startExpanded,
  showHighlights,
}: Props) {
  const [expanded, setExpanded] = useState(startExpanded);
  const [headerMandateOn, setHeaderMandateOn] = useState(false);
  const { setFieldValue } = useFormikContext<{ categories: Category[] }>();

  const hasRole = {
    reviewer: category.modules.some((m) => m.reviewer),
    approver: category.modules.some((m) => m.approver),
    executor: category.modules.some((m) => m.executor),
  };

  function toggleAllMandates() {
    const newValue = !headerMandateOn;
    setHeaderMandateOn(newValue);
    category.modules.forEach((_, modIndex) => {
      setFieldValue(`categories[${categoryIndex}].modules[${modIndex}].mandate`, newValue);
    });
  }

  function renderCategorySummaryColumns() {
    if (isEditMode) {
      return (
        <>
          {SUMMARY_ROLES.map(({ field, label }) => (
            <div key={field} className="col-span-2 flex items-center justify-center gap-1.5">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded border-2 border-gray-300 bg-white">
                {hasRole[field] && <CheckIcon className="w-3.5 h-3.5 text-blue-500" strokeWidth={2.5} />}
              </span>
              <span className="font-medium text-gray-700">{label}</span>
            </div>
          ))}
          <div className="col-span-2 flex justify-center">
            {category.showMandate ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleAllMandates}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${headerMandateOn ? "bg-blue-500" : "bg-gray-300"}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${headerMandateOn ? "translate-x-6" : "translate-x-1"}`} />
                </button>
                <span className="font-medium text-gray-500">Auto</span>
              </div>
            ) : (
              <span className="font-medium text-gray-800">Auto</span>
            )}
          </div>
        </>
      );
    }

    return (
      <>
        {SUMMARY_ROLES.map(({ field, label }) => (
          <div key={field} className="col-span-2 flex items-center justify-center gap-1.5">
            {hasRole[field] && (
              <>
                <CheckIcon />
                <span className="font-medium text-gray-800">{label}</span>
              </>
            )}
          </div>
        ))}
        <div className="col-span-2 text-center font-medium text-gray-800">
          {category.showMandate ? "Auto" : ""}
        </div>
      </>
    );
  }

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <div className="grid grid-cols-12 px-6 py-2.5 items-center">
        <div className="col-span-4 flex items-center gap-3">
          <span className="font-semibold text-gray-800 text-lg">
            {category.categoryName}
          </span>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-sm text-blue-500 hover:text-blue-600 font-medium"
          >
            {expanded ? "View less" : "View All"}
          </button>
        </div>

        {renderCategorySummaryColumns()}
      </div>

      {expanded &&
        category.modules.map((mod, modIndex) => (
          <ModuleRow
            key={mod.moduleId}
            module={mod}
            categoryIndex={categoryIndex}
            moduleIndex={modIndex}
            isEditMode={isEditMode}
            saved={saved?.modules?.[modIndex]}
            showHighlights={showHighlights}
            showMandate={category.showMandate}
          />
        ))}

      {validationError && isEditMode && (
        <div className="px-6 pb-3 text-sm text-red-500 font-medium">
          {validationError}
        </div>
      )}
    </div>
  );
}

export default CategoryAccordion;
