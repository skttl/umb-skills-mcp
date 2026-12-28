export function declaredCmsMajor(
  versionText: string,
  versionFile: string,
  versionFormat?: string,
): number {
  if (versionFormat !== undefined) {
    if (versionFormat !== "cms-minimum-statement" || !versionFile.endsWith(".md"))
      return NaN;
    // This source has independent plugin semver and no CMS package manifest.
    // Require one unambiguous upstream declaration of the minimum CMS major.
    const majors = new Set(
      [...versionText.matchAll(/\bUmbraco\s+(\d+)\+\s+site\b/g)].map((match) => Number(match[1])),
    );
    return majors.size === 1 ? [...majors][0] : NaN;
  }
  return versionFile.endsWith(".json")
    ? Number(JSON.parse(versionText).version.split(".")[0])
    : Number(versionText.match(/Include="Umbraco\.Cms"\s+Version="(\d+)\./)?.[1]);
}
