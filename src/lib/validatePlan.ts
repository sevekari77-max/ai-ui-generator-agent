import { UIPlan } from "./planSchema";

const allowedComponents = new Set([
  "Button",
  "Card",
  "Input",
  "Modal",
  "Table",
  "Navbar",
  "Sidebar",
  "Chart",
]);

export function validatePlan(plan: any): UIPlan | null {
  if (!plan || !Array.isArray(plan.layout)) return null;

  function validateElement(element: any): boolean {
    if (!allowedComponents.has(element.component)) {
      return false;
    }

    if (element.children) {
      if (!Array.isArray(element.children)) return false;

      return element.children.every(validateElement);
    }

    return true;
  }

  const isValid = plan.layout.every(validateElement);

  return isValid ? plan : null;
}
