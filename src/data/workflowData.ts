export interface Module {
  moduleId: string;
  name: string;
  reviewer: boolean;
  approver: boolean;
  executor: boolean;
  executorCount: number;
  mandate: boolean;
}

export interface Category {
  categoryId: string;
  categoryName: string;
  showMandate: boolean;
  modules: Module[];
}

export type WorkflowData = Category[];

export const initialWorkflowData: WorkflowData = [
  {
    categoryId: "beneficiaries",
    categoryName: "Beneficiaries",
    showMandate: false,
    modules: [
      { moduleId: "beneficiaries-main", name: "Beneficiaries", reviewer: false, approver: false, executor: false, executorCount: 2, mandate: false }
    ]
  },
  {
    categoryId: "bills",
    categoryName: "Bills",
    showMandate: true,
    modules: [
      { moduleId: "bills-moi", name: "Ministry of Interior (MOI)", reviewer: false, approver: false, executor: false, executorCount: 2, mandate: false },
      { moduleId: "bills-one-time", name: "One-time payment", reviewer: false, approver: false, executor: false, executorCount: 2, mandate: false },
      { moduleId: "bills-manage", name: "Add & manage bills", reviewer: false, approver: false, executor: false, executorCount: 2, mandate: false },
      { moduleId: "bills-sadad", name: "Bulk SADAD Bills", reviewer: false, approver: false, executor: false, executorCount: 2, mandate: false }
    ]
  },
  {
    categoryId: "cards",
    categoryName: "Cards",
    showMandate: true,
    modules: [
      { moduleId: "cards-management", name: "Card Management", reviewer: false, approver: false, executor: false, executorCount: 1, mandate: false }
    ]
  },
  {
    categoryId: "expenses",
    categoryName: "Expenses",
    showMandate: true,
    modules: [
      { moduleId: "expenses-tracking", name: "Expense Tracking", reviewer: false, approver: false, executor: false, executorCount: 1, mandate: false }
    ]
  },
  {
    categoryId: "payly-business",
    categoryName: "Payly Business",
    showMandate: true,
    modules: [
      { moduleId: "payly-integration", name: "Payly Integration", reviewer: false, approver: false, executor: false, executorCount: 1, mandate: false }
    ]
  },
  {
    categoryId: "payments",
    categoryName: "Payments",
    showMandate: true,
    modules: [
      { moduleId: "payments-processing", name: "Payment Processing", reviewer: false, approver: false, executor: false, executorCount: 1, mandate: false }
    ]
  }
];

const STORAGE_KEY = "workflowData";

export function loadWorkflowFromStorage(): WorkflowData {
  const storedData = localStorage.getItem(STORAGE_KEY);
  if (storedData) {
    const parsed: WorkflowData = JSON.parse(storedData);
    return parsed.map((category, index) => ({
      ...category,
      showMandate: initialWorkflowData[index]?.showMandate ?? true,
    }));
  }
  return JSON.parse(JSON.stringify(initialWorkflowData));
}

export function saveWorkflowToStorage(data: WorkflowData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function hasExistingSavedData(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}
