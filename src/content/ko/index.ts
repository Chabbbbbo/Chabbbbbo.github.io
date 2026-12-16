import type { Content } from '../types';

import { certificates, education, jobs, recognitions, sideProjects } from './career';
import { profile } from './profile';
import { projects } from './projects';
import { skills } from './skills';
import { ui } from './ui';

export const ko: Content = { ui, profile, jobs, sideProjects, education, recognitions, certificates, projects, skills };
