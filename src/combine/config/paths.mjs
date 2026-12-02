import path from "node:path";

function isAbsolutePortablePath(relativePath) {
  return (
    path.posix.isAbsolute(relativePath) ||
    path.win32.isAbsolute(relativePath) ||
    /^(?:\\\\|\/\/)/u.test(relativePath)
  );
}

export { isAbsolutePortablePath as default };
