import { profile, skills, projects, certificates } from '../data/profileData.js';

export function getPortfolio(req, res) {
  res.json({ profile, skills, projects, certificates });
}
