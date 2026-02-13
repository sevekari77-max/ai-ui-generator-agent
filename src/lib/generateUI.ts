import { UIPlan } from "./planSchema";

/*
  Generator Step:
  Takes a validated plan and ensures:
  - props always exist
  - children always defined if needed
  - structure normalized
*/

export function generateUI(plan: UIPlan): UIPlan {
  function normalize(element: any): any {
    return {
      component: element.component,
      props: element.props || {},
      children: element.children
        ? element.children.map(normalize)
        : undefined,
    };
  }

  return {
    layout: plan.layout.map(normalize),
  };
}
