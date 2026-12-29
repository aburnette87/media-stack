function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isIdentifier(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validateFlows(exports) {
  const issues = [];
  const flows = new Map();
  const jumps = [];

  for (const { file, data } of exports) {
    if (!isRecord(data) || !isIdentifier(data._id) || !isIdentifier(data.name) ||
        !Array.isArray(data.flowPlugins) || !Array.isArray(data.flowEdges)) {
      issues.push(`${file}: expected a flow object with _id, name, flowPlugins and flowEdges`);
      continue;
    }

    const nodes = new Set();
    if (flows.has(data._id)) {
      issues.push(`${file}: duplicate flow ID ${data._id} (also in ${flows.get(data._id).file})`);
    } else {
      flows.set(data._id, { file, nodes });
    }

    for (const [index, node] of data.flowPlugins.entries()) {
      const location = `${file} node ${node?.id ?? index + 1}`;
      if (!isRecord(node) || !isIdentifier(node.id) || !isIdentifier(node.pluginName) ||
          !isIdentifier(node.sourceRepo) || !isIdentifier(node.version)) {
        issues.push(`${location}: expected id, pluginName, sourceRepo and version`);
        continue;
      }
      if (nodes.has(node.id)) issues.push(`${location}: duplicate node ID`);
      nodes.add(node.id);
      if (node.pluginName === 'goToFlow') {
        jumps.push({ location, inputs: node.inputsDB });
      }
    }

    const edges = new Set();
    for (const [index, edge] of data.flowEdges.entries()) {
      const location = `${file} edge ${edge?.id ?? index + 1}`;
      if (!isRecord(edge) || !isIdentifier(edge.id)) {
        issues.push(`${location}: expected an edge object with an ID`);
        continue;
      }
      if (edges.has(edge.id)) issues.push(`${location}: duplicate edge ID`);
      edges.add(edge.id);
      if (!nodes.has(edge.source)) issues.push(`${location}: unknown source node ${edge.source}`);
      if (!nodes.has(edge.target)) issues.push(`${location}: unknown target node ${edge.target}`);
      if (typeof edge.sourceHandle !== 'string' || !/^(?:err)?[1-9]\d*$/.test(edge.sourceHandle)) {
        issues.push(`${location}: expected a numbered or error output handle`);
      }
      if (edge.targetHandle != null && !isIdentifier(edge.targetHandle)) {
        issues.push(`${location}: expected a null or nonempty target handle`);
      }
    }
  }

  for (const { location, inputs } of jumps) {
    const destination = flows.get(inputs?.flowId);
    if (!destination) {
      issues.push(`${location}: unknown destination flow ${inputs?.flowId}`);
      continue;
    }
    // Go To Flow v1 has no pluginId. v2 defaults to the start of the target flow.
    const target = inputs.pluginId === undefined ? 'start' : inputs.pluginId;
    if (target !== 'start' && !destination.nodes.has(target)) {
      issues.push(`${location}: unknown destination node ${target} in ${destination.file}`);
    }
  }

  return issues;
}
