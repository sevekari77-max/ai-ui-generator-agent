export type UIElement = {
  component:
    | "Button"
    | "Card"
    | "Input"
    | "Modal"
    | "Table"
    | "Navbar"
    | "Sidebar"
    | "Chart";
  props?: Record<string, any>;
  children?: UIElement[];
};

export type UIPlan = {
  layout: UIElement[];
};
