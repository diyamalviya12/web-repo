import { dijkstra } from "./PathFinder";
import { nodes, getNodeByName } from "./MapData";
import { generateLine, Point } from "./DDA";

export function getFinalPath(start: string, end: string): Point[] {
  // Normalize node names
  const startNode = getNodeByName(start);
  const endNode = getNodeByName(end);

  if (!startNode || !endNode) {
    return [];
  }

  // Get path using Dijkstra
  const nodePath = dijkstra(startNode.name, endNode.name);

  if (nodePath.length === 0) {
    return [];
  }

  // Generate line segments for each pair of consecutive nodes
  const finalPixels: Point[] = [];

  for (let i = 0; i < nodePath.length - 1; i++) {
    const nodeA = nodes.get(nodePath[i]);
    const nodeB = nodes.get(nodePath[i + 1]);

    if (!nodeA || !nodeB) {
      continue;
    }

    const segment = generateLine(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
    finalPixels.push(...segment);
  }

  return finalPixels;
}

