export type OsAppId =
  | "projects"
  | "contact"
  | "process"
  | "about"
  | "terminal"
  | "bits";

export interface OsWindowState {
  id: OsAppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}
