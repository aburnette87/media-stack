import { compileFunction } from 'node:vm';

export function compileTdarrJavaScript(code) {
  // Match Tdarr's CommonJS loading context. Compile the body without invoking it.
  return compileFunction(code, ['exports', 'require', 'module', '__filename', '__dirname']);
}

export function checkTdarrJavaScript(exports) {
  const issues = [];
  let count = 0;

  for (const { file, data } of exports) {
    if (!Array.isArray(data?.flowPlugins)) {
      issues.push(`${file}: cannot find flowPlugins to check embedded JavaScript`);
      continue;
    }
    for (const node of data.flowPlugins) {
      if (node?.pluginName !== 'customFunction') continue;
      count++;
      const location = `${file} node ${node.id}`;
      const code = node.inputsDB?.code;
      if (typeof code !== 'string' || !code.trim()) {
        issues.push(`${location}: expected nonempty customFunction code`);
        continue;
      }
      try {
        compileTdarrJavaScript(code);
      } catch (error) {
        issues.push(`${location}: ${error.message}`);
      }
    }
  }
  return { issues, count };
}
