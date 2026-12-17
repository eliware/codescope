import { TextDecoder } from "node:util";

function decodePackageJsonBytes(bytes) {
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }).decode(bytes);
}

export { decodePackageJsonBytes as default };
