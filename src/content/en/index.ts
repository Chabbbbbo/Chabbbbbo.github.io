import type { Content } from '../types';

import { awards, education, jobs, languages } from './career';
import { profile } from './profile';
import { projects } from './projects';
import { skills } from './skills';
import { ui } from './ui';

export const en: Content = { ui, profile, jobs, education, awards, languages, projects, skills };
