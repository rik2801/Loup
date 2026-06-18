/** Deter selection, drag, and context-menu save on hero media */
export const protectMediaHandlers = {
  draggable: false,
  onContextMenu: (e) => e.preventDefault(),
  onDragStart: (e) => e.preventDefault(),
};
