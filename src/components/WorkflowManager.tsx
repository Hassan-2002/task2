import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  loadWorkflowFromStorage,
  saveWorkflowToStorage,
  hasExistingSavedData,
  type Category,
} from "../data/workflowData";
import WorkflowTable from "./WorkflowTable";

const schema = Yup.object({
  categories: Yup.array().of(
    Yup.object({
      categoryId: Yup.string().required(),
      categoryName: Yup.string().required(),
      modules: Yup.array().test(
        "min-one-role",
        "At least one module must have a role selected in this category",
        (modules) => {
          if (!modules || modules.length === 0) return false;
          return modules.some(
            (m: Record<string, unknown>) => m.reviewer || m.approver || m.executor
          );
        }
      ),
    })
  ),
});

function WorkflowManager() {
  const [editing, setEditing] = useState(false);
  const [lastSaved, setLastSaved] = useState<Category[]>(() => loadWorkflowFromStorage());
  const [hasSavedBefore, setHasSavedBefore] = useState(hasExistingSavedData);

  function enterEditMode() {
    setEditing(true);
  }

  function cancelEditing(resetForm: () => void) {
    resetForm();
    setEditing(false);
  }

  function saveWorkflow(values: { categories: Category[] }) {
    saveWorkflowToStorage(values.categories);
    setLastSaved(structuredClone(values.categories));
    setHasSavedBefore(true);
    setEditing(false);
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <Formik
        initialValues={{ categories: lastSaved }}
        validationSchema={schema}
        onSubmit={saveWorkflow}
        enableReinitialize
      >
        {({ values, errors, resetForm, submitCount }) => (
          <Form>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-semibold text-gray-800">
                Module-based workflow
              </h1>
              {!editing && (
                <button
                  type="button"
                  onClick={enterEditMode}
                  className="px-8 py-2.5 text-blue-400 border border-blue-300 rounded-md font-bold hover:bg-blue-400 hover:cursor-pointer hover:text-white transition-colors"
                >
                  Edit
                </button>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg">
              <WorkflowTable
                categories={values.categories}
                isEditMode={editing}
                lastSaved={lastSaved}
                errors={submitCount > 0 ? errors : {}}
                showHighlights={hasSavedBefore && editing}
              />
            </div>

            {editing && (
              <div className="flex items-center justify-between mt-6">
                <p className="text-sm text-gray-400">
                  Note:{" "}
                  <span className="text-amber-500">
                    New/edited fields are highlighted
                  </span>
                </p>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => cancelEditing(resetForm)}
                    className="px-8 py-2.5 text-blue-400 border border-blue-300 rounded-md font-bold hover:bg-blue-400 hover:cursor-pointer hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-2.5 bg-amber-500 text-white rounded-md font-bold hover:bg-amber-600 hover:cursor-pointer transition-colors"
                  >
                    Update
                  </button>
                </div>
              </div>
            )}
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default WorkflowManager;
