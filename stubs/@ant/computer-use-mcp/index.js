function unsupported() {
  throw new Error(
    '@ant/computer-use-mcp stub is not available in this source build',
  );
}

export const API_RESIZE_PARAMS = {};
export function targetImageSize() {
  return { width: 0, height: 0 };
}
export const DEFAULT_GRANT_FLAGS = {};
export const bindSessionContext = unsupported;
export const buildComputerUseTools = unsupported;
