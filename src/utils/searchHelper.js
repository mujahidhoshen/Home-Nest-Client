// Search utilities
export class SearchHelper {
  static highlightMatches(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, "gi");
    return text.replace(regex, "<mark>$1</mark>");
  }

  static fuzzyMatch(text, pattern) {
    let patternIdx = 0;
    for (let i = 0; i < text.length && patternIdx < pattern.length; i++) {
      if (text[i].toLowerCase() === pattern[patternIdx].toLowerCase()) {
        patternIdx++;
      }
    }
    return patternIdx === pattern.length;
  }

  static scoreMatch(text, pattern) {
    const lowerText = text.toLowerCase();
    const lowerPattern = pattern.toLowerCase();

    if (lowerText.includes(lowerPattern)) {
      if (lowerText.startsWith(lowerPattern)) return 3;
      return 2;
    }

    if (SearchHelper.fuzzyMatch(text, pattern)) {
      return 1;
    }

    return 0;
  }

  static sortByRelevance(items, searchTerm, textProperty = "name") {
    return items
      .map((item) => ({
        ...item,
        score: SearchHelper.scoreMatch(item[textProperty], searchTerm)
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ score, ...item }) => item);
  }
}
