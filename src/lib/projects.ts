import { SITE } from '../config/site';
import { PROJECTS, type Project } from '../config/projects';

export function getAllProjects(): Project[] {
  for (const project of PROJECTS) {
    let url: URL;
    try {
      url = new URL(project.repoUrl);
    } catch {
      throw new Error(`Invalid repoUrl for project "${project.name}": ${project.repoUrl}`);
    }
    if (url.protocol !== 'https:' || !url.href.startsWith('https://github.com/')) {
      throw new Error(`repoUrl must start with https://github.com/ for project "${project.name}"`);
    }
  }
  return PROJECTS;
}

export function getHomeProjects(): Project[] {
  return getAllProjects().slice(0, SITE.homeProjectCount);
}
