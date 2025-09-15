// src/data/projects.js

import house1 from "../assets/house1.jpg";
import house2 from "../assets/house2.jpg";
import house3 from "../assets/house3.jpg";

import road1 from "../assets/road1.jpg";
import road2 from "../assets/road2.jpg";
import road3 from "../assets/road3.jpg";

import school1 from "../assets/school1.jpg";
import school2 from "../assets/school2.jpg";
import school3 from "../assets/school3.jpg";

const projects = [
  {
    slug: "residential-house-budhanilkantha",
    title: "Residential House Construction - Budhanilkantha",
    status: "Ongoing",
    progress: 65,
    category: "Residential",
    location: "Budhanilkantha, Kathmandu",
    cover: house1,
    description:
      "Two-story RCC residential house with seismic-resistant design, complete MEP and interior finishing.",
    gallery: [house1, house2, house3],
  },
  {
    slug: "road-improvement-project-lalitpur",
    title: "Ward Road Improvement - Lalitpur",
    status: "Completed",
    progress: 100,
    category: "Infrastructure",
    location: "Lalitpur",
    cover: road1,
    description:
      "Upgraded local road with drainage, interlocking blocks, and pedestrian-friendly shoulders.",
    gallery: [road1, road2, road3],
  },
  {
    slug: "school-building-renovation-bhaktapur",
    title: "School Building Renovation - Bhaktapur",
    status: "Upcoming",
    progress: 10,
    category: "Institutional",
    location: "Bhaktapur",
    cover: school1,
    description:
      "Retrofit of existing classroom block with improved lighting, ventilation, and sanitation facilities.",
    gallery: [school1, school2, school3],
  },
];

export default projects;
