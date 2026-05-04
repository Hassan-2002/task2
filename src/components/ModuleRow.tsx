import { useFormikContext } from "formik";
import type { Module, Category } from "../data/workflowData";
import CheckIcon from "./CheckIcon";

interface Props {
  module: Module;
  categoryIndex: number;
  moduleIndex: number;
  isEditMode: boolean;
  saved: Module | undefined;
  showHighlights: boolean;
  showMandate: boolean;
}

const ROLE_FIELDS = [
  { field: "reviewer" as const, label: "L1" },
  { field: "approver" as const, label: "L2" },
  { field: "executor" as const, label: "L3" },
];

function ModuleRow({ module, categoryIndex, moduleIndex, isEditMode, saved, showHighlights, showMandate }: Props) {
  const { setFieldValue } = useFormikContext<{ categories: Category[] }>();
  const basePath = `categories[${categoryIndex}].modules[${moduleIndex}]`;

  function didChange(field: keyof Module) {
    if (!showHighlights || !saved) return false;
    return module[field] !== saved[field];
  }

  function toggle(field: string) {
    const current = module[field as keyof Module];
    setFieldValue(`${basePath}.${field}`, !current);
  }

  if (!isEditMode) {
    return (
      <div className="grid grid-cols-12 px-6 py-2.5 items-center">
        <div className="col-span-4 pl-6 font-medium text-gray-800">{module.name}</div>

        {ROLE_FIELDS.map(({ field, label }) => (
          <div key={field} className="col-span-2 flex items-center justify-center gap-1.5">
            {module[field] && (
              <span className={field === "executor" && module.executorCount > 1 ? "relative inline-flex items-center" : ""}>
                <span className="flex items-center gap-1.5">
                  <CheckIcon />
                  <span className="font-medium text-gray-800">{label}</span>
                </span>
                {field === "executor" && module.executorCount > 1 && (
                  <span className="absolute -top-1.5 -right-4 flex items-center justify-center min-w-[16px] h-4 px-0.5 rounded-sm bg-blue-500 text-white text-[10px] font-bold leading-none">
                    {module.executorCount}
                  </span>
                )}
              </span>
            )}
          </div>
        ))}

        <div className="col-span-2 text-center font-medium text-gray-800">
          {showMandate ? "Auto" : ""}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-12 px-6 py-2.5 items-center">
      <div className="col-span-4 pl-6 font-medium text-gray-800">{module.name}</div>

      {ROLE_FIELDS.map(({ field, label }) => {
        const changed = didChange(field);
        const checked = module[field];
        return (
          <div key={field} className="col-span-2 flex justify-center">
            <label onClick={() => toggle(field)} className="flex items-center gap-2 px-2 py-1 rounded cursor-pointer">
              <span className={`inline-flex items-center justify-center w-5 h-5 rounded border-2 border-gray-300 transition-colors ${changed ? "bg-amber-600" : "bg-white"}`}>
                {checked && <CheckIcon className={`w-3.5 h-3.5 ${changed ? "text-white" : "text-blue-500"}`} strokeWidth={2.5} />}
              </span>
              <span className="font-medium text-gray-700">{label}</span>
            </label>
          </div>
        );
      })}

      <div className="col-span-2 flex justify-center">
        {showMandate ? (
          <div className="flex items-center gap-2 px-2 py-1 rounded">
            <button
              type="button"
              onClick={() => toggle("mandate")}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                didChange("mandate") ? "bg-amber-600" : module.mandate ? "bg-blue-500" : "bg-gray-300"
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${module.mandate ? "translate-x-6" : "translate-x-1"}`} />
            </button>
            <span className="font-medium text-gray-500">Auto</span>
          </div>
        ) : (
          <span className="font-medium text-gray-800">Auto</span>
        )}
      </div>
    </div>
  );
}

export default ModuleRow;
