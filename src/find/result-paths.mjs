function relativeResultPath(pathApi, scanRoot, directory, name) {
  return pathApi.relative(scanRoot, pathApi.join(directory, name)).split(pathApi.sep).join("/");
}

export { relativeResultPath as default };
