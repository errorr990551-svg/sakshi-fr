// Browsers with a built-in AI agent offer an interface (WebMCP) where a page can register tools.
// It is young and has moved twice: navigator.modelContext first, document.modelContext from
// Chrome 150, window.toolManager in the newest draft (webmachinelearning.github.io/webmcp).
export const agentApis = () =>
  [window.toolManager, document.modelContext, navigator.modelContext].filter((api) => typeof api?.registerTool === 'function');

export const API_BASE_URL = import.meta.env?.VITE_API_URL || 'https://sakshi-fr.errorr990551.workers.dev';
