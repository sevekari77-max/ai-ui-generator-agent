import { UIElement, UIPlan } from "./planSchema";

function renderElement(element: UIElement, indent = 2): string {
  const space = " ".repeat(indent);
  const { component, props = {}, children = [] } = element;

  const propsString = Object.entries(props)
    .map(([key, value]) => {
      if (typeof value === "string") {
        return `${key}="${value}"`;
      }
      return `${key}={${JSON.stringify(value)}}`;
    })
    .join(" ");

  if (children.length === 0) {
    return `${space}<${component}${propsString ? " " + propsString : ""} />`;
  }

  const childrenString = children
    .map((child) => renderElement(child, indent + 2))
    .join("\n");

  return `
${space}<${component}${propsString ? " " + propsString : ""}>
${childrenString}
${space}</${component}>`;
}

export function generateCode(plan: UIPlan): string {
  const body = plan.layout
    .map((element) => renderElement(element, 2))
    .join("\n");

  return `export default function GeneratedUI() {
  return (
    <div>
${body}
    </div>
  );
}`;
}
