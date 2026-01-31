import antNamesData from "../assets/ant-names.json";

interface AntName {
  name: string;
  priority: number;
  unique: boolean;
}

class NameManager {
  private usedNames = new Map<string, number>(); // name -> usage count
  private uniqueNamesUsed = new Set<string>();
  private availableNames: AntName[];

  constructor() {
    this.availableNames = [...antNamesData];
  }

  chooseName(): string {
    // SSeparate by priority
    const priorityGroups = new Map<number, AntName[]>();

    for (const nameData of this.availableNames) {
      // Ignore unique names already used
      if (nameData.unique && this.uniqueNamesUsed.has(nameData.name)) {
        continue;
      }

      if (!priorityGroups.has(nameData.priority)) {
        priorityGroups.set(nameData.priority, []);
      }
      priorityGroups.get(nameData.priority)!.push(nameData);
    }

    // Find the maximum available priority
    const maxPriority = Math.max(...Array.from(priorityGroups.keys()));
    const candidateNames = priorityGroups.get(maxPriority) || [];

    if (candidateNames.length === 0) {
      // Fallback if all names are exhausted
      return `Ant ${Math.floor(Math.random() * 10000)}`;
    }

    // Choose a random name from the highest priority group
    const chosen = candidateNames[Math.floor(Math.random() * candidateNames.length)];

    // Mark unique name as used
    if (chosen.unique) {
      this.uniqueNamesUsed.add(chosen.name);
      return chosen.name;
    }

    // Handle non-unique names with usage count
    const count = this.usedNames.get(chosen.name) || 0;
    this.usedNames.set(chosen.name, count + 1);

    if (count === 0) {
      return chosen.name;
    } else {
      return `${chosen.name} ${count + 1}`;
    }
  }

  reset() {
    this.usedNames.clear();
    this.uniqueNamesUsed.clear();
  }
}

export const nameManager = new NameManager();
