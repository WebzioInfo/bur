import * as Lucide from 'lucide-react';
const needed = ['Briefcase', 'PenTool', 'Linkedin', 'Rocket', 'CheckCircle', 'ArrowRight', 'ArrowLeft', 'Menu', 'X', 'Twitter', 'Instagram', 'Mail', 'MessageCircle'];
const missing = needed.filter(k => !Lucide[k]);
console.log("MISSING ICONS:", missing);
