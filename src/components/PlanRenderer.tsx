"use client";

import { UIElement } from "@/lib/planSchema";
import {
  Button,
  Card,
  Input,
  Modal,
  Table,
  Navbar,
  Sidebar,
  Chart,
} from "./ui";

type Props = {
  layout: UIElement[];
  highlightTypes?: string[];
};

export function PlanRenderer({
  layout,
  highlightTypes = [],
}: Props) {
  return (
    <div style={{ marginTop: 30 }}>
      {layout.map((element, index) => (
        <RenderElement
          key={index}
          element={element}
          highlightTypes={highlightTypes}
        />
      ))}
    </div>
  );
}

function RenderElement({
  element,
  highlightTypes,
}: {
  element: UIElement;
  highlightTypes: string[];
}) {
  const { component, props = {}, children } = element;

  const shouldHighlight = highlightTypes.includes(component);

  const wrapperStyle = shouldHighlight
    ? { border: "2px solid green", padding: 6, marginBottom: 6 }
    : { marginBottom: 6 };

  const renderedChildren =
    children?.map((child, index) => (
      <RenderElement
        key={index}
        element={child}
        highlightTypes={highlightTypes}
      />
    )) ?? null;

  switch (component) {
    case "Button":
      return (
        <div style={wrapperStyle}>
          <Button label={props.label || "Button"} {...props} />
        </div>
      );

    case "Card":
      return (
        <div style={wrapperStyle}>
          <Card title={props.title || "Card"} content={props.content || ""} {...props} />
          {renderedChildren}
        </div>
      );

    case "Input":
      return (
        <div style={wrapperStyle}>
          <Input {...props} />
        </div>
      );

    case "Modal":
      return (
        <div style={wrapperStyle}>
          <Modal title={props.title || "Modal"} content={props.content || ""} {...props} />
          {renderedChildren}
        </div>
      );

    case "Table":
      return (
        <div style={wrapperStyle}>
          <Table headers={props.headers || []} rows={props.rows || []} {...props} />
        </div>
      );

    case "Navbar":
      return (
        <div style={wrapperStyle}>
          <Navbar title={props.title || "Navbar"} {...props} />
        </div>
      );

    case "Sidebar":
      return (
        <div style={wrapperStyle}>
          <Sidebar items={props.items || []} {...props} />
          {renderedChildren}
        </div>
      );

    case "Chart":
      return (
        <div style={wrapperStyle}>
          <Chart title={props.title || "Chart"} {...props} />
        </div>
      );

    default:
      return null;
  }
}
