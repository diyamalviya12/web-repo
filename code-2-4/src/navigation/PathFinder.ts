import { nodes } from "./MapData";
import { edges } from "./Graph";
import { Node } from "./Node";

export function dijkstra(start: string, end: string): string[] {
  const dist = new Map<string, number>();
  const prev = new Map<string, string | null>();
  const visited = new Set<string>();

  // Initialize distances
  for (const nodeName of nodes.keys()) {
    dist.set(nodeName, Infinity);
    prev.set(nodeName, null);
  }

  dist.set(start, 0);

  // Priority queue using array (simple implementation)
  const queue: string[] = [start];

  while (queue.length > 0) {
    // Find node with minimum distance
    let minIndex = 0;
    let minDist = dist.get(queue[minIndex])!;
    for (let i = 1; i < queue.length; i++) {
      const d = dist.get(queue[i])!;
      if (d < minDist) {
        minDist = d;
        minIndex = i;
      }
    }

    const current = queue.splice(minIndex, 1)[0];

    if (current === end) {
      break;
    }

    if (visited.has(current)) {
      continue;
    }
    visited.add(current);

    const neighbors = edges.get(current) || [];
    for (const neighbor of neighbors) {
      if (visited.has(neighbor)) {
        continue;
      }

      const d = distance(current, neighbor);
      const alt = dist.get(current)! + d;

      if (alt < dist.get(neighbor)!) {
        dist.set(neighbor, alt);
        prev.set(neighbor, current);
        if (!queue.includes(neighbor)) {
          queue.push(neighbor);
        }
      }
    }
  }

  // Reconstruct path
  const path: string[] = [];
  let u: string | null = end;

  while (u !== null) {
    path.unshift(u);
    u = prev.get(u) || null;
  }

  // Check if path is valid (start is reachable)
  if (path[0] !== start) {
    return [];
  }

  return path;
}

function distance(a: string, b: string): number {
  const nodeA = nodes.get(a);
  const nodeB = nodes.get(b);

  if (!nodeA || !nodeB) {
    return Infinity;
  }

  return Math.sqrt(Math.pow(nodeA.x - nodeB.x, 2) + Math.pow(nodeA.y - nodeB.y, 2));
}

