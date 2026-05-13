export const edges: Map<string, string[]> = new Map();

function connect(a: string, b: string): void {
  if (!edges.has(a)) {
    edges.set(a, []);
  }
  if (!edges.has(b)) {
    edges.set(b, []);
  }
  
  const aNeighbors = edges.get(a)!;
  const bNeighbors = edges.get(b)!;
  
  if (!aNeighbors.includes(b)) {
    aNeighbors.push(b);
  }
  if (!bNeighbors.includes(a)) {
    bNeighbors.push(a);
  }
}

// Initialize all corridor connections
connect("CLASS01", "CLASS02");
connect("CLASS02", "CLASS03");
connect("CLASS03", "CLASS04");
connect("CLASS04", "CLASS05");
connect("CLASS05", "CLASS06");
connect("CLASS06", "LAB04");
connect("LAB04", "LAB03");
connect("LAB03", "LAB02");
connect("LAB02", "LAB01");
connect("LAB01", "HOD");
connect("HOD", "STAFF02");
connect("STAFF02", "WASH");
connect("WASH", "LIFT03");
connect("LIFT03", "LIFT04");
connect("LIFT04", "STAFF01");
connect("STAFF01", "MBAWASH");
connect("MBAWASH", "TURN_MID");
connect("TURN_MID", "TURN_CLASS01");
connect("TURN_CLASS01", "CLASS01");
connect("MBAWASH", "LIFT02");
connect("LIFT02", "LIFT01");
connect("LIFT01", "MBA_BLOCK");
connect("CLASS07", "CLASS08");
connect("CLASS08", "CLASS09");
connect("CLASS09", "CLASS10");
connect("CLASS10", "CLASS11");

