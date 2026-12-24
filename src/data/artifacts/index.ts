import type { Artifact, ArtifactSlug } from '../../types';
import { prefixAssetPaths } from '../../utils/assets';
import yucong from './yucong.json';
import taogui from './taogui.json';
import qibei from './qibei.json';
import caihu from './caihu.json';
import taoding from './taoding.json';

const rawArtifacts = [yucong, taogui, qibei, caihu, taoding] as unknown as Artifact[];

export const artifacts: Artifact[] = rawArtifacts
  .map((artifact) => prefixAssetPaths(artifact))
  .sort((a, b) => a.order - b.order);

export const artifactsBySlug = new Map<string, Artifact>(
  artifacts.map((artifact) => [artifact.slug, artifact]),
);

export const artifactSlugs = artifacts.map((artifact) => artifact.slug);

export const defaultArtifact = artifacts[0];

export function getArtifact(slug?: string): Artifact | undefined {
  if (!slug) return defaultArtifact;
  return artifactsBySlug.get(slug);
}

export function getAdjacentArtifact(slug: ArtifactSlug): Artifact | undefined {
  const index = artifacts.findIndex((artifact) => artifact.slug === slug);
  return artifacts[(index + 1) % artifacts.length];
}
