import assert from "node:assert/strict";
import test from "node:test";
import { declaredCmsMajor } from "../scripts/source-version.js";

const format = "cms-minimum-statement";

test("backoffice plugin major remains independently validated", () => {
  assert.equal(declaredCmsMajor('{"version":"18.0.6"}', "plugin.json"), 18);
  assert.equal(declaredCmsMajor('{"version":"19.0.2"}', "plugin.json"), 19);
});

test("implementation still validates the Umbraco.Cms package major", () => {
  assert.equal(declaredCmsMajor('<PackageVersion Include="Umbraco.Cms" Version="17.9.0" />', "Directory.Packages.props"), 17);
});

test("content modelling validates its explicit CMS minimum, not plugin semver", () => {
  assert.equal(declaredCmsMajor("Connect to your Umbraco\n17+ site. Plugin version 1.0.0.", "README.md", format), 17);
  assert.equal(declaredCmsMajor("Connect to your Umbraco 18+ site.", "README.md", format), 18);
});

test("missing or conflicting minimum statements fail closed", () => {
  assert(Number.isNaN(declaredCmsMajor("Plugin version 1.0.0", "README.md", format)));
  assert(Number.isNaN(declaredCmsMajor("Umbraco 17+ site. Umbraco 18+ site.", "README.md", format)));
});

test("unknown explicit version formats fail closed", () => {
  assert(Number.isNaN(declaredCmsMajor('{"version":"17.0.0"}', "plugin.json", "unknown")));
});
