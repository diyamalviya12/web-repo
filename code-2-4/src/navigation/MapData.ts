import { Node } from "./Node";

export const nodes: Map<string, Node> = new Map();

// Initialize all nodes with coordinates
nodes.set("CLASS01", new Node("CLASS01", 14.19, 51.67));
nodes.set("CLASS02", new Node("CLASS02", 14.06, 44.88));
nodes.set("CLASS03", new Node("CLASS03", 14.19, 38.50));
nodes.set("CLASS04", new Node("CLASS04", 13.93, 32.22));
nodes.set("CLASS05", new Node("CLASS05", 13.93, 25.84));
nodes.set("CLASS06", new Node("CLASS06", 13.80, 20.26));
nodes.set("CLASS07", new Node("CLASS07", 16.15, 7.40));
nodes.set("CLASS08", new Node("CLASS08", 28.91, 7.09));
nodes.set("CLASS09", new Node("CLASS09", 41.80, 7.40));
nodes.set("CLASS10", new Node("CLASS10", 55.34, 7.29));
nodes.set("CLASS11", new Node("CLASS11", 67.32, 7.09));
nodes.set("LAB01", new Node("LAB01", 61.98, 13.27));
nodes.set("LAB02", new Node("LAB02", 49.22, 18.95));
nodes.set("LAB03", new Node("LAB03", 34.77, 18.95));
nodes.set("LAB04", new Node("LAB04", 20.44, 18.95));
nodes.set("HOD", new Node("HOD", 62.24, 19.66));
nodes.set("STAFF02", new Node("STAFF02", 62.11, 24.22));
nodes.set("WASH", new Node("WASH", 62.24, 38.15));
nodes.set("LIFT03", new Node("LIFT03", 61.98, 41.79));
nodes.set("LIFT04", new Node("LIFT04", 61.98, 45.95));
nodes.set("STAFF01", new Node("STAFF01", 62.50, 53.95));
nodes.set("MBAWASH", new Node("MBAWASH", 63.15, 61.80));
nodes.set("TURN_MID", new Node("TURN_MID", 40.89, 60.99));
nodes.set("TURN_CLASS01", new Node("TURN_CLASS01", 14.32, 60.69));
nodes.set("LIFT02", new Node("LIFT02", 64.45, 78.22));
nodes.set("LIFT01", new Node("LIFT01", 64.32, 82.98));
nodes.set("MBA_BLOCK", new Node("MBA_BLOCK", 65.23, 90.78));

// Helper function to get node by name (case-insensitive, handles spaces)
export function getNodeByName(name: string): Node | undefined {
  // Normalize the name: remove spaces, convert to uppercase
  const normalized = name.replace(/\s+/g, "").toUpperCase();
  
  // Try direct match first
  if (nodes.has(normalized)) {
    return nodes.get(normalized);
  }
  
  // Try mapping common variations
  const nameMap: Record<string, string> = {
    // Classrooms
    "CLASS01": "CLASS01",
    "CLASS02": "CLASS02",
    "CLASS03": "CLASS03",
    "CLASS04": "CLASS04",
    "CLASS05": "CLASS05",
    "CLASS06": "CLASS06",
    "CLASS07": "CLASS07",
    "CLASS08": "CLASS08",
    "CLASS09": "CLASS09",
    "CLASS10": "CLASS10",
    "CLASS11": "CLASS11",
    // Labs
    "LAB01": "LAB01",
    "LAB02": "LAB02",
    "LAB03": "LAB03",
    "LAB04": "LAB04",
    // Special rooms
    "HODCABIN": "HOD",
    "HOD": "HOD",
    "STAFFROOM01": "STAFF01",
    "STAFF01": "STAFF01",
    "STAFFROOM02": "STAFF02",
    "STAFF02": "STAFF02",
    "WASHROOM": "WASH",
    "WASH": "WASH",
    "MBAWASHROOM": "MBAWASH",
    "MBAWASH": "MBAWASH",
    // Lifts
    "LIFT01": "LIFT01",
    "LIFT02": "LIFT02",
    "LIFT03": "LIFT03",
    "LIFT04": "LIFT04",
    // Blocks and turns
    "MBABLOCK": "MBA_BLOCK",
    "MBA_BLOCK": "MBA_BLOCK",
    "TURNMID": "TURN_MID",
    "TURN_MID": "TURN_MID",
    "TURNCLASS01": "TURN_CLASS01",
    "TURN_CLASS01": "TURN_CLASS01",
  };
  
  const mapped = nameMap[normalized];
  if (mapped && nodes.has(mapped)) {
    return nodes.get(mapped);
  }
  
  // Try pattern matching for CLASS/LAB/LIFT with numbers
  const classMatch = normalized.match(/^CLASS(\d+)$/);
  if (classMatch) {
    const num = classMatch[1].padStart(2, "0");
    const key = `CLASS${num}`;
    if (nodes.has(key)) {
      return nodes.get(key);
    }
  }
  
  const labMatch = normalized.match(/^LAB(\d+)$/);
  if (labMatch) {
    const num = labMatch[1].padStart(2, "0");
    const key = `LAB${num}`;
    if (nodes.has(key)) {
      return nodes.get(key);
    }
  }
  
  const liftMatch = normalized.match(/^LIFT(\d+)$/);
  if (liftMatch) {
    const num = liftMatch[1].padStart(2, "0");
    const key = `LIFT${num}`;
    if (nodes.has(key)) {
      return nodes.get(key);
    }
  }
  
  return undefined;
}

