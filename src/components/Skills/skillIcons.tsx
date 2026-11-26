import React from 'react';
import {
  SiAngular,
  SiCss,
  SiDjango,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import {
  Blocks,
  Cpu,
  Database,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  Printer,
  ServerCog,
  Wrench,
} from 'lucide-react';

export function renderSkillIcon(iconKey: string, className = 'h-5 w-5'): React.ReactNode {
  switch (iconKey) {
    case 'python':
      return <SiPython className={className} aria-hidden="true" />;
    case 'javascript':
      return <SiJavascript className={className} aria-hidden="true" />;
    case 'sql':
      return <Database className={className} aria-hidden="true" />;
    case 'react':
      return <SiReact className={className} aria-hidden="true" />;
    case 'nextjs':
      return <SiNextdotjs className={className} aria-hidden="true" />;
    case 'angular':
      return <SiAngular className={className} aria-hidden="true" />;
    case 'html5':
      return <SiHtml5 className={className} aria-hidden="true" />;
    case 'css3':
      return <SiCss className={className} aria-hidden="true" />;
    case 'django':
      return <SiDjango className={className} aria-hidden="true" />;
    case 'drf':
      return <ServerCog className={className} aria-hidden="true" />;
    case 'nodejs':
      return <SiNodedotjs className={className} aria-hidden="true" />;
    case 'expressjs':
      return <SiExpress className={className} aria-hidden="true" />;
    case 'mongodb':
      return <SiMongodb className={className} aria-hidden="true" />;
    case 'mysql':
      return <SiMysql className={className} aria-hidden="true" />;
    case 'sqlite':
      return <SiSqlite className={className} aria-hidden="true" />;
    case 'troubleshooting':
      return <Wrench className={className} aria-hidden="true" />;
    case 'printer':
      return <Printer className={className} aria-hidden="true" />;
    case 'driver':
      return <Cpu className={className} aria-hidden="true" />;
    case 'maintenance':
      return <HardDrive className={className} aria-hidden="true" />;
    case 'git':
      return <SiGit className={className} aria-hidden="true" />;
    case 'github':
      return <SiGithub className={className} aria-hidden="true" />;
    case 'vscode':
      return <VscVscode className={className} aria-hidden="true" />;
    case 'postman':
      return <SiPostman className={className} aria-hidden="true" />;
    case 'api':
      return <Network className={className} aria-hidden="true" />;
    case 'auth':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'oop':
      return <Blocks className={className} aria-hidden="true" />;
    case 'dbm':
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
}
