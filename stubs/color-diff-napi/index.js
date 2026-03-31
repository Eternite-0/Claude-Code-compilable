export class ColorDiff {
  constructor(_patch = null, _firstLine = null, _filePath = '', _fileContent = null) {}

  diffLines(oldText = '', newText = '') {
    return [{ type: 'replace', oldText, newText }];
  }

  render(_themeName = 'dark', _width = 80, _dim = false) {
    return null;
  }
}

export class ColorFile {
  constructor() {}
}

export function getSyntaxTheme(_themeName) {
  return null;
}
