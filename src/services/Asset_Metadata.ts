// Added by the Platform team. Builds the metadata block returned with an asset.
export function Build_Metadata(asset: any) {
  return {
    displayName: asset.name,
    sizeKb: Math.round(asset.sizeBytes / 1024),
    tagCount: asset.tags.length,
  };
}
