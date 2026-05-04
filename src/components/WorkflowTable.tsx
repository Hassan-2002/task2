import type { FormikErrors } from "formik";
import type { Category } from "../data/workflowData";
import CategoryAccordion from "./CategoryAccordion";

interface Props {
  categories: Category[];
  isEditMode: boolean;
  lastSaved: Category[];
  errors: FormikErrors<{ categories: Category[] }>;
  showHighlights: boolean;
}

function WorkflowTable({ categories, isEditMode, lastSaved, errors, showHighlights }: Props) {
  function getErrorForCategory(index: number): string | undefined {
    const list = errors?.categories;
    if (!list || !Array.isArray(list)) return undefined;

    const entry = list[index];
    if (!entry) return undefined;
    if (typeof entry === "string") return entry;

    const modulesErr = (entry as Record<string, unknown>).modules;
    return typeof modulesErr === "string" ? modulesErr : undefined;
  }

  return (
    <div>
      <div className="grid grid-cols-12 px-6 py-4 border-b border-gray-200 text-sm font-bold text-gray-400 uppercase tracking-wider">
        <div className="col-span-4">Features</div>
        <div className="col-span-2 text-center">Reviewer</div>
        <div className="col-span-2 text-center">Approver</div>
        <div className="col-span-2 text-center">Executor</div>
        <div className="col-span-2 text-center flex items-center justify-center gap-1">
          Mandate
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4">
            <circle cx="12" cy="12" r="9" fill="rgb(156,163,175)" />
            <path strokeLinecap="round" strokeLinejoin="round" fill="none" stroke="white" strokeWidth={1.5} d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M12 8.25h.008v.008H12V8.25Z" />
          </svg>
          
        </div>
      </div>

      {categories.map((cat, i) => (
        <CategoryAccordion
          key={cat.categoryId}
          category={cat}
          categoryIndex={i}
          isEditMode={isEditMode}
          saved={lastSaved[i]}
          validationError={getErrorForCategory(i)}
          startExpanded={i < 2}
          showHighlights={showHighlights}
        />
      ))}
    </div>
  );
}

export default WorkflowTable;
